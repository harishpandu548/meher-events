import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowUpRight, ArrowLeft, Monitor, Volume2, Construction, Lightbulb, Tv, Sparkles, Check } from "lucide-react";
import { services, getServiceBySlug } from "@/lib/data/services";
import { MediaPlaceholder } from "@/components/ui/MediaPlaceholder";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { Reveal } from "@/components/ui/Reveal";
import { LinkButton } from "@/components/ui/Button";

const icons = [Monitor, Volume2, Construction, Lightbulb, Tv, Sparkles];

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) return {};
  return {
    title: service.title,
    description: service.description,
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) notFound();

  const index = services.findIndex((s) => s.slug === service.slug);
  const Icon = icons[index];
  const related = services.filter((s) => s.slug !== service.slug).slice(0, 3);

  return (
    <>
      <section className="relative overflow-hidden bg-obsidian pb-0 pt-36 lg:pt-44">
        <div className="container-prod relative z-10">
          <Link
            href="/services"
            className="inline-flex items-center gap-2 font-body text-xs uppercase tracking-[0.2em] text-ivory/50 hover:text-gold"
          >
            <ArrowLeft className="h-4 w-4" strokeWidth={1.5} />
            All Services
          </Link>
          <Reveal delay={0.1}>
            <SectionLabel className="mt-10">{service.shortTitle}</SectionLabel>
          </Reveal>
          <Reveal delay={0.15}>
            <h1 className="mt-6 max-w-3xl font-display text-5xl font-extrabold leading-[0.98] text-ivory sm:text-6xl">
              {service.title}
            </h1>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="mt-6 max-w-xl font-body text-lg text-ivory/60">
              {service.tagline}
            </p>
          </Reveal>
        </div>

        <Reveal delay={0.25} className="relative mt-14 h-[360px] w-full sm:h-[480px] lg:h-[560px]">
          <MediaPlaceholder
            tone={service.mediaTone}
            label={service.title}
            icon={Icon}
            className="h-full w-full"
          />
        </Reveal>
      </section>

      <section className="relative bg-obsidian py-20 lg:py-28">
        <div className="container-prod grid grid-cols-1 gap-16 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <Reveal>
              <h2 className="font-display text-3xl font-bold text-ivory sm:text-4xl">
                Overview
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="mt-6 font-body text-base leading-relaxed text-ivory/60">
                {service.description}
              </p>
            </Reveal>

            <Reveal delay={0.15}>
              <div className="mt-10 flex flex-col gap-4">
                {service.details.map((d) => (
                  <div key={d} className="flex items-start gap-4 border-t border-ivory/10 pt-4 first:border-t-0 first:pt-0">
                    <Check className="mt-0.5 h-5 w-5 shrink-0 text-gold" strokeWidth={1.5} />
                    <span className="font-body text-sm text-ivory/65">{d}</span>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-5">
            <Reveal delay={0.1} className="border border-ivory/10 bg-charcoal p-8">
              <h3 className="font-display text-2xl text-ivory">
                Plan this into your event
              </h3>
              <p className="mt-3 font-body text-sm leading-relaxed text-ivory/55">
                Tell us about your venue and event date, and we&apos;ll put
                together a technical plan that fits.
              </p>
              <LinkButton href="/contact" variant="primary" className="mt-6 w-full">
                Plan Your Event
              </LinkButton>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="relative border-t border-ivory/10 bg-charcoal py-20 lg:py-28">
        <div className="container-prod">
          <Reveal>
            <SectionLabel>Other Services</SectionLabel>
          </Reveal>
          <div className="mt-10 grid grid-cols-1 gap-8 sm:grid-cols-3">
            {related.map((r) => {
              const rIndex = services.findIndex((s) => s.slug === r.slug);
              const RIcon = icons[rIndex];
              return (
                <Link key={r.slug} href={`/services/${r.slug}`} className="group block">
                  <div className="relative h-48 w-full overflow-hidden">
                    <MediaPlaceholder
                      tone={r.mediaTone}
                      label={r.title}
                      icon={RIcon}
                      className="h-full w-full transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                  <div className="mt-3 flex items-center justify-between">
                    <h4 className="font-display text-lg text-ivory">{r.title}</h4>
                    <ArrowUpRight className="h-4 w-4 text-gold" strokeWidth={1.5} />
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
