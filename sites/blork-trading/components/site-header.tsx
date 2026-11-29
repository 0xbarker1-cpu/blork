"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useState } from "react";
import { BrandButton } from "@/components/brand-button";
import { DeskClock } from "@/components/desk-clock";
import { Mark } from "@/components/mark";
import { nav, site } from "@/lib/site";

export function SiteHeader() {
  const pathname = usePathname();
  const onHome = pathname === "/";
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const menuId = useId();
  const solid = scrolled || !onHome || open;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-40">
      <div
        className={
          solid
            ? "border-b border-white/10 bg-ink text-cream/80"
            : "bg-ink/30 text-cream/80 backdrop-blur-[2px]"
        }
      >
        <div className="mx-auto flex h-9 w-full max-w-[1180px] items-center justify-between gap-4 px-5 text-[0.68rem] tracking-[0.14em] uppercase md:px-8">
          <p className="truncate">Wilmington · Houston · Stamford · Rotterdam · Singapore</p>
          <p className="hidden shrink-0 sm:block">
            <DeskClock />
            <span className="mx-2 text-cream/40">/</span>
            <a className="hover:text-brass-bright" href={site.phone.tradingHref}>
              Desk {site.phone.trading}
            </a>
          </p>
          <a className="shrink-0 hover:text-brass-bright sm:hidden" href={site.phone.tradingHref}>
            {site.phone.trading}
          </a>
        </div>
      </div>
      <div
        className={
          solid
            ? "border-b border-rule bg-paper/95 text-ink backdrop-blur-md"
            : "text-cream"
        }
      >
        <div className="mx-auto flex h-16 w-full max-w-[1180px] items-center justify-between gap-4 px-5 md:px-8">
          <Link href="/" className="flex items-center gap-3" aria-label="Blork Trading Company, home">
            <Mark className="size-8" />
            <span className="leading-none">
              <span className="block font-serif text-[1.65rem] tracking-[-0.03em]">Blork</span>
              <span
                className={
                  solid
                    ? "mt-0.5 block text-[0.58rem] tracking-[0.18em] text-mist uppercase"
                    : "mt-0.5 block text-[0.58rem] tracking-[0.18em] text-cream/70 uppercase"
                }
              >
                Trading Company
              </span>
            </span>
          </Link>
          <nav className="hidden items-center gap-7 lg:flex" aria-label="Primary">
            {nav.map((item) => {
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={
                    active
                      ? "text-[0.78rem] tracking-[0.14em] text-brass uppercase"
                      : "text-[0.78rem] tracking-[0.14em] uppercase hover:text-brass"
                  }
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
          <div className="flex items-center gap-3">
            <BrandButton
              href="/contact#quote"
              tone={solid ? "dark" : "light"}
              className="hidden sm:inline-flex"
            >
              Request a quote
            </BrandButton>
            <button
              type="button"
              className="inline-flex h-11 items-center px-1 text-[0.72rem] tracking-[0.16em] uppercase lg:hidden"
              aria-expanded={open}
              aria-controls={menuId}
              onClick={() => setOpen((value) => !value)}
            >
              {open ? "Close" : "Menu"}
            </button>
          </div>
        </div>
      </div>
      {open ? (
        <div
          id={menuId}
          role="dialog"
          aria-modal="true"
          aria-label="Site menu"
          className="fixed inset-0 top-0 z-50 flex flex-col bg-paper text-ink lg:hidden"
        >
          <div className="flex h-[6.25rem] items-end justify-between border-b border-rule px-5 pb-4">
            <span className="font-serif text-2xl">Blork</span>
            <button
              type="button"
              className="text-[0.72rem] tracking-[0.16em] uppercase"
              onClick={() => setOpen(false)}
            >
              Close
            </button>
          </div>
          <nav className="flex flex-1 flex-col justify-center gap-2 px-5" aria-label="Mobile">
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="border-b border-rule py-3 font-serif text-4xl tracking-[-0.03em]"
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="space-y-4 px-5 pb-8">
            <BrandButton href="/contact#quote" className="w-full">
              Request a quote
            </BrandButton>
            <p className="text-sm text-fog">
              Trading desk{" "}
              <a className="underline decoration-brass underline-offset-4" href={site.phone.tradingHref}>
                {site.phone.trading}
              </a>
            </p>
          </div>
        </div>
      ) : null}
    </header>
  );
}
