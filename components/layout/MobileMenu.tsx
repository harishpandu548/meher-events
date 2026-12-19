"use client";

import { AnimatePresence, motion } from "framer-motion";
import Link from "next/link";
import { X } from "lucide-react";
import { Logo } from "@/components/ui/Logo";
import { LinkButton } from "@/components/ui/Button";
import { COMPANY, telHref } from "@/lib/utils";
import { useLenisLock } from "@/lib/useLenisLock";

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
  useLenisLock(open);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4 }}
          className="fixed inset-0 z-[60] flex flex-col bg-ivory"
        >
          <div className="container-prod flex h-20 items-center justify-between">
            <Logo size="sm" />
            <button
              aria-label="Close menu"
              onClick={onClose}
              data-cursor-plain
              className="inline-flex h-10 w-10 items-center justify-center text-espresso"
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
                  className="font-display text-4xl text-espresso transition-colors duration-300 hover:text-gold-dark sm:text-5xl"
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
                    className="font-body text-sm text-espresso/70 hover:text-gold-dark"
                  >
                    {p}
                  </a>
                ))}
              </div>
              <LinkButton
                href="/contact"
                variant="ghost"
                className="!px-6 !py-3 !text-xs !tracking-[0.2em]"
                onClick={onClose}
              >
                Plan Your Event
              </LinkButton>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
