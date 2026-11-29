import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "The house — Blork",
  description: "Blork Trading Company LLC was incorporated in Wilmington on 12 March 2020 by Elena M. Voss and Marcus J. Chen.",
};

export default function AboutPage() {
  return (
    <main id="top">
      <section className="section" style={{ ["--h" as string]: 1 }}>
        <div className="wrap grid">
          <div className="span-6">
            <h1>The house in Wilmington</h1>
            <p className="t-lead">
              Elena M. Voss and Marcus J. Chen incorporated Blork on 12 March 2020, after a Sunday ULSD cargo on the Delaware River.
            </p>
          </div>
          <div className="span-5 start-8">
            <ul className="rows">
              <li>
                <span className="rows__name">Elena M. Voss<small>Co-founder, chief executive, Wilmington</small></span>
              </li>
              <li>
                <span className="rows__name">Marcus J. Chen<small>Co-founder, chief operating officer. The opening fleet was his.</small></span>
              </li>
              <li>
                <span className="rows__name">Priya Nair<small>Oil and products, Houston, from April 2021</small></span>
              </li>
              <li>
                <span className="rows__name">James Okonkwo<small>Natural gas, Houston, from February 2022</small></span>
              </li>
              <li>
                <span className="rows__name">Sofia Alvarez<small>Credit, Stamford, from September 2021</small></span>
              </li>
              <li>
                <span className="rows__name">David Lang<small>Health and safety, Houston, from June 2022</small></span>
              </li>
              <li>
                <span className="rows__name">Hannah Berg<small>Counsel and compliance, Wilmington, from January 2023</small></span>
              </li>
            </ul>
          </div>
        </div>
      </section>
      <section className="section" style={{ ["--h" as string]: 1 }} aria-labelledby="record-h">
        <div className="wrap">
          <h2 id="record-h">Record, 2020 to 2026</h2>
          <ul className="rows">
            <li><span className="rows__name">March 2020<small>First ULSD into a Delaware River terminal</small></span><span className="rows__value">2 people</span></li>
            <li><span className="rows__name">August 2020<small>Chen fleet contributed: 410 chassis, 62 tank trailers</small></span></li>
            <li><span className="rows__name">February 2024<small>Calder & Wren Capital takes a minority stake. Founders keep control.</small></span></li>
            <li><span className="rows__name">November 2025<small>14.8 million barrels, 92 Bcf of gas, 2,840 units at year end</small></span></li>
            <li><span className="rows__name">November 2026<small>186 people. About 2,910 units. Through October, 12.4 million barrels.</small></span></li>
          </ul>
        </div>
      </section>
    </main>
  );
}
