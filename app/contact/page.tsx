import type { Metadata } from "next";
import { withBase } from "@/lib/with-base";

export const metadata: Metadata = {
  title: "Contact — Blork",
  description: "Request a quote from the Blork desk in Wilmington.",
};

export default function ContactPage() {
  return (
    <main id="top">
      <section className="section" style={{ ["--h" as string]: 1 }}>
        <div className="wrap">
          <h1>The desk in Wilmington</h1>
          <p className="t-lead">N Market Street, Wilmington. Products run Sunday 17:00 to Friday 19:00 Eastern. Gas scheduling runs 07:00 to 22:00 Eastern on gas days.</p>
          <p>
            <a className="btn btn--primary" href={withBase("/#quote")}>
              Request a quote
            </a>
          </p>
          <p>
            <a className="link" href="https://www.openstreetmap.org/search?query=N+Market+Street+Wilmington">Get directions</a>
          </p>
        </div>
      </section>
    </main>
  );
}
