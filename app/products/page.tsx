import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Products — Blork",
  description: "Crude oil, natural gas, refined products and chassis from Blork Trading Company.",
};

export default function ProductsPage() {
  return (
    <main id="top">
      <section className="section" style={{ ["--h" as string]: 2 }}>
        <div className="wrap">
          <h1>What the desk supplies</h1>
          <p className="t-lead">Four books. A parcel is not offered without a receiver or a storage slot.</p>
          <ul className="rows">
            <li><span className="rows__name">Crude oil<small>WTI Midland, LLS, Mars and HLS. Typical parcel 150,000 to 600,000 barrels, FOB a Gulf Coast terminal.</small></span></li>
            <li><span className="rows__name">Natural gas<small>Physical gas on Transco, Texas Eastern and Tennessee. 92 Bcf scheduled in 2025. No sale without a path.</small></span></li>
            <li><span className="rows__name">Diesel and gasoline<small>ULSD, heating oil, conventional, CBOB and RBOB, by cargo, barge or rack.</small></span></li>
            <li><span className="rows__name">Jet fuel<small>Jet A for fixed-base operators. The Harborline agreement covers three fields from June 2021.</small></span></li>
            <li><span className="rows__name">Lubricants and bitumen<small>Base oils via Harbormark Blending in Paulsboro. Bitumen, March to November. 420,000 short tons in 2025.</small></span></li>
            <li><span className="rows__name">Chassis and trailers<small>20, 40 and 45 foot chassis, tank chassis and tank trailers. An open defect does not leave New Castle.</small></span></li>
          </ul>
          <p>Blork does not relabel conventional diesel as renewable, and does not trip-lease a unit it has not inspected.</p>
        </div>
      </section>
    </main>
  );
}
