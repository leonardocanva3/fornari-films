"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  BadgeCheck,
  ExternalLink,
  Film,
  Instagram,
  MessageCircle,
  Play,
  Trophy
} from "lucide-react";
import { useMemo, useState } from "react";
import { ContactForm } from "@/components/contact-form";
import { ProductionCard } from "@/components/production-card";
import { ProjectPoster } from "@/components/project-poster";
import { SectionHeading } from "@/components/section-heading";
import { VideoAccessModal } from "@/components/video-access-modal";
import { siteData, type ProductionCategory } from "@/data/site-data";

const fadeUp = {
  initial: { y: 22, opacity: 0 },
  whileInView: { y: 0, opacity: 1 },
  viewport: { once: true, margin: "-80px" },
  transition: { duration: 0.55, ease: "easeOut" }
};

const filters: Array<"Todos" | ProductionCategory> = [
  "Todos",
  "Filmes",
  "Documentários",
  "Publicidade",
  "Cultura",
  "Em desenvolvimento"
];

export function HomeSections() {
  const [filter, setFilter] = useState<(typeof filters)[number]>("Todos");
  const [modalOpen, setModalOpen] = useState(false);
  const featured = siteData.productions.find((item) => item.featured) ?? siteData.productions[0];
  const filteredProductions = useMemo(
    () =>
      filter === "Todos"
        ? siteData.productions
        : siteData.productions.filter((production) => production.category === filter),
    [filter]
  );

  return (
    <main>
      <section id="inicio" className="film-frame relative min-h-[92vh] overflow-hidden pt-[var(--header-height)]">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_22%,rgba(201,169,103,.22),transparent_30%),linear-gradient(120deg,rgba(5,5,5,.62),rgba(5,5,5,.92)_58%)]" />
        <div className="absolute inset-y-0 right-0 hidden w-1/2 bg-projector opacity-70 lg:block" />
        <Image
          src={siteData.logos.symbol}
          alt=""
          width={820}
          height={820}
          priority
          className="absolute bottom-0 right-[-8%] hidden h-[72vh] w-auto object-contain opacity-[0.055] brightness-0 invert lg:block"
        />
        <div className="noise" />
        <div className="section-shell relative z-10 grid min-h-[calc(92vh-var(--header-height))] items-center gap-10 py-16 lg:grid-cols-[1.05fr_.7fr]">
          <motion.div {...fadeUp}>
            <p className="eyebrow">{siteData.hero.eyebrow}</p>
            <h1 className="mt-6 max-w-4xl font-display text-5xl font-semibold leading-[0.96] text-white sm:text-6xl lg:text-8xl">
              {siteData.hero.title}
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-soft/76 sm:text-xl">
              {siteData.hero.subtitle}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link className="btn btn-primary" href="/producoes">
                {siteData.hero.primaryCta}
                <ArrowRight size={18} aria-hidden />
              </Link>
              <Link className="btn" href="/contato">
                {siteData.hero.secondaryCta}
              </Link>
            </div>
            <div className="mt-10 flex flex-wrap gap-3">
              {siteData.hero.indicators.map((item) => (
                <span key={item} className="rounded-full border border-white/12 px-4 py-2 text-sm text-steel">
                  {item}
                </span>
              ))}
            </div>
          </motion.div>
          <motion.div {...fadeUp} className="cinema-card relative overflow-hidden p-5">
            <div className="relative aspect-[4/5] overflow-hidden border border-gold/20 bg-ink">
              <Image
                src={siteData.images.guardioesPremiacao}
                alt="Cartaz de premiação do filme Guardiões do Fogo no N2B WIP Lab"
                fill
                priority
                className="object-cover"
                sizes="(max-width: 1024px) 92vw, 34vw"
                style={{ objectPosition: "center center" }}
              />
              <div className="absolute inset-0 bg-black/5" />
              <span className="absolute left-4 top-4 rounded-full border border-white/25 bg-ink/42 px-3 py-1 text-xs font-bold uppercase tracking-[0.18em] text-white backdrop-blur-sm">
                Documentários
              </span>
            </div>
            <p className="mt-5 text-sm font-bold uppercase tracking-[0.18em] text-gold">
              {siteData.company.signature}
            </p>
          </motion.div>
        </div>
      </section>

      <section id="a-fornari" className="py-24">
        <div className="section-shell grid gap-12 lg:grid-cols-[.9fr_1fr] lg:items-center">
          <motion.div {...fadeUp} className="relative">
            <div className="cinema-card p-4">
              <div className="relative aspect-[4/3] overflow-hidden bg-graphite lg:aspect-[4/5]">
                <Image
                  src={siteData.images.guardioesBastidoresCamera}
                  alt="Câmeras profissionais durante uma produção audiovisual da Fornari Films"
                  fill
                  className="object-cover contrast-[1.04]"
                  sizes="(max-width: 1024px) 100vw, 45vw"
                />
                <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(5,5,5,.04),rgba(5,5,5,.34))]" />
              </div>
            </div>
          </motion.div>
          <motion.div {...fadeUp}>
            <SectionHeading eyebrow="A Fornari Films" title={siteData.about.title} />
            <div className="mt-7 grid gap-5 text-lg leading-8 text-steel">
              {siteData.about.body.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              {siteData.about.highlights.map((highlight) => (
                <span key={highlight} className="rounded-full border border-white/12 px-4 py-2 text-sm font-semibold text-soft">
                  {highlight}
                </span>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      <section className="border-y border-white/10 bg-white/[0.025] py-24">
        <div className="section-shell">
          <SectionHeading eyebrow="Áreas de atuação" title="Cinema, cultura e comunicação em movimento." text="Da ideia à tela, cada história merece uma produção à altura." />
          <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {siteData.workAreas.map((area, index) => {
              const Icon = area.icon;
              return (
                <motion.article key={area.title} {...fadeUp} className="cinema-card group p-6 transition hover:-translate-y-1 hover:border-gold/50">
                  <div className="flex items-start justify-between">
                    <span className="font-display text-5xl text-white/14">{String(index + 1).padStart(2, "0")}</span>
                    <Icon className="text-gold" size={26} aria-hidden />
                  </div>
                  <h3 className="mt-8 font-display text-3xl font-semibold text-white">{area.title}</h3>
                  <p className="mt-3 leading-7 text-steel">{area.text}</p>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>

      <section id="producoes" className="py-24">
        <div className="section-shell">
          <div className="grid gap-10 lg:grid-cols-[.82fr_1fr] lg:items-center">
            <motion.div {...fadeUp}>
              <p className="eyebrow">Produção em destaque</p>
              <h2 className="mt-4 font-display text-5xl font-semibold leading-none text-white sm:text-6xl">
                {featured.title}
              </h2>
              <p className="mt-5 text-lg leading-8 text-steel">{featured.description}</p>
              <div className="mt-6 grid gap-3">
                {featured.awards?.map((award) => (
                  <div key={award} className="flex gap-3 text-sm text-soft">
                    <Trophy className="mt-0.5 shrink-0 text-gold" size={18} aria-hidden />
                    <span>{award}</span>
                  </div>
                ))}
              </div>
              <p className="mt-6 text-sm uppercase tracking-[0.16em] text-steel">
                Daisy Fornari: {featured.roles?.join(" e ")}
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <button className="btn btn-primary" type="button" onClick={() => setModalOpen(true)}>
                  <Play size={18} aria-hidden />
                  Assistir
                </button>
                {featured.trailerUrl ? (
                  <a className="btn" href={featured.trailerUrl} target="_blank" rel="noreferrer">
                    Ver trailer
                    <ExternalLink size={17} aria-hidden />
                  </a>
                ) : null}
              </div>
            </motion.div>
            <motion.div {...fadeUp} className="cinema-card overflow-hidden p-4">
              <div className="relative aspect-[16/9] overflow-hidden border border-gold/20 bg-ink">
                <Image
                  src={siteData.images.guardioesCartelaCreditos}
                  alt="Cartela de créditos do filme Guardiões do Fogo, de Ellen Corrêa e Talita Prestes"
                  fill
                  className="object-contain"
                  sizes="(max-width: 1024px) 92vw, 42vw"
                />
              </div>
              <div className="flex flex-wrap items-center justify-between gap-4 p-4">
                <span className="inline-flex items-center gap-2 text-sm font-bold uppercase tracking-[0.18em] text-gold">
                  <BadgeCheck size={18} aria-hidden />
                  Produção premiada
                </span>
                <span className="text-sm text-steel">N2B WIP LAB • TV Cultura</span>
              </div>
            </motion.div>
          </div>
        </div>
        <VideoAccessModal production={featured} open={modalOpen} onClose={() => setModalOpen(false)} />
      </section>

      <section className="border-y border-white/10 bg-night py-24">
        <div className="section-shell">
          <SectionHeading eyebrow="Portfólio" title="Produções com identidade. Projetos com propósito." />
          <div className="mt-8 flex gap-2 overflow-x-auto pb-2">
            {filters.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => setFilter(item)}
                className={`shrink-0 rounded-full border px-4 py-2 text-sm font-bold transition ${
                  filter === item ? "border-gold bg-gold text-ink" : "border-white/12 text-steel hover:text-white"
                }`}
              >
                {item}
              </button>
            ))}
          </div>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {filteredProductions.map((production) => (
              <ProductionCard key={production.slug} production={production} />
            ))}
          </div>
        </div>
      </section>

      <section className="py-24">
        <div className="section-shell">
          <SectionHeading eyebrow="Marcas e instituições" title="Produções para marcas e instituições" text="Conteúdos comerciais, institucionais e culturais desenvolvidos com linguagem cinematográfica." />
          <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {siteData.commercialWorks.map((work) => (
              <article key={work.title} className="cinema-card p-5">
                <div className="flex h-44 items-center justify-center border border-white/10 bg-[linear-gradient(135deg,#111318,#050505)]">
                  <Film className="text-gold" size={38} aria-hidden />
                </div>
                <p className="mt-5 text-xs font-bold uppercase tracking-[0.18em] text-gold">{work.tag}</p>
                <h3 className="mt-2 font-display text-3xl font-semibold text-white">{work.title}</h3>
                <p className="mt-2 text-sm leading-6 text-steel">{work.description}</p>
                {work.url ? (
                  <a className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-white hover:text-gold" href={work.url} target="_blank" rel="noreferrer">
                    Abrir vídeo <ExternalLink size={16} aria-hidden />
                  </a>
                ) : null}
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="projetos" className="border-y border-white/10 bg-white/[0.025] py-24">
        <div className="section-shell">
          <SectionHeading eyebrow="Em desenvolvimento" title="Novas histórias em desenvolvimento" text="Projetos autorais em diferentes etapas de desenvolvimento, articulação e prospecção de financiamento." />
          <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {siteData.developmentProjects.map((project) => (
              <article key={project.slug} className="cinema-card overflow-hidden">
                <div className="aspect-[4/5]">
                  <ProjectPoster production={project} compact />
                </div>
                <div className="p-5">
                  <p className="text-xs font-bold uppercase tracking-[0.16em] text-gold">{project.format}</p>
                  <h3 className="mt-2 font-display text-3xl font-semibold text-white">{project.title}</h3>
                  <p className="mt-2 text-sm text-steel">{project.director ? `Direção: ${project.director}` : `Autoria: ${project.authors?.join(", ")}`}</p>
                  <p className="mt-2 text-sm text-soft">{project.status}</p>
                  {project.externalUrl ? (
                    <a className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-white hover:text-gold" href={project.externalUrl} target="_blank" rel="noreferrer">
                      Conhecer o projeto <ExternalLink size={16} aria-hidden />
                    </a>
                  ) : null}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <DaisyAndPartner />
      <AwardsProcessAndPartnership />
      <InstagramAndContact />
    </main>
  );
}

function DaisyAndPartner() {
  return (
    <>
      <section id="trajetoria" className="py-24">
        <div className="section-shell grid gap-12 lg:grid-cols-[.8fr_1fr]">
          <div>
            <SectionHeading eyebrow="Trajetória" title={siteData.daisy.name} text={siteData.daisy.subtitle} />
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {siteData.daisy.pillars.map((pillar) => (
                <span key={pillar} className="cinema-card px-4 py-3 text-sm font-bold text-soft">
                  {pillar}
                </span>
              ))}
            </div>
          </div>
          <div className="grid gap-5 text-base leading-7 text-steel">
            {siteData.daisy.bio.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>
        <div className="section-shell mt-14">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {siteData.daisy.timeline.map((item, index) => (
              <div key={item} className="border-l border-gold/50 pl-4">
                <span className="font-display text-4xl text-white/18">{String(index + 1).padStart(2, "0")}</span>
                <p className="mt-2 text-sm leading-6 text-soft">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="parcerias" className="border-y border-white/10 bg-night py-24">
        <div className="section-shell grid gap-10 lg:grid-cols-[.95fr_1fr] lg:items-center">
          <SectionHeading eyebrow="Parceria internacional" title={siteData.partner.title} text={siteData.partner.text.join(" ")} />
          <div className="cinema-card p-6">
            <h3 className="font-display text-5xl font-semibold text-white">{siteData.partner.name}</h3>
            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              {siteData.partner.highlights.map((highlight) => (
                <p key={highlight} className="border border-white/10 p-3 text-sm text-steel">{highlight}</p>
              ))}
            </div>
            <div className="mt-6 grid gap-5 md:grid-cols-2">
              <div>
                <p className="text-sm font-bold uppercase tracking-[0.16em] text-gold">Filmes dirigidos</p>
                <ul className="mt-3 grid gap-2 text-sm text-soft">
                  {siteData.partner.directed.map((title) => <li key={title}>{title}</li>)}
                </ul>
              </div>
              <div>
                <p className="text-sm font-bold uppercase tracking-[0.16em] text-gold">Créditos técnicos</p>
                <ul className="mt-3 grid gap-2 text-sm text-soft">
                  {siteData.partner.technicalCredits.map((title) => <li key={title}>{title}</li>)}
                </ul>
              </div>
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              {siteData.partner.links.map((link) => (
                <a key={link.href} className="btn" href={link.href} target="_blank" rel="noreferrer">
                  {link.label}
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

function AwardsProcessAndPartnership() {
  return (
    <>
      <section className="py-24">
        <div className="section-shell">
          <SectionHeading eyebrow="Reconhecimentos" title="Prêmios e reconhecimentos" />
          <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-5">
            {siteData.awards.map((award) => (
              <article key={`${award.institution}-${award.recognition}`} className="cinema-card p-5">
                <Trophy className="text-gold" size={26} aria-hidden />
                <p className="mt-5 text-xs font-bold uppercase tracking-[0.16em] text-gold">{award.project}</p>
                <h3 className="mt-2 font-display text-2xl font-semibold text-white">{award.recognition}</h3>
                <p className="mt-3 text-sm leading-6 text-steel">{award.institution}{award.year ? ` • ${award.year}` : ""}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-white/10 bg-white/[0.025] py-24">
        <div className="section-shell">
          <SectionHeading eyebrow="Método" title="Da ideia à tela" />
          <div className="mt-12 grid gap-5 lg:grid-cols-5">
            {siteData.process.map((step, index) => (
              <article key={step.title} className="relative border-l border-gold/60 pl-5 lg:border-l-0 lg:border-t lg:pt-5">
                <span className="font-display text-5xl text-gold/55">{String(index + 1).padStart(2, "0")}</span>
                <h3 className="mt-3 font-display text-2xl font-semibold text-white">{step.title}</h3>
                <p className="mt-3 text-sm leading-6 text-steel">{step.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24">
        <div className="section-shell cinema-card overflow-hidden p-8 sm:p-10 lg:p-12">
          <div className="grid gap-8 lg:grid-cols-[1fr_.8fr] lg:items-center">
            <div>
              <p className="eyebrow">Parcerias</p>
              <h2 className="mt-4 font-display text-5xl font-semibold leading-none text-white sm:text-6xl">
                {siteData.partnership.title}
              </h2>
              <p className="mt-5 text-lg leading-8 text-steel">{siteData.partnership.text}</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link className="btn btn-primary" href="/contato">Apresentar um projeto</Link>
                <Link className="btn" href="/contato">Solicitar uma conversa</Link>
                <a className="btn" href={siteData.company.whatsappUrl} target="_blank" rel="noreferrer">
                  <MessageCircle size={18} aria-hidden />
                  Falar pelo WhatsApp
                </a>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              {siteData.partnership.interests.map((interest) => (
                <span key={interest} className="border border-white/10 p-4 text-sm font-bold text-soft">{interest}</span>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

function InstagramAndContact() {
  return (
    <>
      <section className="border-y border-white/10 bg-night py-24">
        <div className="section-shell grid gap-10 lg:grid-cols-[.8fr_1fr] lg:items-center">
          <SectionHeading eyebrow="Bastidores" title={siteData.instagram.title} text={siteData.instagram.text} />
          <div className="group relative overflow-hidden border border-white/12 bg-ink shadow-premium">
            <div className="relative aspect-[3/2] overflow-hidden">
              <Image
                src={siteData.images.guardioesEquipeBastidores}
                alt="Equipe reunida nos bastidores de uma produção da Fornari Films"
                fill
                className="object-cover transition duration-500 group-hover:scale-[1.015]"
                sizes="(max-width: 1024px) 92vw, 44vw"
              />
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_48%,rgba(5,5,5,.44))]" />
              <span className="absolute left-4 top-4 rounded-full border border-white/20 bg-ink/58 px-3 py-1 text-xs font-bold uppercase tracking-[0.16em] text-gold backdrop-blur-sm">
                Bastidores
              </span>
            </div>
          </div>
          <a className="btn btn-primary lg:col-start-2" href={siteData.company.instagram} target="_blank" rel="noreferrer">
            <Instagram size={18} aria-hidden />
            Ver Instagram da Fornari Films
          </a>
        </div>
      </section>

      <section id="contato" className="py-24">
        <div className="section-shell grid gap-10 lg:grid-cols-[.8fr_1fr]">
          <div>
            <SectionHeading eyebrow="Contato" title="Criamos conexões para transformar projetos em obras." text="Fale com a Fornari Films Co. para projetos audiovisuais, coproduções, publicidade, cultura e oportunidades de investimento." />
            <div className="mt-8 grid gap-4">
              {siteData.contactCards.map((card) => {
                const Icon = card.icon;
                return (
                  <article key={card.title} className="cinema-card p-5">
                    <Icon className="text-gold" size={24} aria-hidden />
                    <h3 className="mt-3 font-display text-2xl font-semibold text-white">{card.title}</h3>
                    <p className="mt-2 text-sm leading-6 text-steel">{card.text}</p>
                  </article>
                );
              })}
            </div>
          </div>
          <ContactForm />
        </div>
      </section>
    </>
  );
}
