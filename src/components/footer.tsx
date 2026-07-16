import Image from "next/image";
import Link from "next/link";
import { Instagram, Mail, MessageCircle } from "lucide-react";
import { siteData } from "@/data/site-data";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-black/10 bg-white py-16">
      <div className="section-shell grid gap-10 lg:grid-cols-[1.2fr_.8fr_.8fr]">
        <div>
          <Image
            src={siteData.logos.verticalTransparent}
            alt="Fornari Films Co."
            width={320}
            height={380}
            unoptimized
            className="h-32 w-auto object-contain"
          />
          <p className="mt-6 max-w-md text-lg text-zinc-800">{siteData.company.legalLine}</p>
          <p className="mt-3 text-sm text-zinc-500">
            © {year} Fornari Films Co. Todos os direitos reservados.
          </p>
        </div>

        <div>
          <h2 className="font-display text-2xl text-zinc-950">Mapa</h2>
          <div className="mt-5 grid gap-3">
            {siteData.nav.map((item) => (
              <Link key={item.href} href={item.href} className="text-sm font-semibold text-zinc-700 transition hover:text-black">
                {item.label}
              </Link>
            ))}
          </div>
        </div>

        <div>
          <h2 className="font-display text-2xl text-zinc-950">Contato</h2>
          <div className="mt-5 grid gap-4 text-sm font-semibold text-zinc-700">
            <a className="flex items-center gap-3 hover:text-black" href={siteData.company.whatsappUrl} target="_blank" rel="noreferrer">
              <MessageCircle size={18} className="text-zinc-700" aria-hidden />
              {siteData.company.whatsapp}
            </a>
            <a className="flex items-center gap-3 hover:text-black" href={`mailto:${siteData.company.email}`}>
              <Mail size={18} className="text-zinc-700" aria-hidden />
              {siteData.company.email}
            </a>
            <a className="flex items-center gap-3 hover:text-black" href={siteData.company.instagram} target="_blank" rel="noreferrer">
              <Instagram size={18} className="text-zinc-700" aria-hidden />
              Instagram
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
