import Image from "next/image";
import { Reveal } from "@/components/ui/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { IllustrativeTag } from "@/components/ui/IllustrativeTag";

export function ServicesIntro() {
  return (
    <section className="relative bg-ivory/95 py-20 md:py-28 xl:py-40">
      <div className="container-prod grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-7">
          <Reveal>
            <SectionLabel>What We Do</SectionLabel>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className="mt-8 font-display text-4xl font-bold leading-[1.05] text-espresso sm:text-5xl lg:text-6xl">
              Extraordinary events begin{" "}
              <span className="text-gold-sheen">behind the scenes.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="mt-8 max-w-xl font-body text-base leading-relaxed text-muted sm:text-lg">
              Meher Events combines professional sound, intelligent lighting,
              stage infrastructure and visual technology into a single
              coordinated production. Every LED wall, speaker array and truss
              structure is planned and operated to work as one system —
              turning a venue into an immersive live experience from the
              moment the lights come up.
            </p>
          </Reveal>
          <Reveal delay={0.3}>
            <div className="mt-10 grid grid-cols-2 gap-6 sm:grid-cols-3">
              {["LED & Visuals", "Audio Systems", "Lighting Design", "Stage & Trussing", "AV Integration", "Special Effects"].map(
                (item) => (
                  <div key={item} className="flex items-center gap-3">
                    <span className="h-1 w-1 shrink-0 rounded-full bg-gold" />
                    <span className="font-body text-xs uppercase tracking-[0.15em] text-espresso/65">
                      {item}
                    </span>
                  </div>
                )
              )}
            </div>
          </Reveal>
        </div>

        <div className="relative lg:col-span-5">
          <Reveal delay={0.15} className="relative aspect-[3/2] overflow-hidden lg:aspect-auto lg:h-full lg:min-h-[480px]">
            <Image
              src="/media/gallery/crew-preparing.webp"
              alt="Technical production team preparing equipment"
              fill
              sizes="(min-width: 1024px) 42vw, 100vw"
              className="object-cover"
            />
            <IllustrativeTag />
            <div className="absolute -bottom-6 -left-6 hidden h-32 w-32 border border-gold/40 lg:block" />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
