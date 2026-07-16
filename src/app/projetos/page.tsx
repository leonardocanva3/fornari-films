import type { Metadata } from "next";
import { ExternalLink } from "lucide-react";
import { ProjectPoster } from "@/components/project-poster";
import { SectionHeading } from "@/components/section-heading";
import { siteData } from "@/data/site-data";

export const metadata: Metadata = {
  title: "Projetos em Desenvolvimento",
  description: "Projetos autorais da Fornari Films Co. em desenvolvimento, articulação e prospecção de financiamento."
};

export default function ProjetosPage() {
  return (
    <main className="pt-[var(--header-height)]">
      <section className="section-shell py-20">
        <SectionHeading
          eyebrow="Projetos"
          title="Novas histórias em desenvolvimento"
          text="Projetos autorais em diferentes etapas de desenvolvimento, articulação e prospecção de financiamento."
        />
        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {siteData.developmentProjects.map((project) => (
            <article key={project.slug} className="cinema-card overflow-hidden">
              <div className="aspect-[4/5]">
                <ProjectPoster production={project} compact />
              </div>
              <div className="p-5">
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-gold">{project.format}</p>
                <h2 className="mt-2 font-display text-3xl font-semibold text-white">{project.title}</h2>
                <p className="mt-3 text-sm leading-6 text-steel">{project.description}</p>
                {project.externalUrl ? (
                  <a className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-white hover:text-gold" href={project.externalUrl} target="_blank" rel="noreferrer">
                    Conhecer o projeto <ExternalLink size={16} aria-hidden />
                  </a>
                ) : null}
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
