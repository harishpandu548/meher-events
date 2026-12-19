"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, Monitor, Volume2, Construction, Lightbulb, Tv, Sparkles } from "lucide-react";
import { services } from "@/lib/data/services";
import { MediaPlaceholder } from "@/components/ui/MediaPlaceholder";
import { IllustrativeTag } from "@/components/ui/IllustrativeTag";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { Reveal } from "@/components/ui/Reveal";
import { LinkButton } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

const icons = [Monitor, Volume2, Construction, Lightbulb, Tv, Sparkles];

export function ServicesShowcase() {
  const [active, setActive] = useState(0);
  const activeService = services[active];

  return (
    <section className="relative bg-champagne/95 py-20 md:py-28 xl:py-40">
      <div className="container-prod">
        <Reveal>
          <SectionLabel>Our Capabilities</SectionLabel>
        </Reveal>
        <Reveal delay={0.1}>
          <h2 className="mt-8 max-w-3xl font-display text-4xl font-bold leading-[1.05] text-espresso sm:text-5xl">
            Six disciplines. One seamless production.
          </h2>
        </Reveal>

        {/* Desktop: interactive split layout */}
        <div className="mt-16 hidden items-center gap-10 lg:grid lg:grid-cols-12 xl:gap-16">
          <div className="lg:col-span-5">
            <ul className="divide-y divide-line border-y border-line">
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
                            isActive ? "text-gold-dark" : "text-espresso/35"
                          }`}
                          strokeWidth={1.5}
                        />
                        <span
                          className={`font-display text-xl transition-colors duration-300 xl:text-2xl ${
                            isActive ? "text-gold-sheen" : "text-espresso/70"
                          }`}
                        >
                          {service.title}
                        </span>
                      </span>
                      <ArrowUpRight
                        className={`h-5 w-5 transition-all duration-300 ${
                          isActive
                            ? "translate-x-0 translate-y-0 text-gold-dark opacity-100"
                            : "-translate-x-1 translate-y-1 text-espresso/25 opacity-0 group-hover:opacity-60"
                        }`}
                        strokeWidth={1.5}
                      />
                    </button>
                  </li>
                );
              })}
            </ul>
            <p className="mt-8 max-w-md font-body text-sm leading-relaxed text-muted">
              {activeService.description}
            </p>
            <LinkButton href="/services" variant="ghost" className="mt-6">
              View All Services <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} />
            </LinkButton>
          </div>

          <div className="relative lg:col-span-7">
            <motion.div
              layout
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="relative w-full overflow-hidden bg-espresso"
              style={{ aspectRatio: activeService.imageAspect ?? "7/6" }}
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeService.slug}
                  initial={{ opacity: 0, scale: 1.04 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                  className="absolute inset-0"
                >
                  {activeService.image ? (
                    <>
                      <Image
                        src={activeService.image}
                        alt={activeService.title}
                        fill
                        sizes="(min-width: 1024px) 58vw, 100vw"
                        priority={active === 0}
                        className="object-cover"
                      />
                      <IllustrativeTag />
                    </>
                  ) : (
                    <MediaPlaceholder
                      tone={activeService.mediaTone}
                      label={activeService.title}
                      icon={icons[active]}
                      className="h-full w-full"
                    />
                  )}
                </motion.div>
              </AnimatePresence>
            </motion.div>
          </div>
        </div>

        {/* Mobile / tablet: stacked cards */}
        <div className="mt-10 grid grid-cols-1 gap-8 sm:mt-14 sm:grid-cols-2 lg:hidden">
          {services.map((service, i) => {
            const Icon = icons[i];
            return (
              <Reveal key={service.slug} delay={i * 0.05}>
                <Link href="/services" className="group block">
                  <div
                    className={cn("relative w-full overflow-hidden bg-espresso", !service.image && "h-60")}
                    style={service.imageAspect ? { aspectRatio: service.imageAspect } : undefined}
                  >
                    {service.image ? (
                      <>
                        <Image
                          src={service.image}
                          alt={service.title}
                          fill
                          sizes="(min-width: 640px) 48vw, 100vw"
                          className="object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                        <IllustrativeTag />
                      </>
                    ) : (
                      <MediaPlaceholder
                        tone={service.mediaTone}
                        label={service.title}
                        icon={Icon}
                        className="h-full w-full transition-transform duration-700 group-hover:scale-105"
                      />
                    )}
                  </div>
                  <div className="mt-4 flex items-center justify-between">
                    <h3 className="font-display text-xl text-espresso">
                      {service.title}
                    </h3>
                    <ArrowUpRight className="h-5 w-5 shrink-0 text-gold-dark" strokeWidth={1.5} />
                  </div>
                  <p className="mt-2 font-body text-sm text-muted">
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
