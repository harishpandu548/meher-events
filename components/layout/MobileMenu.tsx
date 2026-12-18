"use client";

import { AnimatePresence, motion } from "framer-motion";
import Link from "next/link";
import { X } from "lucide-react";
import { Logo } from "@/components/ui/Logo";
import { COMPANY, telHref } from "@/lib/utils";

type Link_ = { href: string; label: string };

export function MobileMenu({
  open,
  onClose,
  links,
}: {
  open: boolean;
  onClose: () => void;
  links: Link_[];
}) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4 }}
          className="fixed inset-0 z-[60] flex flex-col bg-obsidian"
        >
          <div className="container-prod flex h-20 items-center justify-between">
            <Logo size="sm" />
            <button
              aria-label="Close menu"
              onClick={onClose}
              className="inline-flex h-10 w-10 items-center justify-center text-ivory"
            >
              <X className="h-6 w-6" strokeWidth={1.5} />
            </button>
          </div>

          <nav className="container-prod flex flex-1 flex-col justify-center gap-2">
            {links.map((link, i) => (
              <motion.div
                key={link.href}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 12 }}
                transition={{
                  delay: 0.08 + i * 0.07,
                  duration: 0.6,
                  ease: [0.16, 1, 0.3, 1],
                }}
              >
                <Link
                  href={link.href}
                  onClick={onClose}
                  className="font-display text-4xl text-ivory transition-colors duration-300 hover:text-gold sm:text-5xl"
                >
                  {link.label}
                </Link>
              </motion.div>
            ))}
          </nav>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.6 }}
            className="container-prod flex flex-col gap-4 pb-10"
          >
            <div className="gold-line" />
            <div className="flex flex-wrap items-center justify-between gap-4 pt-4">
              <div className="flex flex-col gap-1">
                {COMPANY.phones.map((p) => (
                  <a
                    key={p}
                    href={telHref(p)}
                    className="font-body text-sm text-ivory/70 hover:text-gold"
                  >
                    {p}
                  </a>
                ))}
              </div>
              <Link
                href="/contact"
                onClick={onClose}
                className="border border-gold/60 px-6 py-3 font-body text-xs uppercase tracking-[0.2em] text-gold"
              >
                Plan Your Event
              </Link>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
