"use client";

import { useRef } from "react";
import { motion } from "framer-motion";
import { MessageCircle } from "lucide-react";
import { COMPANY, waHref } from "@/lib/utils";

export function WhatsAppButton() {
  const ref = useRef<HTMLAnchorElement>(null);

  const handleMove = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    ref.current?.style.setProperty("--x", `${((e.clientX - rect.left) / rect.width) * 100}%`);
    ref.current?.style.setProperty("--y", `${((e.clientY - rect.top) / rect.height) * 100}%`);
  };

  return (
    <motion.a
      ref={ref}
      href={waHref(COMPANY.whatsappNumber)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      onMouseMove={handleMove}
      data-cursor-plain
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.4, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className="group fixed bottom-4 right-4 isolate sm:bottom-6 sm:right-6 z-40 inline-flex h-12 w-12 items-center justify-center overflow-hidden rounded-full border border-gold/50 bg-ivory/90 text-gold-dark shadow-[0_8px_24px_-8px_rgba(156,112,43,0.35)] backdrop-blur-md transition-colors duration-500 hover:border-gold hover:text-espresso"
    >
      <span aria-hidden className="liquid-fill absolute inset-0 -z-10 rounded-full bg-gold" />
      <MessageCircle className="relative h-5 w-5" strokeWidth={1.5} />
    </motion.a>
  );
}
