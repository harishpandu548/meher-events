"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Lightbulb, Monitor, Volume2, Sparkles } from "lucide-react";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/lib/utils";

const layers = [
  {
    id: "lighting",
    label: "Lighting",
    icon: Lightbulb,
    glow: "radial-gradient(60% 60% at 50% 35%, rgba(245,158,11,0.35), transparent 70%)",
    accent: "#F59E0B",
    copy: "Moving heads, washes and programmed cues that shape mood and highlight every moment on stage.",
  },
  {
    id: "led",
    label: "LED Visuals",
    icon: Monitor,
    glow: "radial-gradient(60% 60% at 50% 35%, rgba(31,111,168,0.35), transparent 70%)",
    accent: "#1F6FA8",
    copy: "Large-format backdrops and video walls delivering sharp, scalable visual storytelling.",
  },
  {
    id: "audio",
    label: "Audio",
    icon: Volume2,
    glow: "radial-gradient(60% 60% at 50% 35%, rgba(122,28,58,0.35), transparent 70%)",
    accent: "#B5567A",
    copy: "Line arrays and live mixing tuned to the room, so every word and note lands with clarity.",
  },
  {
    id: "sfx",
    label: "Special Effects",
    icon: Sparkles,
    glow: "radial-gradient(60% 60% at 50% 35%, rgba(209,59,59,0.35), transparent 70%)",
    accent: "#D13B3B",
    copy: "Atmospheric effects synchronized to light and sound for the final layer of spectacle.",
  },
];

export function LightSoundExperience() {
  const [active, setActive] = useState(0);
  const current = layers[active];

  return (
    <section className="relative overflow-hidden bg-ivory/95 py-28 lg:py-40">
      <div className="container-prod relative z-10">
        <Reveal>
          <SectionLabel>Signature Experience</SectionLabel>
        </Reveal>
        <Reveal delay={0.1}>
          <h2 className="mt-8 max-w-2xl font-display text-4xl font-bold leading-[1.05] text-espresso sm:text-5xl">
            From Silence to Spectacle.
          </h2>
        </Reveal>

        <div className="mt-16 grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
          <div className="relative lg:col-span-7">
            <div className="relative aspect-[4/3] w-full overflow-hidden border border-gold/30 bg-espresso sm:aspect-[16/10]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={current.id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                  className="absolute inset-0"
                  style={{ backgroundImage: current.glow, backgroundColor: "#0c0c0c" }}
                >
                  <div className="noise-overlay" />
                  <div
                    className="absolute inset-0 opacity-[0.06]"
                    style={{
                      backgroundImage:
                        "linear-gradient(rgba(245,243,238,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(245,243,238,0.5) 1px, transparent 1px)",
                      backgroundSize: "36px 36px",
                    }}
                  />
                  <div className="relative z-10 flex h-full w-full flex-col items-center justify-center gap-4">
                    <motion.div
                      animate={{ scale: [1, 1.08, 1], opacity: [0.8, 1, 0.8] }}
                      transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut" }}
                    >
                      <current.icon
                        className="h-16 w-16"
                        style={{ color: current.accent }}
                        strokeWidth={1}
                      />
                    </motion.div>
                    <span className="font-body text-xs uppercase tracking-[0.3em] text-ivory/50">
                      {current.label} &mdash; Live Preview
                    </span>
                  </div>
                </motion.div>
              </AnimatePresence>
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
                    className={cn(
                      "group flex items-center gap-5 border px-6 py-5 text-left transition-all duration-400 ease-cinematic",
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
