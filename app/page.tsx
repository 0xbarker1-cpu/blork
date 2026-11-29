import type { Metadata } from "next";
import { withBase } from "@/lib/with-base";

export const metadata: Metadata = {
  title: "Blork: physical supply of oil, gas and chassis",
  description:
    "Blork supplies crude oil, natural gas, refined products and chassis from Wilmington. In 2025 the desk supplied 14.8 million barrels.",
};

function Arrow() {
  return (
    <svg className="m-arrow" viewBox="0 0 12 12" aria-hidden="true">
      <path className="m-arrow__stem" d="M1 6h8" />
      <path className="m-arrow__head" d="M4.5 2.5 8 6l-3.5 3.5" />
    </svg>
  );
}

export default function HomePage() {
  return (
    <main id="top">
      <section className="hero hero--photo" data-enter data-calm="left" aria-labelledby="hero-h">
        <picture className="hero__bg" data-phone-fill>
          <source media="(max-width: 639px)" srcSet={`${withBase("/img/photo-f199587576-780x975.jpg")} 780w`} sizes="100vw" />
          <img
            src={withBase("/img/photo-f199587576.jpg")}
            srcSet={`${withBase("/img/photo-f199587576-500.jpg")} 500w, ${withBase("/img/photo-f199587576-960.jpg")} 960w, ${withBase("/img/photo-f199587576-1280.jpg")} 1280w, ${withBase("/img/photo-f199587576.jpg")} 1920w`}
            sizes="100vw"
            width={1920}
            height={1272}
            alt="A blue and red tanker alongside a terminal, with cranes beyond the bow"
            fetchPriority="high"
            decoding="async"
            data-source="stand-in"
            data-subject="tanker at a terminal"
            style={{ ["--ly-pos" as string]: "72% 42%", ["--ly-pos-phone" as string]: "70% 40%" }}
          />
        </picture>
        <div className="wrap">
          <div className="hero-text">
            <div className="hero__text">
              <h1 id="hero-h">Physical energy, on contract</h1>
              <p className="hero__lead">
                Blork supplies crude, natural gas, refined products and chassis from Wilmington. The 2025 supply was 14.8 million barrels.
              </p>
              <div className="btn-row">
                <a className="btn btn--primary" href="#quote">
                  Request a quote
                  <Arrow />
                </a>
                <a className="btn btn--secondary" href="#supply">
                  See the books
                </a>
              </div>
              <dl className="hero__facts">
                <div>
                  <dt>Barrels</dt>
                  <dd>14.8 million in 2025</dd>
                </div>
                <div>
                  <dt>Gas</dt>
                  <dd>92 Bcf scheduled</dd>
                </div>
                <div>
                  <dt>Equipment</dt>
                  <dd>2,910 units</dd>
                </div>
                <div>
                  <dt>Markets</dt>
                  <dd>14 countries</dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </section>

      <section className="section" id="supply" style={{ ["--h" as string]: 1 }} aria-labelledby="supply-h">
        <div className="wrap grid grid--middle">
          <div className="span-6">
            <div className="section-head">
              <h2 id="supply-h">Four books</h2>
              <p>Each book has a named trader. Price on request.</p>
            </div>
            <ul className="rows">
              <li id="crude">
                <span className="rows__name">
                  Crude oil<small>WTI Midland, LLS, Mars, HLS</small>
                </span>
                <span className="rows__value">150–600 kbbl</span>
              </li>
              <li id="gas">
                <span className="rows__name">
                  Natural gas<small>Transco, Texas Eastern, Tennessee</small>
                </span>
                <span className="rows__value">92 Bcf</span>
              </li>
              <li id="refined">
                <span className="rows__name">
                  Refined products<small>Diesel, gasoline, jet, lubes, bitumen</small>
                </span>
                <span className="rows__value">Seasonal</span>
              </li>
              <li id="chassis">
                <span className="rows__name">
                  Chassis<small>Container, tank chassis, tank trailers</small>
                </span>
                <span className="rows__value">2,910 units</span>
              </li>
            </ul>
          </div>
          <div className="span-6">
            <a className="frame frame--photo" href="#movement">
              <img
                src={withBase("/img/photo-f140892012.jpg")}
                srcSet={`${withBase("/img/photo-f140892012-960.jpg")} 960w, ${withBase("/img/photo-f140892012.jpg")} 1280w`}
                sizes="(max-width: 1023px) 100vw, 50vw"
                width={1280}
                height={848}
                alt="White storage tanks behind a fence, with a jetty running into the water"
                loading="lazy"
                decoding="async"
                data-source="stand-in"
                data-subject="storage tanks and jetty"
              />
            </a>
          </div>
        </div>
      </section>

      <section className="section" id="movement" style={{ ["--h" as string]: 2 }} data-moment="pinned-chapters" aria-labelledby="move-h">
        <div className="wrap mo-pc__grid">
          <div className="mo-pc__text">
            <h2 id="move-h">3 supply steps</h2>
            <ol className="mo-pc__steps">
              <li className="mo-pc__step">
                <h3>Step 1, the credit file</h3>
                <p>The counterparty is named and screened before a barrel or a chassis is promised.</p>
                <figure className="mo-pc__visual">
                  <img src={withBase("/img/photo-f26302740-960.jpg")} alt="Horizontal storage tanks on concrete stands beside a rail line" width={960} height={793} />
                </figure>
              </li>
              <li className="mo-pc__step">
                <h3>Step 2, the nomination</h3>
                <p>Grade, window, inspector and terminal sit on the sheet the buyer already has.</p>
                <figure className="mo-pc__visual">
                  <img src={withBase("/img/photo-f97461832-960.jpg")} alt="Rows of containers and trailers in an intermodal yard" width={960} height={640} />
                </figure>
              </li>
              <li className="mo-pc__step">
                <h3>Step 3, the invoice</h3>
                <p>The invoice matches the inspector. A slip is called in before the gate reports it.</p>
                <figure className="mo-pc__visual">
                  <img src={withBase("/img/photo-f4381831.jpg")} alt="Container well cars in a rail yard beside stacked boxes" width={1280} height={962} />
                </figure>
              </li>
            </ol>
          </div>
          <div className="mo-pc__visuals frame" />
        </div>
      </section>

      <section className="section statement" id="limit" style={{ ["--h" as string]: 1 }} data-moment="word-highlight" aria-label="The limit">
        <div className="wrap">
          <p className="mo-wh__text">
            Credit writes the limit before a barrel is named, the nomination carries the window, and the invoice matches the <strong>inspector</strong>.
          </p>
        </div>
      </section>

      <section className="section" id="quote" style={{ ["--h" as string]: 1 }} aria-labelledby="quote-h">
        <div className="wrap grid">
          <div className="span-6">
            <div className="section-head">
              <h2 id="quote-h">Supply quote</h2>
              <p>N Market Street, Wilmington. New names need a credit file before the first cargo.</p>
            </div>
            <p>
              <a className="link" href="https://www.openstreetmap.org/search?query=N+Market+Street+Wilmington">
                Get directions
              </a>
            </p>
            <form
            className="form"
            action="mailto:desk@blorktrading.example"
            method="post"
            encType="text/plain"
            data-endpoint=""
            data-sent="Your quote request is in. The desk replies on the next business morning."
            noValidate
          >
            <div className="field">
              <label htmlFor="f-name">Name</label>
              <input id="f-name" name="name" type="text" autoComplete="name" required aria-describedby="f-name-err" />
              <p className="field__error" id="f-name-err" hidden>
                Write the name the desk should use.
              </p>
            </div>
            <div className="field">
              <label htmlFor="f-company">Company</label>
              <input id="f-company" name="company" type="text" autoComplete="organization" required aria-describedby="f-company-err" />
              <p className="field__error" id="f-company-err" hidden>
                Write the company that would be the counterparty.
              </p>
            </div>
            <div className="field">
              <label htmlFor="f-note">Window</label>
              <input id="f-note" name="window" type="text" required aria-describedby="f-note-err" />
              <p className="field__error" id="f-note-err" hidden>
                Write the month, the book and the place.
              </p>
            </div>
            <div className="btn-row">
              <button className="btn btn--primary" type="submit">
                Request a quote
                <Arrow />
              </button>
            </div>
            <p className="form__status" role="status" data-form-status />
          </form>
          </div>
          <a className="frame frame--photo span-6" href="#movement">
            <img
              src={withBase("/img/photo-f183063470.jpg")}
              alt="A tanker on open water under a high cloud deck"
              width={1280}
              height={853}
              loading="lazy"
              data-source="stand-in"
              data-subject="tanker at sea"
            />
          </a>
        </div>
      </section>
    </main>
  );
}
