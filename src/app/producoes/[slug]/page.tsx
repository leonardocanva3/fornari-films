import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ExternalLink, Play } from "lucide-react";
import { ProjectPoster } from "@/components/project-poster";
import { allProductions, getProductionBySlug } from "@/data/site-data";

type ProductionPageProps = {
  params: {
    slug: string;
  };
};

export function generateStaticParams() {
  return allProductions.map((production) => ({ slug: production.slug }));
}

export function generateMetadata({ params }: ProductionPageProps): Metadata {
  const production = getProductionBySlug(params.slug);
  if (!production) return {};
  return {
    title: production.title,
    description: production.description
  };
}

export default function ProductionPage({ params }: ProductionPageProps) {
  const production = getProductionBySlug(params.slug);
  if (!production) notFound();

  return (
    <main className="pt-[var(--header-height)]">
      <section className="section-shell grid gap-10 py-20 lg:grid-cols-[.72fr_1fr] lg:items-start">
        <div className="cinema-card overflow-hidden p-4">
          <div className="aspect-[4/5] overflow-hidden">
            <ProjectPoster production={production} />
          </div>
        </div>
        <article>
          <p className="eyebrow">{production.category}</p>
          <h1 className="mt-4 font-display text-5xl font-semibold leading-none text-white sm:text-7xl">
            {production.title}
          </h1>
          <p className="mt-6 text-lg leading-8 text-steel">{production.description}</p>
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {production.format ? <Info label="Formato" value={production.format} /> : null}
            {production.status ? <Info label="Status" value={production.status} /> : null}
            {production.director ? <Info label="Direção" value={production.director} /> : null}
            {production.authors?.length ? <Info label="Autoria" value={production.authors.join(", ")} /> : null}
            {production.roles?.length ? <Info label="Função de Daisy" value={production.roles.join(", ")} /> : null}
            {production.platform ? <Info label="Plataforma" value={production.platform} /> : null}
          </div>
          {production.awards?.length ? (
            <div className="mt-8">
              <h2 className="font-display text-3xl font-semibold text-white">Reconhecimentos</h2>
              <ul className="mt-4 grid gap-3 text-steel">
                {production.awards.map((award) => (
                  <li key={award} className="border-l border-gold/60 pl-4">{award}</li>
                ))}
              </ul>
            </div>
          ) : null}
          <div className="mt-8 flex flex-wrap gap-3">
            {production.watchUrl ? (
              <a className="btn btn-primary" href={production.watchUrl} target="_blank" rel="noreferrer">
                <Play size={18} aria-hidden />
                Abrir filme
              </a>
            ) : null}
            {production.trailerUrl ? (
              <a className="btn" href={production.trailerUrl} target="_blank" rel="noreferrer">
                Ver trailer
                <ExternalLink size={17} aria-hidden />
              </a>
            ) : null}
            {production.externalUrl ? (
              <a className="btn" href={production.externalUrl} target="_blank" rel="noreferrer">
                Link externo
                <ExternalLink size={17} aria-hidden />
              </a>
            ) : null}
          </div>
        </article>
      </section>
    </main>
  );
}

function Info({ label, value }: { label: string; value: string }) {
  return (
    <div className="cinema-card p-4">
      <p className="text-xs font-bold uppercase tracking-[0.16em] text-gold">{label}</p>
      <p className="mt-2 text-sm leading-6 text-soft">{value}</p>
    </div>
  );
}
