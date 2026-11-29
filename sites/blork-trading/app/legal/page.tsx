import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Legal notice — Blork",
  description: "Blork Trading Company LLC on this website is a fictional practice company.",
};

export default function LegalPage() {
  return (
    <main id="top">
      <section className="section" style={{ ["--h" as string]: 1 }}>
        <div className="wrap">
          <h1>A fictional company</h1>
          <p>
            Blork Trading Company LLC, its people, counterparties, volumes and certificates are invented for a design exercise. Nothing here is an offer to buy or sell a commodity or equipment. The quote form opens your mail program and does not store a message on this site.
          </p>
          <p>Photographs are licensed stand-ins of tankers, tanks and yards. They are not Blork assets.</p>
        </div>
      </section>
    </main>
  );
}
