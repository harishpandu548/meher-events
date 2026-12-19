import Image from "next/image";
import { ChevronDown } from "lucide-react";
import { LinkButton } from "@/components/ui/Button";
import { IllustrativeTag } from "@/components/ui/IllustrativeTag";

export function Hero() {
  return (
    <section className="relative flex min-h-[100svh] w-full items-center overflow-hidden bg-ivory pt-24 lg:pt-20 lg:portrait:min-h-[52rem]">
      <div
        aria-hidden
        className="absolute inset-0 bg-[radial-gradient(ellipse_70%_50%_at_15%_20%,rgba(212,175,55,0.08),transparent_70%)]"
      />

      <div className="container-prod relative z-10 grid grid-cols-1 items-center gap-12 py-10 lg:grid-cols-[1.08fr_0.92fr] lg:gap-10">
        <div className="min-w-0">
          <p className="mb-6 flex animate-fade-up items-center gap-3 font-body text-[10px] uppercase tracking-[0.1em] text-gold-dark/90 min-[420px]:text-xs min-[420px]:tracking-[0.12em] sm:tracking-[0.35em] lg:tracking-[0.2em] xl:tracking-[0.35em]">
            <span className="h-px w-5 shrink-0 bg-gold/60 sm:w-8" />
            Hyderabad &middot; Technical Event Production
          </p>

          <h1 className="font-display text-[9.6vw] font-extrabold leading-[0.98] text-espresso sm:text-[8vw] lg:text-[min(4.6vw,4.5rem)]">
            <span className="block animate-fade-up">WE ENGINEER</span>
            <span className="block animate-fade-up [animation-delay:80ms]">UNFORGETTABLE</span>
            <span className="block animate-fade-up [animation-delay:160ms]">
              <span className="block text-gold-sheen">EXPERIENCES.</span>
            </span>
          </h1>

          <p className="mt-8 max-w-xl animate-fade-up font-body text-base leading-relaxed text-muted [animation-delay:240ms] sm:text-lg">
            Professional LED screens, audio, lighting, trussing and special
            effects — designed to bring your event to life.
          </p>

          <div className="mt-10 grid animate-fade-up grid-cols-1 gap-4 [animation-delay:320ms] min-[540px]:flex min-[540px]:items-center min-[540px]:gap-5">
            <LinkButton href="/contact" variant="primary">
              Plan Your Event
            </LinkButton>
            <LinkButton href="/portfolio" variant="secondary">
              Explore Our Work
            </LinkButton>
          </div>
        </div>

        <div className="relative aspect-[3/2] w-full animate-fade-up [animation-delay:160ms]">
          <div className="absolute -inset-3 border border-gold/40" />
          <Image
            src="/media/gallery/concert-led.webp"
            alt="LED video wall stage backdrop"
            fill
            priority
            sizes="(min-width: 1024px) 46vw, 100vw"
            className="object-cover"
          />
          <IllustrativeTag />
        </div>
      </div>

      <div className="absolute bottom-6 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-2 lg:flex">
        <span className="font-body text-[10px] uppercase tracking-[0.3em] text-muted/80">
          Scroll
        </span>
        <ChevronDown className="h-5 w-5 animate-nudge text-gold-dark/80" strokeWidth={1.5} />
      </div>
    </section>
  );
}
