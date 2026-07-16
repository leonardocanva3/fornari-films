import type { Metadata } from "next";
import { Instagram, Mail, MessageCircle } from "lucide-react";
import { ContactForm } from "@/components/contact-form";
import { SectionHeading } from "@/components/section-heading";
import { siteData } from "@/data/site-data";

export const metadata: Metadata = {
  title: "Contato",
  description: "Fale com a Fornari Films Co. para projetos audiovisuais, coproduções, publicidade e parcerias culturais."
};

export default function ContatoPage() {
  return (
    <main className="pt-[var(--header-height)]">
      <section className="section-shell grid gap-10 py-20 lg:grid-cols-[.8fr_1fr]">
        <div>
          <SectionHeading eyebrow="Contato" title="Grandes histórias também começam com uma conversa." text="Entre em contato para apresentar um projeto, contratar uma produção, propor parceria ou conversar sobre apoio e investimento." />
          <div className="mt-8 grid gap-4 text-steel">
            <a className="cinema-card flex items-center gap-3 p-4 hover:text-white" href={siteData.company.whatsappUrl} target="_blank" rel="noreferrer">
              <MessageCircle className="text-gold" size={21} aria-hidden />
              {siteData.company.whatsapp}
            </a>
            <a className="cinema-card flex items-center gap-3 p-4 hover:text-white" href={`mailto:${siteData.company.email}`}>
              <Mail className="text-gold" size={21} aria-hidden />
              {siteData.company.email}
            </a>
            <a className="cinema-card flex items-center gap-3 p-4 hover:text-white" href={siteData.company.instagram} target="_blank" rel="noreferrer">
              <Instagram className="text-gold" size={21} aria-hidden />
              Instagram
            </a>
          </div>
        </div>
        <ContactForm />
      </section>
    </main>
  );
}
