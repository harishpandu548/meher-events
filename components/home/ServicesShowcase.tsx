"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, Monitor, Volume2, Construction, Lightbulb, Tv, Sparkles } from "lucide-react";
import { services } from "@/lib/data/services";
import { MediaPlaceholder } from "@/components/ui/MediaPlaceholder";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { Reveal } from "@/components/ui/Reveal";

const icons = [Monitor, Volume2, Construction, Lightbulb, Tv, Sparkles];

export function ServicesShowcase() {
  const [active, setActive] = useState(0);
  const activeService = services[active];

  return (
    <section className="relative bg-charcoal py-28 lg:py-40">
      <div className="container-prod">
        <Reveal>
          <SectionLabel>Our Capabilities</SectionLabel>
        </Reveal>
        <Reveal delay={0.1}>
          <h2 className="mt-8 max-w-3xl font-display text-4xl font-bold leading-[1.05] text-ivory sm:text-5xl">
            Six disciplines. One seamless production.
          </h2>
        </Reveal>

        {/* Desktop: interactive split layout */}
        <div className="mt-16 hidden gap-16 lg:grid lg:grid-cols-12">
          <div className="lg:col-span-5">
            <ul className="divide-y divide-ivory/10 border-y border-ivory/10">
              {services.map((service, i) => {
                const Icon = icons[i];
                const isActive = i === active;
                return (
                  <li key={service.slug}>
                    <button
                      onMouseEnter={() => setActive(i)}
                      onFocus={() => setActive(i)}
                      className="group flex w-full items-center justify-between py-6 text-left"
                    >
                      <span className="flex items-center gap-5">
                        <Icon
                          className={`h-5 w-5 transition-colors duration-300 ${
                            isActive ? "text-gold" : "text-ivory/40"
                          }`}
                          strokeWidth={1.5}
                        />
                        <span
                          className={`font-display text-2xl transition-colors duration-300 ${
                            isActive ? "text-gold-sheen" : "text-ivory/70"
                          }`}
                        >
                          {service.title}
                        </span>
                      </span>
                      <ArrowUpRight
                        className={`h-5 w-5 transition-all duration-300 ${
                          isActive
                            ? "translate-x-0 translate-y-0 text-gold opacity-100"
                            : "-translate-x-1 translate-y-1 text-ivory/30 opacity-0 group-hover:opacity-60"
                        }`}
                        strokeWidth={1.5}
                      />
                    </button>
                  </li>
                );
              })}
            </ul>
            <p className="mt-8 max-w-md font-body text-sm leading-relaxed text-ivory/60">
              {activeService.description}
            </p>
            <Link
              href={`/services/${activeService.slug}`}
              className="mt-6 inline-flex items-center gap-2 font-body text-xs uppercase tracking-[0.2em] text-gold transition-colors hover:text-champagne"
            >
              View Service <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} />
            </Link>
          </div>

          <div className="relative lg:col-span-7">
            <div className="relative h-[520px] w-full overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeService.slug}
                  initial={{ opacity: 0, scale: 1.04 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                  className="absolute inset-0"
                >
                  <MediaPlaceholder
                    tone={activeService.mediaTone}
                    label={activeService.title}
                    icon={icons[active]}
                    className="h-full w-full"
                  />
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>

        {/* Mobile / tablet: stacked cards */}
        <div className="mt-14 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:hidden">
          {services.map((service, i) => {
            const Icon = icons[i];
            return (
              <Reveal key={service.slug} delay={i * 0.05}>
                <Link href={`/services/${service.slug}`} className="group block">
                  <div className="relative h-60 w-full overflow-hidden">
                    <MediaPlaceholder
                      tone={service.mediaTone}
                      label={service.title}
                      icon={Icon}
                      className="h-full w-full transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                  <div className="mt-4 flex items-center justify-between">
                    <h3 className="font-display text-xl text-ivory">
                      {service.title}
                    </h3>
                    <ArrowUpRight className="h-5 w-5 text-gold" strokeWidth={1.5} />
                  </div>
                  <p className="mt-2 font-body text-sm text-ivory/55">
                    {service.tagline}
                  </p>
                </Link>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
