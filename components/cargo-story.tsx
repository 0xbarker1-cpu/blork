"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { cargoSteps } from "@/lib/content";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export function CargoStory() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const mm = gsap.matchMedia();

    mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
      const panels = gsap.utils.toArray<HTMLElement>(".cargo-panel", el);
      const setActive = (next: number) => {
        panels.forEach((panel, panelIndex) => {
          panel.classList.toggle("is-active", panelIndex === next);
        });
      };
      setActive(0);
      const triggers = panels.map((panel, panelIndex) =>
        ScrollTrigger.create({
          trigger: panel,
          start: "top 55%",
          end: "bottom 45%",
          onToggle: (self) => {
            if (self.isActive) setActive(panelIndex);
          },
        }),
      );
      return () => {
        triggers.forEach((trigger) => trigger.kill());
      };
    });

    return () => mm.revert();
  }, []);

  return (
    <section ref={root} className="cargo bg-harbor text-cream" aria-labelledby="cargo-title">
      <div className="mx-auto grid w-full max-w-[1180px] gap-12 px-5 py-20 md:px-8 md:py-28 lg:grid-cols-12">
        <div className="lg:sticky lg:top-32 lg:col-span-5 lg:self-start">
          <p className="eyebrow text-brass-bright">Four steps</p>
          <h2 id="cargo-title" className="mt-4 font-serif text-4xl leading-[1.05] tracking-[-0.03em] md:text-5xl">
            How a Blork cargo actually moves.
          </h2>
          <p className="mt-5 max-w-md text-sm leading-relaxed text-cream/75 md:text-base">
            Credit, nomination, movement, close. The index stays with the step in view. Nothing here is a black box with a better typeface.
          </p>
        </div>
        <div className="lg:col-span-7">
          {cargoSteps.map((step) => (
            <article key={step.index} className="cargo-panel border-t border-white/15 py-8 pl-5 first:border-t-0 lg:py-10">
              <p className="font-serif text-4xl text-brass-bright/90">{step.index}</p>
              <h3 className="mt-3 font-serif text-3xl tracking-tight">{step.title}</h3>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-cream/80">{step.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
