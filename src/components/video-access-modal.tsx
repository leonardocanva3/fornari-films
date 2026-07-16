"use client";

import { X } from "lucide-react";
import type { Production } from "@/data/site-data";

type VideoAccessModalProps = {
  production: Production;
  open: boolean;
  onClose: () => void;
};

export function VideoAccessModal({ production, open, onClose }: VideoAccessModalProps) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[70] flex items-center justify-center bg-ink/82 p-4 backdrop-blur-lg" role="dialog" aria-modal="true" aria-labelledby="video-access-title">
      <div className="cinema-card max-w-lg p-6 shadow-premium">
        <div className="flex items-start justify-between gap-5">
          <div>
            <p className="eyebrow">Acesso ao filme</p>
            <h2 id="video-access-title" className="mt-3 font-display text-4xl font-semibold text-white">
              {production.title}
            </h2>
          </div>
          <button type="button" onClick={onClose} aria-label="Fechar modal" className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/15">
            <X size={20} aria-hidden />
          </button>
        </div>
        <p className="mt-5 text-steel">
          O filme está disponível em Vimeo com acesso protegido. Ao abrir, use a senha informada no material oficial da produção.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          {production.watchUrl ? (
            <a className="btn btn-primary" href={production.watchUrl} target="_blank" rel="noreferrer">
              Abrir filme
            </a>
          ) : null}
          <button type="button" className="btn" onClick={onClose}>
            Voltar
          </button>
        </div>
      </div>
    </div>
  );
}
