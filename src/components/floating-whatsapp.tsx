"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { siteData } from "@/data/site-data";

export function FloatingWhatsapp() {
  return (
    <motion.a
      href={siteData.company.whatsappUrl}
      target="_blank"
      rel="noreferrer"
      aria-label="Falar com a Fornari Films pelo WhatsApp"
      title="Fale pelo WhatsApp"
      className="fixed bottom-5 right-5 z-40 inline-flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_18px_42px_rgba(0,0,0,.38)] transition hover:-translate-y-1 sm:bottom-7 sm:right-7 sm:h-[60px] sm:w-[60px]"
      style={{
        width: 56,
        height: 56,
        backgroundColor: "#25D366",
        borderRadius: "9999px"
      }}
      initial={{ y: 18, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.55, delay: 1 }}
    >
      <Image src="/icons/whatsapp.svg" alt="" width={32} height={32} aria-hidden />
    </motion.a>
  );
}
