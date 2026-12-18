import Link from "next/link";
import { ArrowUpRight, Camera } from "lucide-react";
import { portfolioItems } from "@/lib/data/portfolio";
import { MediaPlaceholder } from "@/components/ui/MediaPlaceholder";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { Reveal } from "@/components/ui/Reveal";
import { LinkButton } from "@/components/ui/Button";

export function PortfolioPreview() {
  const featured = portfolioItems.filter((p) => p.featured).slice(0, 2);
  const rest = portfolioItems.filter((p) => !p.featured).slice(0, 3);

  return (
    <section className="relative bg-obsidian py-28 lg:py-40">
      <div className="container-prod">
        <div className="flex flex-col items-start justify-between gap-8 sm:flex-row sm:items-end">
          <div>
            <Reveal>
              <SectionLabel>Selected Work</SectionLabel>
            </Reveal>
            <Reveal delay={0.1}>
              <h2 className="mt-8 max-w-xl font-display text-4xl font-bold leading-[1.05] text-ivory sm:text-5xl">
                A glimpse into our productions.
              </h2>
            </Reveal>
          </div>
          <Reveal delay={0.15}>
            <LinkButton href="/portfolio" variant="secondary">
              View Full Portfolio
            </LinkButton>
          </Reveal>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {featured.map((item) => (
            <Reveal key={item.id}>
              <Link href="/portfolio" className="group block">
                <div className="relative h-80 w-full overflow-hidden lg:h-96">
                  <MediaPlaceholder
                    tone={item.mediaTone}
                    label={item.title}
                    icon={Camera}
                    className="h-full w-full transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="mt-4 flex items-start justify-between">
                  <div>
                    <span className="font-body text-xs uppercase tracking-[0.2em] text-gold/80">
                      {item.category}
                      {item.illustrative ? " \u00b7 Illustrative" : ""}
                    </span>
                    <h3 className="mt-1 font-display text-2xl text-ivory">
                      {item.title}
                    </h3>
                  </div>
                  <ArrowUpRight className="h-6 w-6 shrink-0 text-ivory/40 transition-colors group-hover:text-gold" strokeWidth={1.5} />
                </div>
              </Link>
            </Reveal>
          ))}
        </div>

        <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-3">
          {rest.map((item, i) => (
            <Reveal key={item.id} delay={i * 0.06}>
              <Link href="/portfolio" className="group block">
                <div className="relative h-56 w-full overflow-hidden">
                  <MediaPlaceholder
                    tone={item.mediaTone}
                    label={item.title}
                    icon={Camera}
                    className="h-full w-full transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <h3 className="mt-3 font-display text-lg text-ivory/90">
                  {item.title}
                </h3>
                <span className="font-body text-xs uppercase tracking-[0.15em] text-ivory/45">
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
