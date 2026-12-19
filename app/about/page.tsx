import type { Metadata } from "next";
import Image from "next/image";
import { Users, Target, Ear, Sparkles } from "lucide-react";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { Reveal } from "@/components/ui/Reveal";
import { LinkButton } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "About",
  description:
    "Meher Events is a Hyderabad-based technical event production company specialising in LED screens, professional audio, lighting, trussing, AV and special effects.",
};

const focusAreas = [
  {
    icon: Target,
    title: "Technical Coordination",
    description:
      "Every system — LED, audio, lighting and structure — is planned to work together, not in isolation.",
  },
  {
    icon: Sparkles,
    title: "Visual Impact",
    description:
      "From large-format LED walls to atmospheric lighting, we build the visual language of your event.",
  },
  {
    icon: Ear,
    title: "Sound Quality",
    description:
      "Professional audio engineering tuned to the room, so every word and note is heard clearly.",
  },
  {
    icon: Users,
    title: "Attention to Detail",
    description:
      "Event-specific production solutions, built around your venue, schedule and requirements.",
  },
];

export default function AboutPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-ivory/95 pb-16 pt-32 sm:pt-40 lg:pb-28 lg:pt-52">
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_50%_at_80%_20%,rgba(212,175,55,0.1),transparent_70%)]" />
          <div className="noise-overlay" />
        </div>
        <div className="container-prod relative z-10">
          <div className="animate-fade-up">
            <SectionLabel>About Meher Events</SectionLabel>
          </div>
          <div className="animate-fade-up" style={{ animationDelay: "80ms" }}>
            <h1 className="mt-8 max-w-4xl font-display text-[2.6rem] font-extrabold leading-[0.98] text-espresso min-[400px]:text-5xl sm:text-6xl lg:text-7xl">
              Precision behind{" "}
              <span className="text-gold-sheen">every spectacle.</span>
            </h1>
          </div>
          <div className="animate-fade-up" style={{ animationDelay: "160ms" }}>
            <p className="mt-8 max-w-2xl font-body text-base leading-relaxed text-muted sm:text-lg">
              Meher Events is a Hyderabad-based technical event production
              company specialising in LED screens, professional audio,
              lighting, stage trussing, AV solutions and special effects. We
              exist to handle the technical craft behind live experiences —
              so the moment on stage always lands exactly as planned.
            </p>
          </div>
        </div>
      </section>

      <section className="relative bg-champagne/95 py-20 lg:py-32">
        <div className="container-prod grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-16">
          <Reveal className="relative aspect-[3/2] overflow-hidden lg:col-span-6 lg:aspect-auto lg:h-[520px]">
            <Image
              src="/media/about/crew.webp"
              alt="Meher Events production crew on-site"
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
            <span className="absolute bottom-4 right-4 inline-flex items-center gap-1.5 bg-espresso/70 px-3 py-1 font-body text-[10px] uppercase tracking-wider text-ivory backdrop-blur-sm">
              <Users className="h-3 w-3" strokeWidth={1.5} />
              Illustrative
            </span>
          </Reveal>
          <div className="flex flex-col justify-center lg:col-span-6">
            <Reveal>
              <h2 className="font-display text-3xl font-bold leading-tight text-espresso sm:text-4xl">
                A technical partner, not just a vendor.
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="mt-6 font-body text-base leading-relaxed text-muted">
                Based in Golnaka, Amberpet, Hyderabad, our team works directly
                with hosts, planners and venues to design and operate the
                technical layer of an event — LED visuals, sound
                reinforcement, lighting design, stage structures and
                production support, coordinated as a single system rather
                than separate rentals.
              </p>
            </Reveal>
            <Reveal delay={0.2}>
              <p className="mt-4 font-body text-base leading-relaxed text-muted">
                Whether it&apos;s an intimate private celebration or a
                full-scale concert production, our focus stays the same:
                reliable technical execution that lets the event itself take
                center stage.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="relative bg-ivory/95 py-20 lg:py-32">
        <div className="container-prod">
          <Reveal>
            <SectionLabel>What We Focus On</SectionLabel>
          </Reveal>
          <div className="mt-14 grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {focusAreas.map((area, i) => (
              <Reveal key={area.title} delay={i * 0.08}>
                <area.icon className="h-7 w-7 text-gold-dark" strokeWidth={1.25} />
                <h3 className="mt-5 font-display text-xl text-espresso">
                  {area.title}
                </h3>
                <p className="mt-2 font-body text-sm leading-relaxed text-muted">
                  {area.description}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="relative bg-champagne/95 py-20 lg:py-32">
        <div className="container-prod flex flex-col items-start gap-8 lg:flex-row lg:items-center lg:justify-between">
          <Reveal>
            <h2 className="max-w-xl font-display text-3xl font-bold leading-tight text-espresso sm:text-4xl">
              Let&apos;s talk about your event&apos;s technical production.
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <LinkButton href="/contact" variant="primary">
              Plan Your Event
            </LinkButton>
          </Reveal>
        </div>
      </section>
    </>
  );
}
