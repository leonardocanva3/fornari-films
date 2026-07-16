"use client";

import Image from "next/image";
import Link from "next/link";
import { Menu, MessageCircle, X } from "lucide-react";
import { useState } from "react";
import { siteData } from "@/data/site-data";

export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-black/5 bg-white shadow-[0_8px_28px_rgba(0,0,0,.06)]">
      <nav
        className="section-shell flex h-[var(--header-height)] items-center justify-between gap-5"
        aria-label="Navegação principal"
      >
        <Link href="/" className="flex items-center gap-3" aria-label="Fornari Films Co.">
          <Image
            src={siteData.logos.horizontalTransparent}
            alt="Fornari Films Co."
            width={700}
            height={200}
            priority
            unoptimized
            className="h-[46px] w-auto object-contain"
            style={{ height: 46, width: "auto" }}
          />
        </Link>

        <div className="hidden items-center gap-6 lg:flex">
          {siteData.nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm font-semibold text-zinc-700 transition hover:text-black"
            >
              {item.label}
            </Link>
          ))}
        </div>

        <div className="hidden items-center gap-3 lg:flex">
          <a className="btn btn-primary" href={siteData.company.whatsappUrl} target="_blank" rel="noreferrer">
            <MessageCircle size={18} aria-hidden />
            Fale com a produtora
          </a>
        </div>

        <button
          type="button"
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-black/15 text-zinc-900 lg:hidden"
          onClick={() => setOpen(true)}
          aria-label="Abrir menu"
        >
          <Menu size={22} aria-hidden />
        </button>
      </nav>

      {open ? (
        <div className="fixed inset-0 z-50 bg-white px-5 py-5 lg:hidden">
          <div className="flex items-center justify-between">
            <Image
              src={siteData.logos.horizontalTransparent}
              alt="Fornari Films Co."
              width={620}
              height={180}
              unoptimized
              className="h-[42px] w-auto object-contain"
              style={{ height: 42, width: "auto" }}
            />
            <button
              type="button"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-black/15 text-zinc-900"
              onClick={() => setOpen(false)}
              aria-label="Fechar menu"
            >
              <X size={22} aria-hidden />
            </button>
          </div>
          <div className="mt-12 grid gap-5">
            {siteData.nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="border-b border-black/10 pb-4 font-display text-3xl font-semibold text-zinc-950"
              >
                {item.label}
              </Link>
            ))}
            <a
              className="btn btn-primary mt-4"
              href={siteData.company.whatsappUrl}
              target="_blank"
              rel="noreferrer"
            >
              <MessageCircle size={18} aria-hidden />
              Fale com a produtora
            </a>
          </div>
        </div>
      ) : null}
    </header>
  );
}
