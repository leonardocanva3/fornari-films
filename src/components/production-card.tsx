import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Production } from "@/data/site-data";
import { ProjectPoster } from "@/components/project-poster";

type ProductionCardProps = {
  production: Production;
};

export function ProductionCard({ production }: ProductionCardProps) {
  return (
    <article className="cinema-card group overflow-hidden">
      <Link href={`/producoes/${production.slug}`} className="block">
        <div className="aspect-[4/5] overflow-hidden border-b border-white/10">
          <div className="h-full transition duration-500 group-hover:scale-[1.025]">
            <ProjectPoster production={production} compact />
          </div>
        </div>
        <div className="p-5">
          <div className="flex items-center justify-between gap-3 text-xs font-bold uppercase tracking-[0.16em] text-gold">
            <span>{production.category}</span>
            <ArrowUpRight size={17} aria-hidden />
          </div>
          <h3 className="mt-3 font-display text-3xl font-semibold leading-none text-white">
            {production.title}
          </h3>
          <p className="mt-3 line-clamp-3 text-sm leading-6 text-steel">
            {production.description}
          </p>
        </div>
      </Link>
    </article>
  );
}
