import { ticker } from "@/lib/content";

export function Ticker() {
  const items = [...ticker, ...ticker];
  return (
    <div className="overflow-hidden border-b border-rule bg-cream" aria-hidden="true">
      <div className="ticker-track flex w-max gap-0 py-3">
        {items.map((item, index) => (
          <span key={`${item}-${index}`} className="flex items-center">
            <span className="px-4 text-[0.72rem] tracking-[0.18em] text-fog uppercase">{item}</span>
            <span className="text-brass">·</span>
          </span>
        ))}
      </div>
    </div>
  );
}
