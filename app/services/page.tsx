import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Monitor, Volume2, Construction, Lightbulb, Tv, Sparkles } from "lucide-react";
import { services } from "@/lib/data/services";
import { MediaPlaceholder } from "@/components/ui/MediaPlaceholder";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Services",
  description:
    "LED screens, professional audio, stage trussing, lighting, AV solutions and special effects for events in Hyderabad.",
};

const icons = [Monitor, Volume2, Construction, Lightbulb, Tv, Sparkles];

export default function ServicesPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-obsidian pb-16 pt-40 lg:pb-20 lg:pt-52">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_50%_at_20%_20%,rgba(212,175,55,0.12),transparent_70%)]" />
        <div className="noise-overlay" />
        <div className="container-prod relative z-10">
          <Reveal>
            <SectionLabel>Our Services</SectionLabel>
          </Reveal>
          <Reveal delay={0.1}>
            <h1 className="mt-8 max-w-3xl font-display text-5xl font-extrabold leading-[0.98] text-ivory sm:text-6xl">
              Six disciplines, engineered as one production.
            </h1>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="mt-6 max-w-xl font-body text-base leading-relaxed text-ivory/60">
              Every service below can stand alone or combine into a complete
              technical production for your event.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="relative bg-obsidian">
        {services.map((service, i) => {
          const Icon = icons[i];
          const reversed = i % 2 === 1;
          return (
            <div
              key={service.slug}
              className={cn(
                "border-t border-ivory/10",
                i === services.length - 1 && "border-b"
              )}
            >
              <div className="container-prod grid grid-cols-1 gap-12 py-16 lg:grid-cols-12 lg:gap-16 lg:py-24">
                <Reveal
                  className={cn(
                    "relative h-72 lg:col-span-6 lg:h-[420px]",
                    reversed && "lg:order-2"
                  )}
                >
                  <MediaPlaceholder
                    tone={service.mediaTone}
                    label={service.title}
                    icon={Icon}
                    className="h-full w-full"
                  />
                </Reveal>
                <div
                  className={cn(
                    "flex flex-col justify-center lg:col-span-6",
                    reversed && "lg:order-1"
                  )}
                >
                  <span className="font-body text-xs uppercase tracking-[0.3em] text-gold/70">
                    0{i + 1}
                  </span>
                  <h2 className="mt-4 font-display text-3xl font-bold text-ivory sm:text-4xl">
                    {service.title}
                  </h2>
                  <p className="mt-2 font-body text-sm uppercase tracking-wide text-ivory/45">
                    {service.tagline}
                  </p>
                  <p className="mt-6 max-w-lg font-body text-base leading-relaxed text-ivory/60">
                    {service.description}
                  </p>
                  <ul className="mt-6 flex flex-col gap-2">
                    {service.details.slice(0, 3).map((d) => (
                      <li key={d} className="flex items-start gap-3">
                        <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-gold" />
                        <span className="font-body text-sm text-ivory/55">
                          {d}
                        </span>
                      </li>
                    ))}
                  </ul>
                  <Link
                    href={`/services/${service.slug}`}
                    className="mt-8 inline-flex w-fit items-center gap-2 font-body text-xs uppercase tracking-[0.2em] text-gold transition-colors hover:text-champagne"
                  >
                    Learn More <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} />
                  </Link>
                </div>
              </div>
            </div>
          );
        })}
      </section>
    </>
  );
}
