"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { stats } from "@/lib/content";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

function format(value: number, decimals: number) {
  return value.toLocaleString("en-US", {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });
}

function Counter({ value, decimals }: { value: number; decimals: number }) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      el.textContent = format(value, decimals);
      return;
    }
    const state = { n: 0 };
    el.textContent = format(0, decimals);
    const ctx = gsap.context(() => {
      gsap.to(state, {
        n: value,
        duration: 1.6,
        ease: "power2.out",
        scrollTrigger: {
          trigger: el,
          start: "top 85%",
          once: true,
        },
        onUpdate: () => {
          el.textContent = format(state.n, decimals);
        },
      });
    });
    return () => ctx.revert();
  }, [value, decimals]);

  return (
    <span ref={ref} className="tabular">
      {format(value, decimals)}
    </span>
  );
}

export function StatBand() {
  return (
    <section className="bg-ink text-cream" aria-label="Operating figures">
      <div className="mx-auto grid w-full max-w-[1180px] gap-px bg-white/10 px-0 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <article key={stat.label} className="bg-ink px-5 py-10 md:px-8">
            <p className="font-serif text-5xl tracking-[-0.04em] md:text-6xl">
              <Counter value={stat.value} decimals={stat.decimals} />
            </p>
            <p className="mt-2 text-sm tracking-[0.14em] text-brass-bright uppercase">{stat.unit}</p>
            <p className="mt-4 max-w-[16rem] text-sm leading-relaxed text-cream/70">{stat.label}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
