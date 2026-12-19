"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Lightbulb, Monitor, Volume2, Sparkles } from "lucide-react";
import { IllustrativeTag } from "@/components/ui/IllustrativeTag";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/lib/utils";

const layers = [
  {
    id: "lighting",
    label: "Lighting",
    icon: Lightbulb,
    accent: "#F59E0B",
    image: "/media/gallery/moving-head-rig.webp",
    alt: "Moving-head lights on a truss casting blue and magenta beams",
    copy: "Moving heads, washes and programmed cues that shape mood and highlight every moment on stage.",
  },
  {
    id: "led",
    label: "LED Visuals",
    icon: Monitor,
    accent: "#1F6FA8",
    image: "/media/services/led-screens.webp",
    alt: "Large LED video wall glowing behind a stage",
    copy: "Large-format backdrops and video walls delivering sharp, scalable visual storytelling.",
  },
  {
    id: "audio",
    label: "Audio",
    icon: Volume2,
    accent: "#B5567A",
    image: "/media/gallery/line-array.webp",
    alt: "Line array speakers suspended above a stage",
    copy: "Line arrays and live mixing tuned to the room, so every word and note lands with clarity.",
  },
  {
    id: "sfx",
    label: "Special Effects",
    icon: Sparkles,
    accent: "#D13B3B",
    image: "/media/services/special-effects.webp",
    alt: "CO2 jets and haze bursting across a concert stage",
    copy: "Atmospheric effects synchronized to light and sound for the final layer of spectacle.",
  },
];

export function LightSoundExperience() {
  const [active, setActive] = useState(0);
  const current = layers[active];

  return (
    <section className="relative overflow-hidden bg-ivory/95 py-20 md:py-28 xl:py-40">
      <div className="container-prod relative z-10">
        <Reveal>
          <SectionLabel>Signature Experience</SectionLabel>
        </Reveal>
        <Reveal delay={0.1}>
          <h2 className="mt-8 max-w-2xl font-display text-4xl font-bold leading-[1.05] text-espresso sm:text-5xl">
            From Silence to Spectacle.
          </h2>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:mt-16 sm:gap-10 lg:grid-cols-12 lg:items-center xl:gap-12">
          <div className="relative lg:col-span-7">
            <div className="relative aspect-[3/2] w-full overflow-hidden border border-gold/30 bg-espresso">
              {layers.map((layer, i) => (
                <Image
                  key={layer.id}
                  src={layer.image}
                  alt={layer.alt}
                  aria-hidden={i !== active}
                  fill
                  sizes="(min-width: 1024px) 56vw, 100vw"
                  className={cn(
                    "object-cover transition-[opacity,transform] duration-1000 ease-cinematic",
                    i === active ? "scale-100 opacity-100" : "scale-105 opacity-0"
                  )}
                />
              ))}
              <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-espresso/80 to-transparent" />
              <div className="absolute bottom-3 left-4 flex items-center gap-2.5 sm:bottom-5 sm:left-6">
                <current.icon className="h-5 w-5 text-gold-light" strokeWidth={1.5} />
                <span className="font-body text-xs uppercase tracking-[0.2em] text-ivory">
                  {current.label}
                </span>
              </div>
              <IllustrativeTag />
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="flex flex-col gap-3">
              {layers.map((layer, i) => {
                const isActive = i === active;
                return (
                  <button
                    key={layer.id}
                    onClick={() => setActive(i)}
                    aria-pressed={isActive}
                    className={cn(
                      "group flex items-center gap-5 border px-5 py-4 text-left transition-all duration-300 ease-cinematic sm:px-6 sm:py-5",
                      isActive
                        ? "border-gold/50 bg-gold/5"
                        : "border-line hover:border-gold-dark/30"
                    )}
                  >
                    <layer.icon
                      className="h-6 w-6 shrink-0 transition-colors duration-300"
                      style={{ color: isActive ? layer.accent : "rgba(50,43,36,0.35)" }}
                      strokeWidth={1.5}
                    />
                    <div>
                      <span
                        className={cn(
                          "font-display text-xl transition-colors duration-300",
                          isActive ? "text-espresso" : "text-espresso/60"
                        )}
                      >
                        {layer.label}
                      </span>
                      <AnimatePresence>
                        {isActive && (
                          <motion.p
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: "auto" }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{ duration: 0.4 }}
                            className="mt-1 max-w-sm overflow-hidden font-body text-sm text-muted"
                          >
                            {layer.copy}
                          </motion.p>
                        )}
                      </AnimatePresence>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
