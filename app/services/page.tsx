import type { Metadata } from "next";
import Image from "next/image";
import { Monitor, Volume2, Construction, Lightbulb, Tv, Sparkles } from "lucide-react";
import { services } from "@/lib/data/services";
import { MediaPlaceholder } from "@/components/ui/MediaPlaceholder";
import { IllustrativeTag } from "@/components/ui/IllustrativeTag";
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
      <section className="relative overflow-hidden bg-ivory/95 pb-16 pt-32 sm:pt-40 lg:pb-20 lg:pt-52">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_50%_at_20%_20%,rgba(212,175,55,0.1),transparent_70%)]" />
        <div className="noise-overlay" />
        <div className="container-prod relative z-10">
          <div className="animate-fade-up">
            <SectionLabel>Our Services</SectionLabel>
          </div>
          <div className="animate-fade-up" style={{ animationDelay: "80ms" }}>
            <h1 className="mt-8 max-w-3xl font-display text-[2.6rem] font-extrabold min-[400px]:text-5xl leading-[0.98] text-espresso sm:text-6xl">
              Six disciplines, engineered as one production.
            </h1>
          </div>
          <div className="animate-fade-up" style={{ animationDelay: "160ms" }}>
            <p className="mt-6 max-w-xl font-body text-base leading-relaxed text-muted">
              Every service below can stand alone or combine into a complete
              technical production for your event.
            </p>
          </div>
        </div>
      </section>

      <section className="relative bg-ivory/95">
        {services.map((service, i) => {
          const Icon = icons[i];
          const reversed = i % 2 === 1;
          return (
            <div
              key={service.slug}
              className={cn(
                "border-t border-line",
                i === services.length - 1 && "border-b",
                i % 2 === 1 && "bg-champagne/70"
              )}
            >
              <div className="container-prod grid grid-cols-1 gap-8 py-14 sm:gap-12 sm:py-16 lg:grid-cols-12 lg:gap-16 lg:py-24">
                <Reveal className={cn("lg:col-span-6", reversed && "lg:order-2")}>
                  <div
                    className={cn(
                      "relative w-full overflow-hidden",
                      !service.image && "h-72 lg:h-[420px]"
                    )}
                    style={service.imageAspect ? { aspectRatio: service.imageAspect } : undefined}
                  >
                    {service.image ? (
                      <>
                        <Image
                          src={service.image}
                          alt={service.title}
                          fill
                          sizes="(min-width: 1024px) 50vw, 100vw"
                          className="object-cover"
                        />
                        <IllustrativeTag />
                      </>
                    ) : (
                      <MediaPlaceholder
                        tone={service.mediaTone}
                        label={service.title}
                        icon={Icon}
                        className="h-full w-full"
                      />
                    )}
                  </div>
                </Reveal>
                <div
                  className={cn(
                    "flex flex-col justify-center lg:col-span-6",
                    reversed && "lg:order-1"
                  )}
                >
                  <span className="font-body text-xs uppercase tracking-[0.3em] text-gold-dark/90">
                    0{i + 1}
                  </span>
                  <h2 className="mt-4 font-display text-3xl font-bold text-espresso sm:text-4xl">
                    {service.title}
                  </h2>
                  <p className="mt-2 font-body text-sm uppercase tracking-wide text-muted/90">
                    {service.tagline}
                  </p>
                  <p className="mt-6 max-w-lg font-body text-base leading-relaxed text-muted">
                    {service.description}
                  </p>
                  <ul className="mt-6 flex flex-col gap-2">
                    {service.details.map((d) => (
                      <li key={d} className="flex items-start gap-3">
                        <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-gold" />
                        <span className="font-body text-sm text-muted">
                          {d}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          );
        })}
      </section>
    </>
  );
}
