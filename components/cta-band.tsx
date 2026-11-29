import { BrandButton } from "@/components/brand-button";
import { site } from "@/lib/site";

export function CtaBand({
  title = "Tell the desk what you actually need.",
  text = "Grade, window, location, and whether the equipment has to move with the product. A person answers. This form, on this practice site, does not send the note anywhere.",
}: {
  title?: string;
  text?: string;
}) {
  return (
    <section className="bg-paper">
      <div className="mx-auto flex w-full max-w-[1180px] flex-col gap-8 px-5 py-20 md:flex-row md:items-end md:justify-between md:px-8 md:py-24">
        <div className="max-w-xl" data-reveal>
          <p className="eyebrow text-brass">Next step</p>
          <h2 className="mt-3 font-serif text-4xl leading-tight tracking-[-0.03em] md:text-5xl">{title}</h2>
          <p className="mt-4 text-base leading-relaxed text-fog">{text}</p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row" data-reveal data-delay="0.08">
          <BrandButton href="/contact#quote">Request a quote</BrandButton>
          <a
            href={site.phone.tradingHref}
            className="inline-flex h-12 items-center justify-center px-2 text-[0.72rem] tracking-[0.16em] uppercase underline decoration-brass underline-offset-8"
          >
            {site.phone.trading}
          </a>
        </div>
      </div>
    </section>
  );
}
