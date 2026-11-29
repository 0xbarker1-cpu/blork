import Link from "next/link";
import { withBase } from "@/lib/with-base";

function Arrow() {
  return (
    <svg className="m-arrow" viewBox="0 0 12 12" aria-hidden="true">
      <path className="m-arrow__stem" d="M1 6h8" />
      <path className="m-arrow__head" d="M4.5 2.5 8 6l-3.5 3.5" />
    </svg>
  );
}

export function SiteHeader({ current }: { current?: string }) {
  return (
    <header className="nav nav--centre" suppressHydrationWarning>
      <div className="wrap nav__bar">
        <a className="skip-link" href="#top">
          Skip to content
        </a>
        <a className="nav__logo" href={withBase("/#top")}>
          <span className="mark" data-mark="initial" aria-hidden="true" />
          Blork
        </a>
        <nav className="nav__links" aria-label="Main">
          <div className="nav__item">
            <a className="nav__link" href={withBase("/#supply")} aria-current={current === "supply" ? "page" : undefined}>
              Books{" "}
              <svg className="chev" viewBox="0 0 12 12" aria-hidden="true">
                <path d="M3 4.5l3 3 3-3" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
            <div className="nav__menu">
              <div className="wrap grid">
                <div className="menu-col span-3">
                  <p className="t-label">Books</p>
                  <a href={withBase("/#crude")}>Crude oil<span>Gulf Coast grades</span></a>
                  <a href={withBase("/#gas")}>Natural gas<span>Scheduled path</span></a>
                </div>
                <div className="menu-col span-3">
                  <p className="t-label">Products</p>
                  <a href={withBase("/#refined")}>Refined products<span>Diesel to bitumen</span></a>
                  <a href={withBase("/#chassis")}>Chassis<span>Inspected units</span></a>
                </div>
              </div>
            </div>
          </div>
          <div className="nav__item">
            <a className="nav__link" href={withBase("/#movement")}>Movement</a>
          </div>
          <div className="nav__item">
            <a className="nav__link" href={withBase("/#limit")}>The limit</a>
          </div>
          <div className="nav__item">
            <Link className="nav__link" href="/about" aria-current={current === "about" ? "page" : undefined}>
              The house
            </Link>
          </div>
        </nav>
        <div className="nav__actions">
          <a className="btn btn--primary" href={withBase("/#quote")}>
            Request a quote
            <Arrow />
          </a>
        </div>
        <button className="nav__toggle" type="button" aria-expanded="false" aria-label="Menu">
          <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
            <path d="M2 5h14M2 13h14" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          </svg>
        </button>
      </div>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="footer closing" id="contact" aria-labelledby="close-h">
      <div className="wrap">
        <div className="closing__cta close--type">
          <div className="section-head">
            <h2 id="close-h">The Wilmington desk</h2>
            <p className="t-lead">Name the grade, the window and the place. The desk answers on the next business morning.</p>
          </div>
          <a className="btn btn--primary btn--xl" href={withBase("/#quote")}>
            Request a quote
            <Arrow />
          </a>
        </div>
        <div className="closing__links">
          <div className="grid">
            <div className="span-6 stack-4">
              <a className="nav__logo" href={withBase("/#top")}>
                <span className="mark" data-mark="initial" aria-hidden="true" />
                Blork
              </a>
              <address className="footer__address">
                <a href="https://www.openstreetmap.org/search?query=N+Market+Street+Wilmington">N Market Street, Wilmington</a>
              </address>
              <p className="t-small">Products desk, Sunday 17:00 to Friday 19:00 Eastern.</p>
            </div>
            <div className="span-2 start-7 footer__col">
              <h3>Books</h3>
              <ul>
                <li><a href={withBase("/#crude")}>Crude oil</a></li>
                <li><a href={withBase("/#gas")}>Natural gas</a></li>
                <li><a href={withBase("/#refined")}>Refined products</a></li>
                <li><a href={withBase("/#chassis")}>Chassis</a></li>
              </ul>
            </div>
            <div className="span-2 footer__col">
              <h3>House</h3>
              <ul>
                <li><Link href="/about">The house</Link></li>
                <li><Link href="/products">Products</Link></li>
                <li><Link href="/careers">Careers</Link></li>
                <li><Link href="/legal">Legal notice</Link></li>
              </ul>
            </div>
            <div className="span-2 footer__col">
              <h3>Desks</h3>
              <ul>
                <li>Wilmington</li>
                <li>Houston</li>
                <li>Stamford</li>
                <li>Rotterdam</li>
                <li>Singapore</li>
              </ul>
            </div>
          </div>
          <div className="footer__legal">
            <span>© 2026 Blork Trading Company LLC</span>
            <details className="credits">
              <summary>Photographs via Wikimedia Commons</summary>
              <p>
                Tanker at a terminal by Rangan Datta Wiki (CC BY-SA 4.0); storage tanks by ITookSomePhotos (CC0); intermodal yard by Sam LaRussa (CC BY 2.0); gasoline tanks by Rennett Stowe (CC BY 2.0); rail yard by Joe Mabel (CC BY-SA 3.0); tanker at sea by ImagePerson (CC BY 4.0). Via Wikimedia Commons. Stand-ins, not Blork assets.
              </p>
            </details>
          </div>
        </div>
      </div>
    </footer>
  );
}
