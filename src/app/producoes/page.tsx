import type { Metadata } from "next";
import { ProductionCard } from "@/components/production-card";
import { SectionHeading } from "@/components/section-heading";
import { siteData } from "@/data/site-data";

export const metadata: Metadata = {
  title: "Produções",
  description: "Portfólio de produções audiovisuais, publicitárias, culturais e cinematográficas da Fornari Films Co."
};

export default function ProducoesPage() {
  return (
    <main className="pt-[var(--header-height)]">
      <section className="section-shell py-20">
        <SectionHeading
          eyebrow="Produções"
          title="Portfólio audiovisual da Fornari Films Co."
          text="Filmes, documentários, publicidade, cultura e projetos realizados com direção de produção, produção executiva e articulação criativa."
        />
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {siteData.productions.map((production) => (
            <ProductionCard key={production.slug} production={production} />
          ))}
        </div>
      </section>
    </main>
  );
}
