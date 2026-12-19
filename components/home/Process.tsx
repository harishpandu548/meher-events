"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { MessageCircle, ClipboardList, Hammer, Sparkle } from "lucide-react";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { Reveal } from "@/components/ui/Reveal";

const steps = [
  {
    icon: MessageCircle,
    title: "Discuss Your Event",
    description:
      "Share your event type, date, venue and vision so we understand exactly what you need.",
  },
  {
    icon: ClipboardList,
    title: "Plan the Technical Production",
    description:
      "We design the right combination of LED, audio, lighting, trussing and effects for your space.",
  },
  {
    icon: Hammer,
    title: "Prepare and Set Up",
    description:
      "Our crew builds and tests every system on-site, well ahead of your event.",
  },
  {
    icon: Sparkle,
    title: "Bring the Event to Life",
    description:
      "Lights up, sound on — our team operates the production live, start to finish.",
  },
];

export function Process() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mq.matches || !sectionRef.current || !lineRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        lineRef.current,
        { scaleX: 0 },
        {
          scaleX: 1,
          ease: "none",
          transformOrigin: "left center",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 70%",
            end: "bottom 60%",
            scrub: 0.6,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="relative bg-ivory/95 py-20 md:py-28 xl:py-40">
      <div className="container-prod">
        <Reveal>
          <SectionLabel>Our Process</SectionLabel>
        </Reveal>
        <Reveal delay={0.1}>
          <h2 className="mt-8 max-w-xl font-display text-4xl font-bold leading-[1.05] text-espresso sm:text-5xl">
            From first conversation to showtime.
          </h2>
        </Reveal>

        <div className="relative mt-12 lg:mt-20">
          <div className="absolute left-0 right-0 top-6 hidden h-px bg-line lg:block" />
          <div
            ref={lineRef}
            className="absolute left-0 top-6 hidden h-px w-full bg-gold lg:block"
            style={{ transform: "scaleX(0)" }}
          />

          <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 sm:gap-12 lg:grid-cols-4 lg:gap-8">
            {steps.map((step, i) => (
              <Reveal key={step.title} delay={i * 0.1}>
                <div className="flex flex-col items-start">
                  <div className="relative z-10 flex h-12 w-12 items-center justify-center rounded-full border border-gold/50 bg-ivory">
                    <step.icon className="h-5 w-5 text-gold-dark" strokeWidth={1.5} />
                  </div>
                  <span className="mt-6 font-body text-xs uppercase tracking-[0.2em] text-muted/80">
                    Step {i + 1}
                  </span>
                  <h3 className="mt-2 font-display text-2xl text-espresso">
                    {step.title}
                  </h3>
                  <p className="mt-3 font-body text-sm leading-relaxed text-muted">
                    {step.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
