import Image from "next/image";
import { Clapperboard } from "lucide-react";
import type { Production } from "@/data/site-data";
import { siteData } from "@/data/site-data";

type ProjectPosterProps = {
  production: Production;
  compact?: boolean;
};

export function ProjectPoster({ production, compact = false }: ProjectPosterProps) {
  if (production.image) {
    return (
      <Image
        src={production.image}
        alt={production.title}
        width={640}
        height={820}
        className="h-full w-full object-cover"
      />
    );
  }

  return (
    <div className="relative flex h-full min-h-[260px] flex-col justify-between overflow-hidden bg-[linear-gradient(135deg,#111318,#050505_55%,#17100a)] p-5">
      <div className="noise" />
      <div className="absolute -right-12 top-8 h-48 w-48 rounded-full border border-gold/20" />
      <Image
        src={siteData.logos.symbol}
        alt=""
        width={220}
        height={220}
        className="absolute bottom-4 right-4 h-28 w-28 object-contain opacity-[0.07] brightness-0 invert"
      />
      <div className="relative z-10 flex items-center justify-between">
        <span className="rounded-full border border-white/15 px-3 py-1 text-xs font-bold uppercase tracking-[0.18em] text-gold">
          {production.category}
        </span>
        <Clapperboard size={20} className="text-gold" aria-hidden />
      </div>
      <div className="relative z-10">
        <p className="text-xs font-bold uppercase tracking-[0.22em] text-steel">
          {production.status ?? "Fornari Films"}
        </p>
        <h3 className={`mt-3 font-display font-semibold leading-none text-white ${compact ? "text-4xl" : "text-5xl"}`}>
          {production.title}
        </h3>
      </div>
    </div>
  );
}
