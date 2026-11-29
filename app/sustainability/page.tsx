import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Safety — Blork",
  description: "Stop-work authority, sanctions screening, and the 2025 safety record at Blork.",
};

export default function SafetyPage() {
  return (
    <main id="top">
      <section className="section" style={{ ["--h" as string]: 2 }}>
        <div className="wrap">
          <h1>Safety and the file</h1>
          <p className="t-lead">Blork sells hydrocarbons. Renewable diesel is sold only as itself, with the producer’s documents.</p>
          <ul className="rows">
            <li><span className="rows__name">Stop-work<small>Any employee or contractor can stop a job. The report goes to David Lang and Elena Voss.</small></span></li>
            <li><span className="rows__name">2025 injuries<small>Zero lost-time. One recordable: a hand laceration in the New Castle bay in March, back in four days.</small></span></li>
            <li><span className="rows__name">Scope 1, 2025<small>4,180 metric tons of CO₂e from yards, offices and owned tractors. Chartered barges are outside that figure.</small></span></li>
            <li><span className="rows__name">Sanctions<small>Screened against OFAC, United Kingdom and European Union lists. A true match is a decline.</small></span></li>
            <li><span className="rows__name">Systems<small>ISO 9001, ISO 14001 and ISO 45001 certificates dated January 2025 are part of this fiction.</small></span></li>
          </ul>
        </div>
      </section>
    </main>
  );
}
