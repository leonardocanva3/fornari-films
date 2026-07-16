"use client";

import { FormEvent, useState } from "react";
import { Send } from "lucide-react";
import { siteData } from "@/data/site-data";

export function ContactForm() {
  const [error, setError] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const name = String(form.get("name") ?? "").trim();
    const email = String(form.get("email") ?? "").trim();
    const phone = String(form.get("phone") ?? "").trim();
    const project = String(form.get("project") ?? "").trim();
    const type = String(form.get("type") ?? "").trim();
    const message = String(form.get("message") ?? "").trim();

    if (!name || !email || !phone || !type || !message) {
      setError("Preencha nome, e-mail, WhatsApp, tipo de contato e mensagem.");
      return;
    }

    setError("");
    const whatsappText = [
      `Olá, Daisy! Meu nome é ${name}.`,
      `E-mail: ${email}`,
      `WhatsApp: ${phone}`,
      project ? `Empresa ou projeto: ${project}` : "",
      `Tipo de contato: ${type}`,
      `Mensagem: ${message}`
    ]
      .filter(Boolean)
      .join("\n");

    window.open(`https://wa.me/5551997633764?text=${encodeURIComponent(whatsappText)}`, "_blank", "noopener,noreferrer");
  }

  return (
    <form onSubmit={handleSubmit} className="cinema-card grid gap-4 p-5 sm:p-6">
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="grid gap-2 text-sm font-semibold text-soft">
          Nome
          <input name="name" className="min-h-12 rounded-md border border-white/12 bg-white/[0.04] px-4 text-white" autoComplete="name" />
        </label>
        <label className="grid gap-2 text-sm font-semibold text-soft">
          E-mail
          <input name="email" type="email" className="min-h-12 rounded-md border border-white/12 bg-white/[0.04] px-4 text-white" autoComplete="email" />
        </label>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="grid gap-2 text-sm font-semibold text-soft">
          WhatsApp
          <input name="phone" className="min-h-12 rounded-md border border-white/12 bg-white/[0.04] px-4 text-white" autoComplete="tel" />
        </label>
        <label className="grid gap-2 text-sm font-semibold text-soft">
          Empresa ou projeto
          <input name="project" className="min-h-12 rounded-md border border-white/12 bg-white/[0.04] px-4 text-white" />
        </label>
      </div>
      <label className="grid gap-2 text-sm font-semibold text-soft">
        Tipo de contato
        <select name="type" className="min-h-12 rounded-md border border-white/12 bg-graphite px-4 text-white">
          <option value="">Selecione</option>
          {siteData.contactTypes.map((type) => (
            <option key={type}>{type}</option>
          ))}
        </select>
      </label>
      <label className="grid gap-2 text-sm font-semibold text-soft">
        Mensagem
        <textarea name="message" rows={5} className="rounded-md border border-white/12 bg-white/[0.04] px-4 py-3 text-white" />
      </label>
      {error ? <p className="text-sm font-semibold text-gold">{error}</p> : null}
      <button type="submit" className="btn btn-primary justify-self-start">
        <Send size={18} aria-hidden />
        Enviar pelo WhatsApp
      </button>
    </form>
  );
}
