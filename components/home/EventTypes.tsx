"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { eventTypes } from "@/lib/data/eventTypes";
import { MediaPlaceholder } from "@/components/ui/MediaPlaceholder";
import { IllustrativeTag } from "@/components/ui/IllustrativeTag";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { Reveal } from "@/components/ui/Reveal";
import { PartyPopper } from "lucide-react";

export function EventTypes() {
  return (
    <section className="relative bg-champagne/95 py-20 md:py-28 xl:py-40">
      <div className="container-prod">
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <Reveal>
              <SectionLabel>Every Occasion</SectionLabel>
            </Reveal>
            <Reveal delay={0.1}>
              <h2 className="mt-8 max-w-xl font-display text-4xl font-bold leading-[1.05] text-espresso sm:text-5xl">
                Production built for the moment.
              </h2>
            </Reveal>
          </div>
          <Reveal delay={0.15}>
            <p className="max-w-sm font-body text-sm text-muted">
              Our services adapt to the scale and character of your event —
              these are the occasions our systems are built to support.
            </p>
          </Reveal>
        </div>

        <div className="mt-10 columns-1 sm:mt-16 gap-5 sm:columns-2 lg:columns-3 [&>*]:mb-5">
          {eventTypes.map((type, i) => (
            <Reveal key={type.slug} delay={i * 0.06} className="break-inside-avoid">
              <motion.div
                whileHover="hover"
                className="group relative w-full cursor-default overflow-hidden"
                style={{ aspectRatio: type.imageAspect ?? "4/5" }}
              >
                <motion.div
                  variants={{ hover: { scale: 1.08 } }}
                  transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                  className="h-full w-full"
                >
                  {type.image ? (
                    <div className="relative h-full w-full bg-espresso">
                      <Image
                        src={type.image}
                        alt={type.title}
                        fill
                        sizes="(min-width: 1024px) 31vw, (min-width: 640px) 48vw, 100vw"
                        className="object-cover"
                      />
                      <IllustrativeTag className="bottom-auto top-3" />
                    </div>
                  ) : (
                    <MediaPlaceholder
                      tone={type.mediaTone}
                      label={type.title}
                      icon={PartyPopper}
                      className="h-full w-full"
                      showTag={false}
                    />
                  )}
                </motion.div>
                <div className="absolute inset-0 bg-gradient-to-t from-espresso via-espresso/20 to-transparent [@media(hover:none)]:via-espresso/60" />
                <div className="absolute inset-x-0 bottom-0 p-4 xl:p-6">
                  <h3 className="font-display text-xl text-ivory xl:text-2xl">
                    {type.title}
                  </h3>
                  <motion.p
                    variants={{ hover: { opacity: 1, height: "auto" } }}
                    initial={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.4 }}
                    className="mt-2 overflow-hidden font-body text-[13px] leading-snug text-ivory/75 xl:text-sm [@media(hover:none)]:!h-auto [@media(hover:none)]:!opacity-100"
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
