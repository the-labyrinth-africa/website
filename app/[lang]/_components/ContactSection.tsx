"use client";

import { useEffect, useState, type FormEvent } from "react";
import { dictionaries, type Locale } from "../dictionaries";
import { buttonClass } from "./Button";
import Icon, { type IconName } from "./Icon";

export default function ContactSection({ lang, title, intro }: { lang: Locale; title?: string; intro?: string }) {
  const isFrench = lang === "fr";
  const { email, phone } = dictionaries[lang]();
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");

  // The snackbar announcing a sent message leaves on its own.
  useEffect(() => {
    if (status !== "success") return;
    const timer = setTimeout(() => setStatus("idle"), 6000);
    return () => clearTimeout(timer);
  }, [status]);

  const copy = isFrench
    ? {
        title: "Parlons de votre projet.",
        email: "Par e-mail",
        emailNote: "Pour un premier échange ou une demande détaillée.",
        whatsapp: "Sur WhatsApp",
        whatsappNote: "Pour une réponse rapide, écrivez-nous directement.",
        emailPlaceholder: "vous@exemple.com",
        formTitle: "Décrivez-nous votre projet",
        formIntro: "Tous les champs sont obligatoires.",
        name: "Nom",
        emailLabel: "Adresse e-mail",
        phone: "Numéro de téléphone",
        subject: "Objet",
        message: "Message",
        send: "Envoyer le message",
        sending: "Envoi en cours…",
        success: "Votre message a bien été envoyé. Nous vous répondrons bientôt.",
        error: "L’envoi a échoué. Réessayez ou écrivez-nous par e-mail.",
        namePlaceholder: "Votre nom",
        subjectPlaceholder: "Comment pouvons-nous vous aider ?",
        messagePlaceholder: "Parlez-nous de votre besoin…",
      }
    : {
        title: "Let’s talk about your project.",
        email: "By email",
        emailNote: "For an introduction or a detailed inquiry.",
        whatsapp: "On WhatsApp",
        whatsappNote: "For a quick reply, message us directly.",
        emailPlaceholder: "you@example.com",
        formTitle: "Tell us about your project",
        formIntro: "All fields are required.",
        name: "Name",
        emailLabel: "Email address",
        phone: "Phone number",
        subject: "Subject",
        message: "Message",
        send: "Send message",
        sending: "Sending…",
        success: "Your message was sent. We will be in touch soon.",
        error: "Message could not be sent. Please retry or email us directly.",
        namePlaceholder: "Your name",
        subjectPlaceholder: "How can we help?",
        messagePlaceholder: "Tell us what you need…",
      };

  async function submitForm(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "sending") return;
    setStatus("sending");

    const form = event.currentTarget;
    const payload = Object.fromEntries(new FormData(form).entries());

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!response.ok) throw new Error("Contact request failed");
      form.reset();
      setStatus("success");
    } catch {
      setStatus("error");
    }
  }

  const cardClass = "state flex w-full items-center gap-4 rounded-3xl bg-surface p-5 text-left text-on-surface";
  const card = (icon: IconName, heading: string, detail: string, note: string) => (
    <>
      <span className="flex size-12 shrink-0 items-center justify-center rounded-full bg-primary-container text-on-primary-container"><Icon name={icon} /></span>
      <span className="min-w-0">
        <span className="block font-semibold">{heading}</span>
        <span className="block break-words text-sm leading-6">{detail}</span>
        <span className="block text-sm leading-6 text-on-surface-variant">{note}</span>
      </span>
    </>
  );

  return (
    <section id="contact" className="my-16 grid grid-cols-[minmax(0,1fr)] gap-8 rounded-[2rem] bg-surface-container-high p-5 pt-8 sm:my-24 sm:p-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] lg:gap-12 xl:gap-16 xl:p-14">
      <div className="flex flex-col gap-8 lg:justify-between">
        <div>
          <h2 className="type-headline">{title ?? copy.title}</h2>
          {intro && <p className="mt-5 max-w-xl type-body-lg text-on-surface-variant">{intro}</p>}
        </div>
        <div className="grid grid-cols-[minmax(0,1fr)] gap-3 md:max-lg:grid-cols-2">
          <a href="https://wa.me/2250101014650?text=Bonjour%20The%20Labyrinth%2C%20je%20souhaite%20%C3%A9changer%20avec%20vous." target="_blank" rel="noopener noreferrer" className={cardClass}>
            {card("chat", copy.whatsapp, phone, copy.whatsappNote)}
          </a>
          <a href={`mailto:${email}`} className={cardClass}>
            {card("mail", copy.email, email, copy.emailNote)}
          </a>
        </div>
      </div>

      <div className="rounded-3xl bg-surface p-5 sm:p-8">
        <h3 id="contact-form-title" className="text-2xl font-semibold">{copy.formTitle}</h3>
        <p className="mb-6 mt-2 text-sm text-on-surface-variant">{copy.formIntro}</p>
      <form onSubmit={submitForm} aria-labelledby="contact-form-title" className="space-y-4">
        <label className="absolute -left-[10000px] top-auto h-px w-px overflow-hidden" aria-hidden="true">
          Website
          <input type="text" name="website" tabIndex={-1} autoComplete="off" />
        </label>
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="field"><input type="text" name="name" autoComplete="name" placeholder={copy.namePlaceholder} maxLength={120} required /><span>{copy.name}</span></label>
          <label className="field"><input type="email" name="email" autoComplete="email" placeholder={copy.emailPlaceholder} maxLength={254} required /><span>{copy.emailLabel}</span></label>
          <label className="field"><input type="tel" name="phone" autoComplete="tel" placeholder="+225 01 23 45 67 89" maxLength={32} required /><span>{copy.phone}</span></label>
          <label className="field"><input type="text" name="subject" placeholder={copy.subjectPlaceholder} maxLength={160} required /><span>{copy.subject}</span></label>
        </div>
        <label className="field"><textarea name="message" placeholder={copy.messagePlaceholder} maxLength={4000} required /><span>{copy.message}</span></label>
        <div role="alert">
          {status === "error" && (
            <p className="flex items-center gap-3 rounded-xl bg-error-container p-4 text-sm text-on-error-container"><Icon name="error" />{copy.error}</p>
          )}
        </div>
        <div className="flex justify-end">
          <button type="submit" disabled={status === "sending"} className={buttonClass("filled", "max-sm:w-full")}>{status === "sending" ? copy.sending : copy.send}</button>
        </div>
      </form>
      </div>

      <div role="status" className="pointer-events-none fixed inset-x-4 bottom-24 z-40 flex justify-center md:bottom-6">
        {status === "success" && (
          <p className="rounded-lg bg-inverse-surface px-4 py-3.5 text-sm text-inverse-on-surface shadow-lg">{copy.success}</p>
        )}
      </div>
    </section>
  );
}
