"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { withBase } from "@/lib/with-base";

/**
 * The kit's motion.js owns the hero entrance when it runs. GSAP covers the
 * same one-time settle if that script does not mark the hero, and it never
 * runs under reduced motion or on scroll.
 */
export function GsapLayer() {
  useEffect(() => {
    for (const src of [withBase("/assets/system.js"), withBase("/assets/motion/motion.js"), withBase("/assets/layout/layout.js")]) {
      if (document.querySelector(`script[src="${src}"]`)) continue;
      const script = document.createElement("script");
      script.type = "module";
      script.src = src;
      document.body.appendChild(script);
    }
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;
    const hero = document.querySelector<HTMLElement>(".hero[data-enter]");
    const media = hero?.querySelector<HTMLElement>(".hero__bg img, .hero__bg");
    if (!hero || !media) return;
    const timer = window.setTimeout(() => {
      if (hero.classList.contains("is-entering") || hero.classList.contains("is-entered")) return;
      const ctx = gsap.context(() => {
        gsap.fromTo(media, { scale: 1.05 }, { scale: 1, duration: 1.1, ease: "power2.out" });
        const h1 = hero.querySelector("h1");
        if (h1) gsap.fromTo(h1, { y: 24 }, { y: 0, duration: 0.7, ease: "power3.out" });
      }, hero);
      hero.classList.add("is-entered");
      return () => ctx.revert();
    }, 1400);
    return () => window.clearTimeout(timer);
  }, []);
  return null;
}
