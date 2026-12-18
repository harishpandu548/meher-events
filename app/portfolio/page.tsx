import type { Metadata } from "next";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { Reveal } from "@/components/ui/Reveal";
import { PortfolioGrid } from "@/components/portfolio/PortfolioGrid";

export const metadata: Metadata = {
  title: "Portfolio",
  description:
    "Selected work from Meher Events — LED screens, audio, lighting, trussing and AV production for events in Hyderabad.",
};

export default function PortfolioPage() {
  return (
    <section className="relative bg-obsidian pb-28 pt-36 lg:pt-44">
      <div className="container-prod">
        <Reveal>
          <SectionLabel>Portfolio</SectionLabel>
        </Reveal>
        <Reveal delay={0.1}>
          <h1 className="mt-8 max-w-3xl font-display text-5xl font-extrabold leading-[0.98] text-ivory sm:text-6xl">
            Selected Work
          </h1>
        </Reveal>
        <Reveal delay={0.2}>
          <p className="mt-6 max-w-xl font-body text-base leading-relaxed text-ivory/60">
            A look at the kind of productions we build. Items marked
            illustrative use placeholder imagery and will be replaced with
            real Meher Events photography and video as it becomes available.
          </p>
        </Reveal>

        <div className="mt-16">
          <PortfolioGrid />
        </div>
      </div>
    </section>
  );
}
