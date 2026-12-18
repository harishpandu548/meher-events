import type { Metadata } from "next";
import { Phone, Instagram, MapPin, MessageCircle } from "lucide-react";
import { EnquiryForm } from "@/components/contact/EnquiryForm";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { Reveal } from "@/components/ui/Reveal";
import { COMPANY, telHref, waHref } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact Meher Events in Hyderabad for LED, audio, lighting, trussing, AV and special effects event production.",
};

export default function ContactPage() {
  return (
    <section className="relative bg-obsidian pb-28 pt-36 lg:pt-44">
      <div className="container-prod">
        <Reveal>
          <SectionLabel>Get In Touch</SectionLabel>
        </Reveal>
        <Reveal delay={0.1}>
          <h1 className="mt-8 max-w-2xl font-display text-5xl font-extrabold leading-[0.98] text-ivory sm:text-6xl">
            Let&apos;s plan your event.
          </h1>
        </Reveal>

        <div className="mt-16 grid grid-cols-1 gap-16 lg:grid-cols-12">
          <Reveal delay={0.15} className="lg:col-span-7">
            <div className="border border-ivory/10 bg-charcoal p-6 sm:p-10">
              <EnquiryForm />
            </div>
          </Reveal>

          <div className="flex flex-col gap-8 lg:col-span-5">
            <Reveal delay={0.1}>
              <div className="border border-ivory/10 p-8">
                <span className="font-body text-xs uppercase tracking-[0.3em] text-gold/80">
                  Call or WhatsApp
                </span>
                <div className="mt-5 flex flex-col gap-4">
                  {COMPANY.phones.map((p) => (
                    <div key={p} className="flex items-center justify-between gap-4">
                      <a
                        href={telHref(p)}
                        className="flex items-center gap-3 font-display text-xl text-ivory hover:text-gold"
                      >
                        <Phone className="h-5 w-5 text-gold" strokeWidth={1.5} />
                        {p}
                      </a>
                      <a
                        href={waHref(p)}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Chat on WhatsApp with ${p}`}
                        className="flex h-9 w-9 items-center justify-center border border-ivory/20 text-ivory/60 hover:border-gold hover:text-gold"
                      >
                        <MessageCircle className="h-4 w-4" strokeWidth={1.5} />
                      </a>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.15}>
              <div className="border border-ivory/10 p-8">
                <span className="font-body text-xs uppercase tracking-[0.3em] text-gold/80">
                  Location
                </span>
                <div className="mt-5 flex items-start gap-3">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-gold" strokeWidth={1.5} />
                  <p className="font-body text-sm leading-relaxed text-ivory/65">
                    {COMPANY.address}
                  </p>
                </div>
                <a
                  href={COMPANY.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex items-center gap-2 font-body text-xs uppercase tracking-[0.2em] text-gold hover:text-champagne"
                >
                  Get Directions
                </a>
              </div>
            </Reveal>

            <Reveal delay={0.2}>
              <div className="border border-ivory/10 p-8">
                <span className="font-body text-xs uppercase tracking-[0.3em] text-gold/80">
                  Follow Us
                </span>
                <a
                  href={COMPANY.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 flex items-center gap-3 font-display text-xl text-ivory hover:text-gold"
                >
                  <Instagram className="h-5 w-5 text-gold" strokeWidth={1.5} />
                  {COMPANY.instagramHandle}
                </a>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
