import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, Camera } from "lucide-react";
import { portfolioItems } from "@/lib/data/portfolio";
import { MediaPlaceholder } from "@/components/ui/MediaPlaceholder";
import { IllustrativeTag } from "@/components/ui/IllustrativeTag";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { Reveal } from "@/components/ui/Reveal";
import { LinkButton } from "@/components/ui/Button";

export function PortfolioPreview() {
  const featured = portfolioItems.filter((p) => p.featured).slice(0, 2);
  const rest = portfolioItems.filter((p) => !p.featured).slice(0, 3);

  return (
    <section className="relative bg-ivory/95 py-20 md:py-28 xl:py-40">
      <div className="container-prod">
        <div className="flex flex-col items-start justify-between gap-8 sm:flex-row sm:items-end">
          <div>
            <Reveal>
              <SectionLabel>Selected Work</SectionLabel>
            </Reveal>
            <Reveal delay={0.1}>
              <h2 className="mt-8 max-w-xl font-display text-4xl font-bold leading-[1.05] text-espresso sm:text-5xl">
                A glimpse into our productions.
              </h2>
            </Reveal>
          </div>
          <Reveal delay={0.15} className="shrink-0">
            <LinkButton href="/portfolio" variant="secondary">
              View Full Portfolio
            </LinkButton>
          </Reveal>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:mt-16 sm:grid-cols-2">
          {featured.map((item) => (
            <Reveal key={item.id}>
              <Link href="/portfolio" className="group block">
                <div className="relative aspect-[3/2] w-full overflow-hidden">
                  {item.image ? (
                    <>
                      <Image
                        src={item.image}
                        alt={item.title}
                        fill
                        sizes="(min-width: 640px) 48vw, 100vw"
                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                      <IllustrativeTag />
                    </>
                  ) : (
                    <MediaPlaceholder
                      tone={item.mediaTone}
                      label={item.title}
                      icon={Camera}
                      className="h-full w-full transition-transform duration-700 group-hover:scale-105"
                    />
                  )}
                </div>
                <div className="mt-4 flex items-start justify-between">
                  <div>
                    <span className="font-body text-xs uppercase tracking-[0.2em] text-gold-dark/90">
                      {item.category}
                      {item.illustrative ? " \u00b7 Illustrative" : ""}
                    </span>
                    <h3 className="mt-1 font-display text-xl text-espresso lg:text-2xl">
                      {item.title}
                    </h3>
                  </div>
                  <ArrowUpRight className="h-6 w-6 shrink-0 text-espresso/35 transition-colors group-hover:text-gold-dark" strokeWidth={1.5} />
                </div>
              </Link>
            </Reveal>
          ))}
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-3">
          {rest.map((item, i) => (
            <Reveal key={item.id} delay={i * 0.06}>
              <Link href="/portfolio" className="group block">
                <div className="relative aspect-[3/2] w-full overflow-hidden">
                  {item.image ? (
                    <>
                      <Image
                        src={item.image}
                        alt={item.title}
                        fill
                        sizes="(min-width: 640px) 31vw, 100vw"
                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                      <IllustrativeTag />
                    </>
                  ) : (
                    <MediaPlaceholder
                      tone={item.mediaTone}
                      label={item.title}
                      icon={Camera}
                      className="h-full w-full transition-transform duration-700 group-hover:scale-105"
                    />
                  )}
                </div>
                <h3 className="mt-3 font-display text-lg text-espresso/90">
                  {item.title}
                </h3>
                <span className="font-body text-xs uppercase tracking-[0.15em] text-muted">
                  {item.category}
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
