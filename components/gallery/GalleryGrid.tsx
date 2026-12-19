"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { X, Image as ImageIcon } from "lucide-react";
import { galleryImages } from "@/lib/data/gallery";
import { MediaPlaceholder } from "@/components/ui/MediaPlaceholder";
import { Portal } from "@/components/ui/Portal";
import { IllustrativeTag } from "@/components/ui/IllustrativeTag";
import { cn } from "@/lib/utils";
import { useLenisLock } from "@/lib/useLenisLock";

const categories = ["All", ...Array.from(new Set(galleryImages.map((g) => g.category)))];

export function GalleryGrid() {
  const [filter, setFilter] = useState("All");
  const [active, setActive] = useState<string | null>(null);

  const filtered = useMemo(
    () => (filter === "All" ? galleryImages : galleryImages.filter((g) => g.category === filter)),
    [filter]
  );

  const activeImage = galleryImages.find((g) => g.id === active) ?? null;

  useLenisLock(activeImage !== null);

  return (
    <>
      <div className="container-prod flex flex-wrap justify-center gap-3 py-10">
        {categories.map((c) => (
          <button
            key={c}
            onClick={() => setFilter(c)}
            className={cn(
              "px-4 py-2 font-body text-xs uppercase tracking-[0.15em] transition-all duration-300",
              filter === c ? "text-gold-dark" : "text-espresso/50 hover:text-espresso"
            )}
          >
            {c}
          </button>
        ))}
      </div>

      <div className="columns-2 gap-1 sm:columns-3 lg:columns-4 [&>*]:mb-1">
        <AnimatePresence mode="popLayout">
          {filtered.map((img) => (
            <motion.button
              key={img.id}
              layout
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4 }}
              onClick={() => setActive(img.id)}
              data-cursor-label="View"
              className="group relative block w-full break-inside-avoid overflow-hidden"
              style={{ aspectRatio: img.imageAspect ?? "1/1" }}
            >
              {img.image ? (
                <div className="relative h-full w-full bg-espresso">
                  <Image
                    src={img.image}
                    alt={img.label}
                    fill
                    sizes="(min-width: 1024px) 23vw, (min-width: 640px) 31vw, 48vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <IllustrativeTag />
                </div>
              ) : (
                <MediaPlaceholder
                  tone={img.mediaTone}
                  label={img.label}
                  icon={ImageIcon}
                  className="h-full w-full transition-transform duration-700 group-hover:scale-110"
                  showTag={false}
                />
              )}
              <div className="absolute inset-0 flex items-end bg-espresso/0 p-4 opacity-0 transition-all duration-300 group-hover:bg-espresso/40 group-hover:opacity-100">
                <span className="font-body text-xs uppercase tracking-[0.15em] text-ivory">
                  {img.label}
                </span>
              </div>
            </motion.button>
          ))}
        </AnimatePresence>
      </div>

      <Portal>
        <AnimatePresence>
          {activeImage && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setActive(null)}
              className="fixed inset-0 z-[70] flex items-center justify-center bg-espresso/95 p-6 backdrop-blur-sm"
            >
              <button
                aria-label="Close"
                onClick={() => setActive(null)}
                className="absolute right-4 top-4 z-10 p-2 text-ivory/70 hover:text-gold"
              >
                <X className="h-7 w-7" strokeWidth={1.5} />
              </button>
              <motion.div
                initial={{ scale: 0.96, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                onClick={(e) => e.stopPropagation()}
                className="relative w-full max-w-3xl max-h-full bg-espresso"
                style={{ aspectRatio: activeImage.imageAspect ?? "4/3" }}
              >
                {activeImage.image ? (
                  <>
                    <Image
                      src={activeImage.image}
                      alt={activeImage.label}
                      fill
                      sizes="(min-width: 1024px) 60vw, 100vw"
                      className="object-contain"
                    />
                    <IllustrativeTag />
                  </>
                ) : (
                  <MediaPlaceholder
                    tone={activeImage.mediaTone}
                    label={activeImage.label}
                    icon={ImageIcon}
                    className="h-full w-full"
                  />
                )}
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </Portal>
    </>
  );
}
