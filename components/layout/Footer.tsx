"use client";

import Link from "next/link";
import { Instagram, ArrowUp, MapPin, Phone } from "lucide-react";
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
    <footer className="relative overflow-hidden border-t border-ivory/10 bg-charcoal">
      <div className="pointer-events-none absolute inset-0 bg-stage-glow opacity-60" />
      <div className="container-prod relative z-10 py-20">
        <div className="grid grid-cols-1 gap-14 md:grid-cols-2 lg:grid-cols-4">
          <div className="flex flex-col gap-5 lg:col-span-2">
            <Logo size="md" />
            <p className="max-w-sm font-body text-sm leading-relaxed text-ivory/60">
              A Hyderabad-based technical event production company specialising
              in LED screens, professional audio, lighting, trussing, AV and
              special effects — engineering the technical backbone behind
              unforgettable live experiences.
            </p>
            <a
              href={COMPANY.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-fit items-center gap-2 font-body text-xs uppercase tracking-[0.2em] text-ivory/70 transition-colors hover:text-gold"
            >
              <Instagram className="h-4 w-4" strokeWidth={1.5} />
              {COMPANY.instagramHandle}
            </a>
          </div>

          <div className="flex flex-col gap-4">
            <span className="font-body text-xs uppercase tracking-[0.3em] text-gold/80">
              Navigate
            </span>
            {navLinks.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className="font-body text-sm text-ivory/60 transition-colors hover:text-gold"
              >
                {l.label}
              </Link>
            ))}
          </div>

          <div className="flex flex-col gap-4">
            <span className="font-body text-xs uppercase tracking-[0.3em] text-gold/80">
              Services
            </span>
            {services.slice(0, 6).map((s) => (
              <Link
                key={s.slug}
                href={`/services/${s.slug}`}
                className="font-body text-sm text-ivory/60 transition-colors hover:text-gold"
              >
                {s.shortTitle}
              </Link>
            ))}
          </div>
        </div>

        <div className="gold-line my-12" />

        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-col gap-3 font-body text-sm text-ivory/60 md:flex-row md:items-center md:gap-8">
            <span className="flex items-center gap-2">
              <MapPin className="h-4 w-4 text-gold/70" strokeWidth={1.5} />
              {COMPANY.address}
            </span>
            <span className="flex items-center gap-4">
              {COMPANY.phones.map((p) => (
                <a
                  key={p}
                  href={telHref(p)}
                  className="flex items-center gap-2 transition-colors hover:text-gold"
                >
                  <Phone className="h-4 w-4 text-gold/70" strokeWidth={1.5} />
                  {p}
                </a>
              ))}
            </span>
          </div>

          <button
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="inline-flex items-center gap-2 self-start font-body text-xs uppercase tracking-[0.2em] text-ivory/60 transition-colors hover:text-gold md:self-auto"
          >
            Back to top
            <ArrowUp className="h-4 w-4" strokeWidth={1.5} />
          </button>
        </div>

        <p className="mt-10 font-body text-[11px] uppercase tracking-[0.2em] text-ivory/30">
          © {new Date().getFullYear()} Meher Events. All rights reserved.
        </p>
      </div>

      <div
        aria-hidden
        className="select-none pb-2 text-center font-display text-[18vw] font-semibold leading-none text-ivory/[0.03]"
      >
        MEHER
      </div>
    </footer>
  );
}
