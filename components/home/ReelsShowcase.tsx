"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { Play, X, Instagram, Film } from "lucide-react";
import { reels, type Reel } from "@/lib/data/reels";
import { MediaPlaceholder } from "@/components/ui/MediaPlaceholder";
import { Portal } from "@/components/ui/Portal";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { Reveal } from "@/components/ui/Reveal";
import { LinkButton } from "@/components/ui/Button";
import { COMPANY } from "@/lib/utils";
import { useLenisLock } from "@/lib/useLenisLock";

export function ReelsShowcase() {
  const [openReel, setOpenReel] = useState<Reel | null>(null);
  useLenisLock(openReel !== null);

  return (
    <section className="relative bg-ivory/95 py-20 md:py-28 xl:py-40">
      <div className="container-prod">
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <Reveal>
              <SectionLabel>In Motion</SectionLabel>
            </Reveal>
            <Reveal delay={0.1}>
              <h2 className="mt-8 max-w-xl font-display text-4xl font-bold leading-[1.05] text-espresso sm:text-5xl">
                Experience Meher Events in Motion.
              </h2>
            </Reveal>
          </div>
          <Reveal delay={0.15} className="shrink-0">
            <LinkButton href={COMPANY.instagramUrl} variant="secondary" target="_blank" className="px-5 tracking-[0.08em] sm:px-8 sm:tracking-[0.14em]">
              <Instagram className="h-4 w-4 shrink-0" strokeWidth={1.5} />
              Follow {COMPANY.instagramHandle}
            </LinkButton>
          </Reveal>
        </div>

        <div className="mt-10 grid grid-cols-2 gap-3 sm:mt-16 sm:gap-5 md:grid-cols-4">
          {reels.map((reel, i) => (
            <Reveal key={reel.id} delay={i * 0.06}>
              <button
                onClick={() =>
                  reel.localVideoSrc
                    ? setOpenReel(reel)
                    : window.open(reel.instagramUrl, "_blank", "noopener,noreferrer")
                }
                data-cursor-label="Play"
                className="group relative block aspect-[9/16] w-full overflow-hidden text-left"
              >
                {reel.thumbnail ? (
                  <Image
                    src={reel.thumbnail}
                    alt={reel.title}
                    fill
                    sizes="(min-width: 768px) 23vw, 48vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                ) : (
                  <MediaPlaceholder
                    tone="purple"
                    label={reel.category}
                    icon={Film}
                    className="h-full w-full transition-transform duration-700 group-hover:scale-105"
                    showTag={false}
                  />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-espresso/90 via-espresso/10 to-transparent" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="flex h-14 w-14 items-center justify-center rounded-full border border-gold/60 bg-espresso/50 backdrop-blur-sm transition-transform duration-300 group-hover:scale-110">
                    <Play className="ml-0.5 h-5 w-5 fill-gold text-gold" />
                  </span>
                </div>
                <div className="absolute inset-x-0 bottom-0 p-3 sm:p-4">
                  <p className="font-body text-xs uppercase tracking-[0.15em] text-gold/80">
                    {reel.category}
                  </p>
                  <p className="mt-1 font-display text-base text-ivory">
                    {reel.title}
                  </p>
                </div>
              </button>
            </Reveal>
          ))}
        </div>

        <p className="mt-6 font-body text-xs text-muted/80">
          Reels open the original post on Instagram unless a video file has
          been added for in-page playback.
        </p>
      </div>

      <Portal>
        <AnimatePresence>
          {openReel && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-[70] flex items-center justify-center bg-espresso/95 p-6 backdrop-blur-sm"
              onClick={() => setOpenReel(null)}
            >
              <button
                aria-label="Close"
                onClick={() => setOpenReel(null)}
                className="absolute right-6 top-6 text-ivory/70 hover:text-gold"
              >
                <X className="h-7 w-7" strokeWidth={1.5} />
              </button>
              <motion.div
                initial={{ scale: 0.95, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.95, opacity: 0 }}
                transition={{ duration: 0.3 }}
                onClick={(e) => e.stopPropagation()}
                className="relative aspect-[9/16] max-h-[85vh] w-full max-w-sm overflow-hidden border border-gold/30 bg-black shadow-[0_20px_60px_-15px_rgba(0,0,0,0.6)]"
              >
                {openReel.localVideoSrc && (
                  <video
                    src={openReel.localVideoSrc}
                    controls
                    autoPlay
                    muted
                    playsInline
                    style={{ colorScheme: "dark" }}
                    className="h-full w-full object-contain"
                  />
                )}
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </Portal>
    </section>
  );
}
