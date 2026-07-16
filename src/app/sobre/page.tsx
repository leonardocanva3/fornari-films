import type { Metadata } from "next";
import { SectionHeading } from "@/components/section-heading";
import { siteData } from "@/data/site-data";

export const metadata: Metadata = {
  title: "Sobre Daisy e a Produtora",
  description: "Conheça Daisy Fornari, a trajetória da Fornari Films Co. e sua atuação no audiovisual, cultura e publicidade."
};

export default function SobrePage() {
  return (
    <main className="pt-[var(--header-height)]">
      <section className="section-shell grid gap-12 py-20 lg:grid-cols-[.8fr_1fr]">
        <div>
          <SectionHeading eyebrow="Sobre" title={siteData.daisy.name} text={siteData.daisy.subtitle} />
          <div className="mt-8 flex flex-wrap gap-3">
            {siteData.daisy.pillars.map((pillar) => (
              <span key={pillar} className="rounded-full border border-white/12 px-4 py-2 text-sm text-soft">{pillar}</span>
            ))}
          </div>
        </div>
        <div className="grid gap-5 text-base leading-7 text-steel">
          {siteData.daisy.bio.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
        </div>
      </section>
      <section id="trajetoria" className="border-y border-white/10 bg-night py-20">
        <div className="section-shell">
          <SectionHeading eyebrow="Linha do tempo" title="Trajetória, formação e atuação cultural" />
          <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {siteData.daisy.timeline.map((item, index) => (
              <div key={item} className="border-l border-gold/50 pl-4">
                <span className="font-display text-4xl text-white/18">{String(index + 1).padStart(2, "0")}</span>
                <p className="mt-2 text-sm leading-6 text-soft">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
