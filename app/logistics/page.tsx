import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Logistics — Blork",
  description: "How Blork nominates oil, gas and equipment through third-party terminals, pipelines and yards.",
};

export default function LogisticsPage() {
  return (
    <main id="top">
      <section className="section" style={{ ["--h" as string]: 1 }}>
        <div className="wrap">
          <h1>Third-party steel, our nomination</h1>
          <p className="t-lead">Blork does not own a refinery, a pipeline or a terminal. The nomination, the file and the yard standard are ours.</p>
          <ul className="rows">
            <li><span className="rows__name">Water<small>Barge and vessel on the Gulf and the Delaware River. Independent inspection at load and discharge.</small></span></li>
            <li><span className="rows__name">Pipeline<small>Products where Blork is shipper. Gas on Transco, Texas Eastern and Tennessee.</small></span></li>
            <li><span className="rows__name">Rack and rail<small>Truck racks at third-party terminals. Bitumen and base oils by rail.</small></span></li>
            <li><span className="rows__name">Yards<small>New Castle, the Newark corridor, Houston, Savannah and Joliet.</small></span></li>
          </ul>
        </div>
      </section>
    </main>
  );
}
