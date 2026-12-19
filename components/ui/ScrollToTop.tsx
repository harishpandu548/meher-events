"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUp } from "lucide-react";
import { lenisRef } from "@/lib/lenis";

export function ScrollToTop() {
  const [visible, setVisible] = useState(false);
  const ref = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 600);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollToTop = () => {
    if (lenisRef.current) {
      lenisRef.current.scrollTo(0, { duration: 1.1 });
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const handleMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    ref.current?.style.setProperty("--x", `${((e.clientX - rect.left) / rect.width) * 100}%`);
    ref.current?.style.setProperty("--y", `${((e.clientY - rect.top) / rect.height) * 100}%`);
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          ref={ref}
          initial={{ opacity: 0, y: 16, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 16, scale: 0.9 }}
          transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
          onClick={scrollToTop}
          onMouseMove={handleMove}
          aria-label="Back to top"
          data-cursor-plain
          className="group fixed bottom-[4.75rem] right-4 isolate sm:bottom-24 sm:right-6 z-40 inline-flex h-12 w-12 items-center justify-center overflow-hidden rounded-full border border-gold/50 bg-ivory/90 text-gold-dark shadow-[0_8px_24px_-8px_rgba(156,112,43,0.35)] backdrop-blur-md transition-colors duration-500 hover:border-gold hover:text-espresso"
        >
          <span aria-hidden className="liquid-fill absolute inset-0 -z-10 rounded-full bg-gold" />
          <ArrowUp className="relative h-5 w-5" strokeWidth={1.5} />
        </motion.button>
      )}
    </AnimatePresence>
  );
}
