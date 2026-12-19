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
    <section className="relative bg-ivory/95 pb-20 pt-32 sm:pb-28 sm:pt-36 lg:pt-44">
      <div className="container-prod">
        <div className="animate-fade-up">
          <SectionLabel>Portfolio</SectionLabel>
        </div>
        <div className="animate-fade-up" style={{ animationDelay: "80ms" }}>
          <h1 className="mt-8 max-w-3xl font-display text-[2.6rem] font-extrabold min-[400px]:text-5xl leading-[0.98] text-espresso sm:text-6xl">
            Selected Work
          </h1>
        </div>
        <div className="animate-fade-up" style={{ animationDelay: "160ms" }}>
          <p className="mt-6 max-w-xl font-body text-base leading-relaxed text-muted">
            A look at the kind of productions we build. Items marked
            illustrative use placeholder imagery and will be replaced with
            real Meher Events photography and video as it becomes available.
          </p>
        </div>

        <div className="mt-10 sm:mt-16">
          <PortfolioGrid />
        </div>
      </div>
    </section>
  );
}
