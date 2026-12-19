"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { X, Camera, ArrowLeft, ArrowRight } from "lucide-react";
import { portfolioItems, type PortfolioItem } from "@/lib/data/portfolio";
import { MediaPlaceholder } from "@/components/ui/MediaPlaceholder";
import { Portal } from "@/components/ui/Portal";
import { IllustrativeTag } from "@/components/ui/IllustrativeTag";
import { cn } from "@/lib/utils";
import { useLenisLock } from "@/lib/useLenisLock";

const categories = ["All", ...Array.from(new Set(portfolioItems.map((p) => p.category)))];

export function PortfolioGrid() {
  const [filter, setFilter] = useState("All");
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const filtered = useMemo(
    () =>
      filter === "All"
        ? portfolioItems
        : portfolioItems.filter((p) => p.category === filter),
    [filter]
  );

  const openAt = (item: PortfolioItem) => {
    setActiveIndex(filtered.findIndex((p) => p.id === item.id));
  };

  const close = () => setActiveIndex(null);
  const step = (dir: 1 | -1) => {
    setActiveIndex((cur) => {
      if (cur === null) return cur;
      return (cur + dir + filtered.length) % filtered.length;
    });
  };

  const activeItem = activeIndex !== null ? filtered[activeIndex] : null;

  useLenisLock(activeItem !== null);

  return (
    <>
      <div className="flex flex-wrap gap-2 sm:gap-3">
        {categories.map((c) => (
          <button
            key={c}
            onClick={() => setFilter(c)}
            className={cn(
              "border px-4 py-2.5 font-body sm:px-5 text-xs uppercase tracking-[0.15em] transition-all duration-300",
              filter === c
                ? "border-gold bg-gold text-espresso"
                : "border-line text-espresso/60 hover:border-gold-dark/50 hover:text-gold-dark"
            )}
          >
            {c}
          </button>
        ))}
      </div>

      <div className="mt-12 columns-1 gap-6 sm:columns-2 lg:columns-3 [&>*]:mb-6">
        <AnimatePresence>
          {filtered.map((item, i) => (
            <motion.button
              key={item.id}
              layout
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5, delay: (i % 6) * 0.04 }}
              onClick={() => openAt(item)}
              data-cursor-label="View"
              className="group block w-full break-inside-avoid text-left"
            >
              <div
                className="relative w-full overflow-hidden"
                style={{ aspectRatio: item.imageAspect ?? (i % 3 === 0 ? "3/4" : "4/3") }}
              >
                {item.image ? (
                  <>
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      sizes="(min-width: 1024px) 31vw, (min-width: 640px) 48vw, 100vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <IllustrativeTag />
                  </>
                ) : (
                  <MediaPlaceholder
                    tone={item.mediaTone}
                    label={item.title}
                    icon={Camera}
                    className="h-full w-full transition-transform duration-700 group-hover:scale-105"
                  />
                )}
              </div>
              <div className="mt-3">
                <span className="font-body text-[11px] uppercase tracking-[0.2em] text-gold-dark/90">
                  {item.category}
                  {item.illustrative ? " \u00b7 Illustrative" : ""}
                </span>
                <h3 className="mt-1 font-display text-lg text-espresso">
                  {item.title}
                </h3>
              </div>
            </motion.button>
          ))}
        </AnimatePresence>
      </div>

      <Portal>
        <AnimatePresence>
          {activeItem && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-[70] flex flex-col bg-espresso/95 backdrop-blur-sm"
              onClick={close}
            >
              <div className="flex shrink-0 items-center justify-between px-6 py-4 sm:py-6">
                <span className="font-body text-xs uppercase tracking-[0.2em] text-ivory/50">
                  {activeItem.category}
                </span>
                <button onClick={close} aria-label="Close" className="text-ivory/70 hover:text-gold">
                  <X className="h-7 w-7" strokeWidth={1.5} />
                </button>
              </div>
              <div
                className="relative mx-auto flex min-h-0 w-full max-w-4xl flex-1 items-center justify-center px-12 pb-4 sm:px-14 sm:pb-8"
                onClick={(e) => e.stopPropagation()}
              >
                <button
                  onClick={() => step(-1)}
                  aria-label="Previous"
                  className="absolute left-0.5 z-10 flex h-11 w-11 items-center justify-center text-ivory/60 hover:text-gold"
                >
                  <ArrowLeft className="h-6 w-6" strokeWidth={1.5} />
                </button>
                <div
                  className="relative w-full max-h-full"
                  style={{ aspectRatio: activeItem.imageAspect ?? "4/3" }}
                >
                  {activeItem.image ? (
                    <>
                      <Image
                        src={activeItem.image}
                        alt={activeItem.title}
                        fill
                        sizes="(min-width: 1024px) 60vw, 100vw"
                        className="object-contain"
                      />
                      <IllustrativeTag />
                    </>
                  ) : (
                    <MediaPlaceholder
                      tone={activeItem.mediaTone}
                      label={activeItem.title}
                      icon={Camera}
                      className="h-full w-full"
                    />
                  )}
                </div>
                <button
                  onClick={() => step(1)}
                  aria-label="Next"
                  className="absolute right-0.5 z-10 flex h-11 w-11 items-center justify-center text-ivory/60 hover:text-gold"
                >
                  <ArrowRight className="h-6 w-6" strokeWidth={1.5} />
                </button>
              </div>
              <div className="shrink-0 px-6 pb-6 text-center sm:pb-10">
                <h3 className="font-display text-xl text-ivory sm:text-2xl">
                  {activeItem.title}
                </h3>
                {activeItem.description && (
                  <p className="mx-auto mt-2 max-w-md font-body text-sm text-ivory/55">
                    {activeItem.description}
                  </p>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </Portal>
    </>
  );
}
