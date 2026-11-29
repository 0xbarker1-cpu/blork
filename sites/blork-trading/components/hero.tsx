"use client";

import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { BrandButton } from "@/components/brand-button";
import { Photo } from "@/components/photo";
import { photos } from "@/lib/images";
import { proofLine } from "@/lib/content";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export function Hero() {
  const root = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const el = root.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".hero-line",
        { yPercent: 110 },
        {
          yPercent: 0,
          duration: 1.15,
          stagger: 0.08,
          ease: "power4.out",
        },
      );
      gsap.from(".hero-fade", {
        autoAlpha: 0,
        y: 16,
        duration: 0.8,
        delay: 0.55,
        stagger: 0.08,
        ease: "power2.out",
      });
      const photo = el.querySelector(".hero-photo");
      if (photo) {
        gsap.to(photo, {
          yPercent: 8,
          ease: "none",
          scrollTrigger: {
            trigger: el,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });
      }
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={root} className="relative min-h-[100svh] overflow-hidden bg-ink text-cream">
      <div className="absolute inset-0">
        <div className="hero-photo absolute inset-x-0 -top-[8%] h-[116%]">
          <Photo
            id={photos.hero.id}
            alt={photos.hero.alt}
            priority
            sizes="100vw"
            className="scale-105"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-ink from-15% via-ink/88 via-52% to-ink/45" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-transparent to-ink/50" />
      </div>
      <div className="relative z-10 mx-auto flex min-h-[100svh] w-full max-w-[1180px] flex-col justify-end px-5 pt-36 pb-12 md:px-8 md:pb-16">
        <p className="hero-fade eyebrow text-brass-bright">
          Physical merchant · Est. 2020 · Wilmington
        </p>
        <h1 className="mt-5 max-w-[12ch] font-serif text-[clamp(3.1rem,6.4vw,6.15rem)] leading-[0.92] tracking-[-0.035em]">
          <span className="block overflow-hidden">
            <span className="hero-line block">Physical</span>
          </span>
          <span className="block overflow-hidden">
            <span className="hero-line block">energy,</span>
          </span>
          <span className="block overflow-hidden">
            <span className="hero-line block">delivered</span>
          </span>
          <span className="block overflow-hidden">
            <span className="hero-line block">accountable.</span>
          </span>
        </h1>
        <p className="hero-fade mt-6 max-w-xl text-base leading-relaxed text-cream/85 md:text-lg">
          Blork supplies crude oil, natural gas, and refined products, and the chassis and tank equipment that carry them. You get a named trader, a scheduler in your time zone, and a contract you can finish reading.
        </p>
        <div className="hero-fade mt-8 flex flex-col gap-3 sm:flex-row">
          <BrandButton href="/contact#quote" tone="light">
            Request a quote
          </BrandButton>
          <BrandButton href="/contact#desk" tone="ghost" className="border-cream/40! text-cream!">
            Contact the trading desk
          </BrandButton>
        </div>
        <dl className="hero-fade mt-12 grid grid-cols-2 gap-x-6 gap-y-4 border-t border-white/15 pt-6 sm:grid-cols-4">
          {proofLine.map((item) => (
            <div key={item.v}>
              <dt className="font-serif text-2xl tracking-tight tabular">{item.k}</dt>
              <dd className="mt-1 text-[0.68rem] tracking-[0.14em] text-cream/70 uppercase">{item.v}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
