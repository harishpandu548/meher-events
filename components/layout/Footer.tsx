"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Instagram, MapPin, Phone } from "lucide-react";
import { Logo } from "@/components/ui/Logo";
import { COMPANY, telHref } from "@/lib/utils";
import { services } from "@/lib/data/services";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/portfolio", label: "Portfolio" },
  { href: "/gallery", label: "Gallery" },
  { href: "/contact", label: "Contact" },
];

export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-line bg-champagne">
      <div className="pointer-events-none absolute inset-0 bg-stage-glow opacity-70" />
      <div className="container-prod relative z-10 py-16 lg:py-20">
        <div className="grid grid-cols-2 gap-x-6 gap-y-12 lg:grid-cols-4 lg:gap-14">
          <div className="col-span-2 flex flex-col gap-5">
            <Logo size="md" />
            <p className="max-w-sm font-body text-sm leading-relaxed text-espresso/70">
              A Hyderabad-based technical event production company specialising
              in LED screens, professional audio, lighting, trussing, AV and
              special effects — engineering the technical backbone behind
              unforgettable live experiences.
            </p>
            <a
              href={COMPANY.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-fit items-center gap-2 font-body text-xs uppercase tracking-[0.2em] text-espresso/70 transition-colors hover:text-gold-dark"
            >
              <Instagram className="h-4 w-4" strokeWidth={1.5} />
              {COMPANY.instagramHandle}
            </a>
          </div>

          <div className="flex flex-col gap-4">
            <span className="font-body text-xs uppercase tracking-[0.3em] text-gold-dark/90">
              Navigate
            </span>
            {navLinks.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className="font-body text-sm text-espresso/65 transition-colors hover:text-gold-dark"
              >
                {l.label}
              </Link>
            ))}
          </div>

          <div className="flex flex-col gap-4">
            <span className="font-body text-xs uppercase tracking-[0.3em] text-gold-dark/90">
              Services
            </span>
            {services.slice(0, 6).map((s) => (
              <Link
                key={s.slug}
                href="/services"
                className="font-body text-sm text-espresso/65 transition-colors hover:text-gold-dark"
              >
                {s.shortTitle}
              </Link>
            ))}
          </div>
        </div>

        <div className="gold-line my-12" />

        <div className="flex flex-col gap-3 font-body text-sm text-espresso/65 md:flex-row md:items-center md:gap-8">
          <span className="flex items-center gap-2">
            <MapPin className="h-4 w-4 shrink-0 text-gold-dark/80" strokeWidth={1.5} />
            {COMPANY.address}
          </span>
          <span className="flex flex-wrap items-center gap-x-5 gap-y-3">
            {COMPANY.phones.map((p) => (
              <a
                key={p}
                href={telHref(p)}
                className="flex items-center gap-2 whitespace-nowrap transition-colors hover:text-gold-dark"
              >
                <Phone className="h-4 w-4 text-gold-dark/80" strokeWidth={1.5} />
                {p}
              </a>
            ))}
          </span>
        </div>

        <p className="mt-10 font-body text-[11px] uppercase tracking-[0.2em] text-espresso/40">
          © {new Date().getFullYear()} Meher Events. All rights reserved.
        </p>
      </div>

      <motion.div
        aria-hidden
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
        className="group select-none pb-2 text-center font-display text-[min(18vw,22rem)] font-semibold leading-none"
      >
        <span className="text-outline-gold">MEHER</span>
      </motion.div>
    </footer>
  );
}
