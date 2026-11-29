export function PageHero({
  eyebrow,
  title,
  lede,
}: {
  eyebrow: string;
  title: string;
  lede: string;
}) {
  return (
    <header className="border-b border-rule bg-paper pt-36 pb-14 md:pt-40 md:pb-20">
      <div className="mx-auto w-full max-w-[1180px] px-5 md:px-8">
        <p className="eyebrow text-brass">{eyebrow}</p>
        <div className="mt-5 grid gap-8 lg:grid-cols-12 lg:items-end">
          <h1
            data-reveal
            className="font-serif text-[clamp(2.7rem,5.5vw,4.8rem)] leading-[0.96] tracking-[-0.035em] lg:col-span-7"
          >
            {title}
          </h1>
          <p data-reveal data-delay="0.08" className="max-w-md text-base leading-relaxed text-fog lg:col-span-5">
            {lede}
          </p>
        </div>
      </div>
    </header>
  );
}
