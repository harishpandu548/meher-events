"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion, useMotionValue, useSpring } from "framer-motion";

/**
 * Brand cursor: a small ring with the Meher Events monogram mark, which
 * expands into a filled label (e.g. "View", "Play") over interactive
 * elements tagged with data-cursor-label="...". Falls back to the native
 * cursor on touch/coarse-pointer devices and over text fields.
 *
 * Elements tagged data-cursor-plain (buttons and links with their own
 * liquid-fill hover effect) hide the cursor entirely on hover, so only
 * the button's own fill animation is visible.
 */
export function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [plainHover, setPlainHover] = useState(false);
  const [label, setLabel] = useState<string | null>(null);
  const [textField, setTextField] = useState(false);
  const [visible, setVisible] = useState(false);

  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const springX = useSpring(x, { damping: 30, stiffness: 400, mass: 0.4 });
  const springY = useSpring(y, { damping: 30, stiffness: 400, mass: 0.4 });

  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    const mq = window.matchMedia("(pointer: fine) and (hover: hover)");
    const sync = () => setEnabled(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    if (!enabled) return;

    const move = (e: MouseEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
      if (!visible) setVisible(true);
    };

    const over = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;

      const fieldEl = target.closest("input, textarea, select, [contenteditable='true']");
      setTextField(!!fieldEl);

      const plain = target.closest("[data-cursor-plain]");
      setPlainHover(!!plain && !fieldEl);

      const interactive = target.closest<HTMLElement>(
        "a, button, [role='button'], [data-cursor-label]"
      );
      if (interactive && !fieldEl && !plain) {
        setHovered(true);
        setLabel(interactive.getAttribute("data-cursor-label"));
      } else {
        setHovered(false);
        setLabel(null);
      }
    };

    const leave = () => setVisible(false);

    window.addEventListener("mousemove", move, { passive: true });
    window.addEventListener("mouseover", over, { passive: true });
    document.addEventListener("mouseleave", leave);

    return () => {
      window.removeEventListener("mousemove", move);
      window.removeEventListener("mouseover", over);
      document.removeEventListener("mouseleave", leave);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [enabled, visible, x, y]);

  if (!enabled) return null;

  const showNative = textField;

  return (
    <motion.div
      aria-hidden
      className="pointer-events-none fixed left-0 top-0 z-[100] -translate-x-1/2 -translate-y-1/2"
      style={{ x: springX, y: springY, opacity: visible && !showNative && !plainHover ? 1 : 0 }}
      transition={{ opacity: { duration: 0.2 } }}
    >
      <motion.div
        animate={{
          width: label ? 72 : hovered ? 44 : 32,
          height: label ? 72 : hovered ? 44 : 32,
          backgroundColor: hovered ? "#D4AF37" : "rgba(255,249,240,0.55)",
          borderColor: hovered ? "#D4AF37" : "rgba(156,112,43,0.5)",
        }}
        transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
        className="flex items-center justify-center rounded-full border backdrop-blur-sm"
      >
        {label ? (
          <span className="font-body text-[10px] font-medium uppercase tracking-wider text-espresso">
            {label}
          </span>
        ) : (
          !hovered && (
            <span className="relative block h-[22px] w-[22px]">
              <Image src="/media/brand/logo-mark.webp" alt="" fill sizes="22px" className="object-contain" />
            </span>
          )
        )}
      </motion.div>
    </motion.div>
  );
}
