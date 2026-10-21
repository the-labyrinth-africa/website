"use client";

import { useRef, useState, type FormEvent } from "react";
import type { Locale } from "../dictionaries";

export default function ContactSection({ lang }: { lang: Locale }) {
  const isFrench = lang === "fr";
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const dialogRef = useRef<HTMLDialogElement>(null);
  const copy = isFrench
    ? {
        eyebrow: "À vous la parole",
        title: "Trois façons de nous joindre.",
        email: "Par e-mail",
        emailNote: "Pour un premier échange ou une demande détaillée.",
        whatsapp: "Sur WhatsApp",
        whatsappNote: "Pour une réponse rapide, écrivez-nous directement.",
        form: "Par formulaire",
        formNote: "Quelques détails, et c’est envoyé.",
        formTitle: "Décrivez-nous votre projet",
        formIntro: "Les champs marqués d’un astérisque sont obligatoires.",
        close: "Fermer le formulaire",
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
        required: "*",
      }
    : {
        eyebrow: "Your turn",
        title: "Three ways to reach us.",
        email: "By email",
        emailNote: "For an introduction or a detailed inquiry.",
        whatsapp: "On WhatsApp",
        whatsappNote: "For a quick reply, message us directly.",
        form: "Contact form",
        formNote: "A few details, then it’s sent.",
        formTitle: "Tell us about your project",
        formIntro: "Fields marked with an asterisk are required.",
        close: "Close contact form",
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
        required: "*",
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

  function openForm() {
    setStatus("idle");
    dialogRef.current?.showModal();
  }

  function closeForm() {
    dialogRef.current?.close();
  }

  const inputClass = "mt-2 w-full border border-white/15 bg-black/40 px-4 py-3.5 text-sm text-white outline-none transition placeholder:text-zinc-600 focus:border-[#EFBF04]";

  return (
    <section id="contact" className="mt-14 border-t border-white/15 pt-12 sm:mt-20 sm:pt-16">
      <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#EFBF04]">{copy.eyebrow}</p>
      <h2 className="mt-4 max-w-2xl font-mono text-2xl font-medium uppercase leading-tight tracking-tight sm:text-4xl">{copy.title}</h2>

      <div className="mt-8 grid gap-3 lg:grid-cols-3 lg:gap-4">
        <a href="mailto:contact@thelabyrinth.com" className="group flex min-h-36 flex-col justify-between border border-white/15 bg-white/[0.03] p-5 transition hover:border-[#EFBF04]/70 hover:bg-[#EFBF04]/[0.06] sm:p-6">
          <div className="flex items-start justify-between gap-4"><span className="font-mono text-xs uppercase tracking-[0.14em] text-white">{copy.email}</span><span aria-hidden="true" className="text-lg text-[#EFBF04]">↗</span></div>
          <div><p className="break-all text-sm text-[#EFBF04]">contact@thelabyrinth.com</p><p className="mt-2 text-xs leading-5 text-zinc-500">{copy.emailNote}</p></div>
        </a>

        <a href="https://wa.me/2250101014650?text=Bonjour%20The%20Labyrinth%2C%20je%20souhaite%20%C3%A9changer%20avec%20vous." target="_blank" rel="noopener noreferrer" className="group flex min-h-36 flex-col justify-between border border-white/15 bg-white/[0.03] p-5 transition hover:border-[#25D366]/70 hover:bg-[#25D366]/[0.06] sm:p-6">
          <div className="flex items-start justify-between gap-4"><span className="font-mono text-xs uppercase tracking-[0.14em] text-white">{copy.whatsapp}</span><span aria-hidden="true" className="text-lg text-[#25D366]">↗</span></div>
          <div><p className="text-sm text-[#25D366]">+225 01 01 01 4650</p><p className="mt-2 text-xs leading-5 text-zinc-500">{copy.whatsappNote}</p></div>
        </a>

        <button type="button" onClick={openForm} className="group flex min-h-36 flex-col justify-between border border-white/15 bg-white/[0.03] p-5 text-left transition hover:border-[#EFBF04]/70 hover:bg-[#EFBF04]/[0.06] sm:p-6">
          <span className="flex w-full items-start justify-between gap-4"><span className="font-mono text-xs uppercase tracking-[0.14em] text-white">{copy.form}</span><span aria-hidden="true" className="text-lg text-[#EFBF04]">↗</span></span>
          <span><span className="block text-sm text-[#EFBF04]">{copy.formNote}</span><span className="mt-2 block text-xs leading-5 text-zinc-500">{isFrench ? "Ouvrir le formulaire de contact" : "Open the contact form"}</span></span>
        </button>
      </div>

      <dialog ref={dialogRef} aria-labelledby="contact-form-title" className="fixed inset-0 m-auto max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-3xl overflow-y-auto border border-white/15 bg-[#080808] p-0 text-white shadow-[0_30px_100px_rgba(0,0,0,0.8)] backdrop:bg-black/80 backdrop:backdrop-blur-sm">
        <div className="p-5 sm:p-8 lg:p-10">
          <div className="mb-8 flex items-start justify-between gap-5 border-b border-white/10 pb-6">
            <div>
              <h3 id="contact-form-title" className="font-mono text-lg uppercase tracking-tight sm:text-2xl">{copy.formTitle}</h3>
              <p className="mt-3 text-xs leading-6 text-zinc-500">{copy.formIntro}</p>
            </div>
            <button type="button" onClick={closeForm} aria-label={copy.close} className="inline-flex h-10 w-10 shrink-0 items-center justify-center border border-white/20 text-xl text-white transition hover:border-[#EFBF04] hover:text-[#EFBF04]">×</button>
          </div>
          <form onSubmit={submitForm} className="space-y-6">
            <label className="absolute -left-[10000px] top-auto h-px w-px overflow-hidden" aria-hidden="true">
              Website
              <input type="text" name="website" tabIndex={-1} autoComplete="off" />
            </label>
            <div className="grid gap-5 sm:grid-cols-2 sm:gap-6">
              <label className="block text-xs uppercase tracking-[0.12em] text-zinc-400">{copy.name} {copy.required}<input className={inputClass} type="text" name="name" autoComplete="name" placeholder={copy.namePlaceholder} maxLength={120} required /></label>
              <label className="block text-xs uppercase tracking-[0.12em] text-zinc-400">{copy.emailLabel} {copy.required}<input className={inputClass} type="email" name="email" autoComplete="email" placeholder="vous@exemple.com" maxLength={254} required /></label>
              <label className="block text-xs uppercase tracking-[0.12em] text-zinc-400">{copy.phone} {copy.required}<input className={inputClass} type="tel" name="phone" autoComplete="tel" placeholder="+225 01 23 45 67 89" maxLength={32} required /></label>
              <label className="block text-xs uppercase tracking-[0.12em] text-zinc-400">{copy.subject} {copy.required}<input className={inputClass} type="text" name="subject" placeholder={copy.subjectPlaceholder} maxLength={160} required /></label>
            </div>
            <label className="block text-xs uppercase tracking-[0.12em] text-zinc-400">{copy.message} {copy.required}<textarea className={`${inputClass} min-h-40 resize-y`} name="message" placeholder={copy.messagePlaceholder} maxLength={4000} required /></label>
            <div className="flex flex-col items-start gap-4 border-t border-white/10 pt-6 sm:flex-row sm:items-center sm:justify-between">
              <button type="submit" disabled={status === "sending"} className="inline-flex items-center gap-5 bg-[#EFBF04] px-6 py-4 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-black transition hover:bg-white disabled:cursor-wait disabled:opacity-60">{status === "sending" ? copy.sending : copy.send}<span aria-hidden="true" className="text-base">↗</span></button>
              <p aria-live="polite" className={`min-h-5 text-sm ${status === "success" ? "text-emerald-400" : status === "error" ? "text-rose-400" : "text-zinc-500"}`}>
                {status === "success" ? copy.success : status === "error" ? copy.error : ""}
              </p>
            </div>
          </form>
        </div>
      </dialog>
    </section>
  );
}
