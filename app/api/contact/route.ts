import nodemailer from "nodemailer";
import { NextResponse } from "next/server";

export const runtime = "nodejs";

const recipient = "contact@thelabyrinth.africa";
const maximumBodySize = 12_000;

type ContactInput = {
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
  website?: string;
};

function clean(value: unknown) {
  return typeof value === "string" ? value.replaceAll("\0", "").trim() : "";
}

function escapeHtml(value: string) {
  return value.replace(/[&<>"']/g, (character) => {
    const entities: Record<string, string> = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    };
    return entities[character];
  });
}

function errorResponse(error: string, status: number) {
  return NextResponse.json({ error }, { status });
}

export async function POST(request: Request) {
  const contentLength = Number(request.headers.get("content-length") ?? 0);
  if (contentLength > maximumBodySize) {
    return errorResponse("request_too_large", 413);
  }

  let raw: unknown;
  try {
    const reader = request.body?.getReader();
    if (!reader) return errorResponse("invalid_json", 400);

    const chunks: Uint8Array[] = [];
    let received = 0;
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      received += value.byteLength;
      if (received > maximumBodySize) {
        await reader.cancel();
        return errorResponse("request_too_large", 413);
      }
      chunks.push(value);
    }

    const bodyBytes = new Uint8Array(received);
    let offset = 0;
    for (const chunk of chunks) {
      bodyBytes.set(chunk, offset);
      offset += chunk.byteLength;
    }
    raw = JSON.parse(new TextDecoder().decode(bodyBytes));
  } catch {
    return errorResponse("invalid_json", 400);
  }

  if (!raw || typeof raw !== "object" || Array.isArray(raw)) {
    return errorResponse("invalid_request", 400);
  }

  const input = raw as Partial<ContactInput>;
  // The hidden field is a honeypot; silently accept bot submissions.
  if (clean(input.website)) {
    return NextResponse.json({ ok: true });
  }

  const name = clean(input.name).replace(/[\r\n\t]/g, " ");
  const email = clean(input.email);
  const phone = clean(input.phone).replace(/[\r\n\t]/g, " ");
  const subject = clean(input.subject).replace(/[\r\n\t]/g, " ");
  const message = clean(input.message);

  const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  if (
    !name || name.length > 120 ||
    !validEmail || email.length > 254 ||
    !phone || phone.length > 32 ||
    !subject || subject.length > 160 ||
    !message || message.length > 4000
  ) {
    return errorResponse("invalid_fields", 400);
  }

  const host = process.env.SMTP_HOST;
  const port = Number(process.env.SMTP_PORT);
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;
  const from = process.env.SMTP_FROM;

  if (!host || !port || !user || !pass || !from) {
    return errorResponse("email_not_configured", 503);
  }

  const transporter = nodemailer.createTransport({
    host,
    port,
    secure: process.env.SMTP_SECURE === "true",
    auth: { user, pass },
    connectionTimeout: 10_000,
    greetingTimeout: 10_000,
    socketTimeout: 20_000,
  });

  const safeName = escapeHtml(name);
  const safeEmail = escapeHtml(email);
  const safePhone = escapeHtml(phone);
  const safeSubject = escapeHtml(subject);
  const safeMessage = escapeHtml(message).replace(/\n/g, "<br>");

  try {
    await transporter.sendMail({
      from,
      to: recipient,
      replyTo: { name, address: email },
      subject: `Nouveau message du site — ${subject}`,
      text: [
        `Nom : ${name}`,
        `E-mail : ${email}`,
        `Téléphone : ${phone}`,
        `Objet : ${subject}`,
        "",
        message,
      ].join("\n"),
      html: `<h2>Nouveau message depuis le site The Labyrinth</h2><p><strong>Nom :</strong> ${safeName}</p><p><strong>E-mail :</strong> ${safeEmail}</p><p><strong>Téléphone :</strong> ${safePhone}</p><p><strong>Objet :</strong> ${safeSubject}</p><hr><p>${safeMessage}</p>`,
    });
  } catch (error) {
    console.error("Contact form email delivery failed", error);
    return errorResponse("email_delivery_failed", 502);
  }

  return NextResponse.json({ ok: true });
}
