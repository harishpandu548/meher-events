"use client";

import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { LinkButton } from "@/components/ui/Button";

const line1 = "WE ENGINEER";
const line2 = "UNFORGETTABLE";
const line3 = "EXPERIENCES.";

const headingContainer = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.18, delayChildren: 0.3 } },
};

const headingLine = {
  hidden: { opacity: 0, y: 60 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 1.1, ease: [0.16, 1, 0.3, 1] },
  },
};

export function Hero() {
  return (
    <section className="relative flex h-[100svh] min-h-[640px] w-full items-center overflow-hidden bg-obsidian">
      {/* Fallback cinematic backdrop — replace with a background <video> of
          live event production (stage lighting, LED, trussing) once footage
          is supplied. See /public/media/hero/README.md */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_40%,rgba(212,175,55,0.14),transparent_70%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_20%_80%,rgba(124,58,237,0.12),transparent_70%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_85%_75%,rgba(37,99,235,0.1),transparent_70%)]" />
        <div className="noise-overlay" />
        <div
          aria-hidden
          className="absolute inset-x-0 bottom-0 h-[60%] opacity-40"
          style={{
            backgroundImage:
              "repeating-linear-gradient(90deg, rgba(212,175,55,0.08) 0px, rgba(212,175,55,0.08) 2px, transparent 2px, transparent 60px)",
            maskImage: "linear-gradient(to top, black, transparent)",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/40 to-obsidian/70" />
      </div>

      <div className="container-prod relative z-10 pt-20">
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="mb-6 font-body text-xs uppercase tracking-[0.4em] text-gold/80"
        >
          Hyderabad &middot; Technical Event Production
        </motion.p>

        <motion.h1
          variants={headingContainer}
          initial="hidden"
          animate="visible"
          className="font-display text-[13vw] font-extrabold leading-[0.95] text-ivory sm:text-[10vw] lg:text-[6.5vw]"
        >
          <motion.span variants={headingLine} className="block">
            {line1}
          </motion.span>
          <motion.span variants={headingLine} className="block">
            {line2}
          </motion.span>
          <motion.span variants={headingLine} className="block text-gold-sheen">
            {line3}
          </motion.span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 1.1, ease: [0.16, 1, 0.3, 1] }}
          className="mt-8 max-w-xl font-body text-base leading-relaxed text-ivory/70 sm:text-lg"
        >
          Professional LED screens, audio, lighting, trussing and special
          effects — designed to bring your event to life.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 1.3, ease: [0.16, 1, 0.3, 1] }}
          className="mt-10 flex flex-wrap items-center gap-5"
        >
          <LinkButton href="/contact" variant="primary">
            Plan Your Event
          </LinkButton>
          <LinkButton href="/portfolio" variant="secondary">
            Explore Our Work
          </LinkButton>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8, duration: 1 }}
        className="absolute bottom-10 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-2"
      >
        <span className="font-body text-[10px] uppercase tracking-[0.3em] text-ivory/50">
          Scroll
        </span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
        >
          <ChevronDown className="h-5 w-5 text-gold/70" strokeWidth={1.5} />
        </motion.div>
      </motion.div>
    </section>
  );
}
