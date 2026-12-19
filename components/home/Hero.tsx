"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { LinkButton } from "@/components/ui/Button";
import { IllustrativeTag } from "@/components/ui/IllustrativeTag";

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
    <section className="relative flex min-h-[100svh] w-full items-center overflow-hidden bg-ivory pt-24 lg:pt-20 lg:portrait:min-h-[52rem]">
      <div
        aria-hidden
        className="absolute inset-0 bg-[radial-gradient(ellipse_70%_50%_at_15%_20%,rgba(212,175,55,0.08),transparent_70%)]"
      />

      <div className="container-prod relative z-10 grid grid-cols-1 items-center gap-12 py-10 lg:grid-cols-[1.08fr_0.92fr] lg:gap-10">
        <div className="min-w-0">
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="mb-6 flex items-center gap-3 font-body text-[10px] uppercase tracking-[0.1em] text-gold-dark/90 min-[420px]:text-xs min-[420px]:tracking-[0.12em] sm:tracking-[0.35em] lg:tracking-[0.2em] xl:tracking-[0.35em]"
          >
            <span className="h-px w-5 shrink-0 bg-gold/60 sm:w-8" />
            Hyderabad &middot; Technical Event Production
          </motion.p>

          <motion.h1
            variants={headingContainer}
            initial="hidden"
            animate="visible"
            className="font-display text-[9.6vw] font-extrabold leading-[0.98] text-espresso sm:text-[8vw] lg:text-[min(4.6vw,4.5rem)]"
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
            className="mt-8 max-w-xl font-body text-base leading-relaxed text-muted sm:text-lg"
          >
            Professional LED screens, audio, lighting, trussing and special
            effects — designed to bring your event to life.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 1.3, ease: [0.16, 1, 0.3, 1] }}
            className="mt-10 grid grid-cols-1 gap-4 min-[540px]:flex min-[540px]:items-center min-[540px]:gap-5"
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
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="relative aspect-[3/2] w-full"
        >
          <div className="absolute -inset-3 border border-gold/40" />
          <Image
            src="/media/gallery/concert-led.webp"
            alt="LED video wall stage backdrop"
            fill
            priority
            sizes="(min-width: 1024px) 46vw, 100vw"
            className="object-cover"
          />
          <IllustrativeTag />
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8, duration: 1 }}
        className="absolute bottom-6 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-2 lg:flex"
      >
        <span className="font-body text-[10px] uppercase tracking-[0.3em] text-muted/80">
          Scroll
        </span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
        >
          <ChevronDown className="h-5 w-5 text-gold-dark/80" strokeWidth={1.5} />
        </motion.div>
      </motion.div>
    </section>
  );
}
