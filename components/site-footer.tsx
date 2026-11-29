import Link from "next/link";
import { Mark } from "@/components/mark";
import { nav, site } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="bg-ink text-cream">
      <div className="mx-auto grid w-full max-w-[1180px] gap-12 px-5 py-16 md:px-8 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <div className="flex items-center gap-3 text-brass-bright">
            <Mark className="size-8" />
            <span className="font-serif text-3xl text-cream">Blork</span>
          </div>
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-cream/75">
            {site.legal}. Physical supply of oil, natural gas, and refined products, and the chassis and tank equipment that move them.
          </p>
          <address className="mt-6 text-sm leading-relaxed text-cream/80 not-italic">
            1201 N Market Street, Suite 1840
            <br />
            Wilmington, Delaware 19801
            <br />
            United States
          </address>
          <p className="mt-4 text-sm">
            <a className="hover:text-brass-bright" href={site.phone.tradingHref}>
              {site.phone.trading}
            </a>
            <span className="mx-2 text-cream/30">/</span>
            <a className="hover:text-brass-bright" href={`mailto:${site.email.trading}`}>
              {site.email.trading}
            </a>
          </p>
        </div>
        <div className="lg:col-span-2">
          <h2 className="eyebrow text-brass-bright">Company</h2>
          <ul className="mt-4 space-y-2 text-sm">
            {nav.map((item) => (
              <li key={item.href}>
                <Link className="text-cream/80 hover:text-cream" href={item.href}>
                  {item.label}
                </Link>
              </li>
            ))}
            <li>
              <Link className="text-cream/80 hover:text-cream" href="/legal">
                Legal notice
              </Link>
            </li>
          </ul>
        </div>
        <div className="lg:col-span-3">
          <h2 className="eyebrow text-brass-bright">Desks</h2>
          <ul className="mt-4 space-y-3 text-sm text-cream/80">
            <li>
              Trading{" "}
              <a className="block text-cream hover:text-brass-bright" href={site.phone.tradingHref}>
                {site.phone.trading}
              </a>
            </li>
            <li>
              Equipment{" "}
              <a className="block text-cream hover:text-brass-bright" href={site.phone.equipmentHref}>
                {site.phone.equipment}
              </a>
            </li>
            <li>
              HSE duty, 24 hours{" "}
              <a className="block text-cream hover:text-brass-bright" href={site.phone.hseHref}>
                {site.phone.hse}
              </a>
            </li>
            <li>
              Careers{" "}
              <a className="block text-cream hover:text-brass-bright" href={`mailto:${site.email.careers}`}>
                {site.email.careers}
              </a>
            </li>
          </ul>
        </div>
        <div className="lg:col-span-3">
          <h2 className="eyebrow text-brass-bright">Hours</h2>
          <p className="mt-4 text-sm leading-relaxed text-cream/80">
            Products and crude: Sunday 17:00 through Friday 19:00 Eastern. Gas scheduling follows the pipeline cycle, covered 07:00 to 22:00 Eastern on gas days, with an on-call scheduler. Equipment dispatch: 06:00 to 20:00 Eastern, every day.
          </p>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto w-full max-w-[1180px] space-y-4 px-5 py-6 text-xs leading-relaxed text-cream/55 md:px-8">
          <p>
            Blork Trading Company LLC, as presented on this website, is a work of fiction created as a design exercise. The people, counterparties, volumes, certifications, memberships, and suite numbers are invented. Nothing on this site is an offer to buy or sell a commodity, a security, or equipment. The forms do not send messages or files.
          </p>
          <p className="flex flex-wrap gap-x-4 gap-y-2">
            <span>© 2026 {site.legal}</span>
            <a className="underline decoration-white/20 underline-offset-4 hover:text-cream" href="https://unsplash.com" rel="noreferrer">
              Photography from Unsplash
            </a>
            <Link className="underline decoration-white/20 underline-offset-4 hover:text-cream" href="/legal">
              Read the full notice
            </Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
