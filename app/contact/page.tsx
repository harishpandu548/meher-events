import type { Metadata } from "next";
import { Phone, Instagram, MapPin, MessageCircle } from "lucide-react";
import { EnquiryForm } from "@/components/contact/EnquiryForm";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { Reveal } from "@/components/ui/Reveal";
import { LinkButton } from "@/components/ui/Button";
import { COMPANY, telHref, waHref } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact Meher Events in Hyderabad for LED, audio, lighting, trussing, AV and special effects event production.",
};

export default function ContactPage() {
  return (
    <section className="relative bg-ivory/95 pb-20 pt-32 sm:pb-28 sm:pt-36 lg:pt-44">
      <div className="container-prod">
        <div className="animate-fade-up">
          <SectionLabel>Get In Touch</SectionLabel>
        </div>
        <div className="animate-fade-up" style={{ animationDelay: "80ms" }}>
          <h1 className="mt-8 max-w-2xl font-display text-[2.6rem] font-extrabold min-[400px]:text-5xl leading-[0.98] text-espresso sm:text-6xl">
            Let&apos;s plan your event.
          </h1>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-10 sm:mt-16 lg:grid-cols-12 xl:gap-16">
          <Reveal delay={0.15} className="lg:col-span-7">
            <div className="border border-line bg-champagne p-5 sm:p-10">
              <EnquiryForm />
            </div>
          </Reveal>

          <div className="flex flex-col gap-6 lg:col-span-5 lg:gap-8">
            <Reveal delay={0.1}>
              <div className="border border-line p-8">
                <span className="font-body text-xs uppercase tracking-[0.3em] text-gold-dark/90">
                  Call or WhatsApp
                </span>
                <div className="mt-5 flex flex-col gap-4">
                  {COMPANY.phones.map((p) => (
                    <div key={p} className="flex items-center justify-between gap-4">
                      <a
                        href={telHref(p)}
                        className="flex items-center gap-3 font-display text-xl text-espresso hover:text-gold-dark"
                      >
                        <Phone className="h-5 w-5 text-gold-dark" strokeWidth={1.5} />
                        {p}
                      </a>
                      <a
                        href={waHref(p)}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Chat on WhatsApp with ${p}`}
                        className="flex h-11 w-11 shrink-0 items-center justify-center border border-line text-espresso/60 hover:border-gold hover:text-gold-dark"
                      >
                        <MessageCircle className="h-4 w-4" strokeWidth={1.5} />
                      </a>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.15}>
              <div className="border border-line p-8">
                <span className="font-body text-xs uppercase tracking-[0.3em] text-gold-dark/90">
                  Location
                </span>
                <div className="mt-5 flex items-start gap-3">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-gold-dark" strokeWidth={1.5} />
                  <p className="font-body text-sm leading-relaxed text-muted">
                    {COMPANY.address}
                  </p>
                </div>
                <LinkButton
                  href={COMPANY.mapsUrl}
                  target="_blank"
                  variant="ghost"
                  className="mt-5"
                >
                  Get Directions
                </LinkButton>
              </div>
            </Reveal>

            <Reveal delay={0.2}>
              <div className="border border-line p-8">
                <span className="font-body text-xs uppercase tracking-[0.3em] text-gold-dark/90">
                  Follow Us
                </span>
                <a
                  href={COMPANY.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 flex items-center gap-3 font-display text-xl text-espresso hover:text-gold-dark"
                >
                  <Instagram className="h-5 w-5 text-gold-dark" strokeWidth={1.5} />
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
