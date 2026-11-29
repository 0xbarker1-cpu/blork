import { withBase } from "@/lib/with-base";

export default function NotFound() {
  return (
    <main id="top">
      <section className="section" style={{ ["--h" as string]: 1 }}>
        <div className="wrap">
          <h1>That page is not on the sheet</h1>
          <p className="t-lead">The address does not match a Blork page.</p>
          <p>
            <a className="btn btn--primary" href={withBase("/")}>
              See the desk
            </a>
          </p>
        </div>
      </section>
    </main>
  );
}
