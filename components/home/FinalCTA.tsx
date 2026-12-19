"use client";

import { motion } from "framer-motion";
import { MessageCircle } from "lucide-react";
import { LinkButton } from "@/components/ui/Button";
import { COMPANY, waHref } from "@/lib/utils";

export function FinalCTA() {
  return (
    <section className="relative flex min-h-[min(70vh,48rem)] items-center overflow-hidden bg-espresso py-20 sm:py-28">
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_60%_at_50%_30%,rgba(212,175,55,0.16),transparent_70%)]" />
        <div className="noise-overlay opacity-[0.025]" />
        <div
          aria-hidden
          className="absolute inset-x-0 bottom-0 h-1/2 opacity-20"
          style={{
            backgroundImage:
              "repeating-linear-gradient(90deg, rgba(212,175,55,0.12) 0px, rgba(212,175,55,0.12) 2px, transparent 2px, transparent 70px)",
            maskImage: "linear-gradient(to top, black, transparent)",
          }}
        />
      </div>

      <div className="container-prod relative z-10 text-center">
        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="font-display text-[8.6vw] font-extrabold leading-[0.98] text-ivory sm:text-6xl lg:text-7xl"
        >
          YOUR VISION.
          <br />
          <span className="text-gold-sheen">OUR PRODUCTION.</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, delay: 0.2 }}
          className="mx-auto mt-8 max-w-lg font-body text-base text-ivory/65 sm:text-lg"
        >
          Let&apos;s create an event that deserves to be remembered.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, delay: 0.35 }}
          className="mt-10 grid grid-cols-1 gap-4 min-[540px]:flex min-[540px]:items-center min-[540px]:justify-center min-[540px]:gap-5"
        >
          <LinkButton href="/contact" variant="primary">
            Discuss Your Event
          </LinkButton>
          <LinkButton
            href={waHref(COMPANY.whatsappNumber)}
            variant="outlineLight"
            target="_blank"
          >
            <MessageCircle className="h-4 w-4 shrink-0" strokeWidth={1.5} />
            Chat on WhatsApp
          </LinkButton>
        </motion.div>
      </div>
    </section>
  );
}
