"use client";

import { motion } from "framer-motion";
import { eventTypes } from "@/lib/data/eventTypes";
import { MediaPlaceholder } from "@/components/ui/MediaPlaceholder";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { Reveal } from "@/components/ui/Reveal";
import { PartyPopper } from "lucide-react";

export function EventTypes() {
  return (
    <section className="relative bg-charcoal py-28 lg:py-40">
      <div className="container-prod">
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <Reveal>
              <SectionLabel>Every Occasion</SectionLabel>
            </Reveal>
            <Reveal delay={0.1}>
              <h2 className="mt-8 max-w-xl font-display text-4xl font-bold leading-[1.05] text-ivory sm:text-5xl">
                Production built for the moment.
              </h2>
            </Reveal>
          </div>
          <Reveal delay={0.15}>
            <p className="max-w-sm font-body text-sm text-ivory/55">
              Our services adapt to the scale and character of your event —
              these are the occasions our systems are built to support.
            </p>
          </Reveal>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {eventTypes.map((type, i) => (
            <Reveal key={type.slug} delay={i * 0.06}>
              <motion.div
                whileHover="hover"
                className="group relative h-80 w-full cursor-default overflow-hidden"
              >
                <motion.div
                  variants={{ hover: { scale: 1.08 } }}
                  transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                  className="h-full w-full"
                >
                  <MediaPlaceholder
                    tone={type.mediaTone}
                    label={type.title}
                    icon={PartyPopper}
                    className="h-full w-full"
                    showTag={false}
                  />
                </motion.div>
                <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/20 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-6">
                  <h3 className="font-display text-2xl text-ivory">
                    {type.title}
                  </h3>
                  <motion.p
                    variants={{ hover: { opacity: 1, height: "auto" } }}
                    initial={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.4 }}
                    className="mt-2 overflow-hidden font-body text-sm text-ivory/65"
                  >
                    {type.description}
                  </motion.p>
                </div>
              </motion.div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
