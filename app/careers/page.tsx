import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Careers — Blork",
  description: "Open seats at Blork: distillates, gas scheduling, credit, the New Castle yard, and HSE in Houston.",
};

export default function CareersPage() {
  return (
    <main id="top">
      <section className="section" style={{ ["--h" as string]: 2 }}>
        <div className="wrap grid">
          <div className="span-6">
            <h1>Seats on the desk</h1>
            <p className="t-lead">186 people. Pay is a base plus a bonus on risk-adjusted result, not on gross barrels.</p>
            <ul className="rows">
              <li><span className="rows__name">Distillates trader<small>Wilmington. Reports to Elena Voss.</small></span></li>
              <li><span className="rows__name">Gas scheduler<small>Houston. Reports to James Okonkwo.</small></span></li>
              <li><span className="rows__name">Credit analyst<small>Stamford. Reports to Sofia Alvarez.</small></span></li>
              <li><span className="rows__name">Fleet supervisor<small>New Castle. Reports to Marcus Chen.</small></span></li>
              <li><span className="rows__name">HSE advisor<small>Houston. Reports to David Lang.</small></span></li>
            </ul>
          </div>
          <form className="form span-5 start-8" action="mailto:careers@blorktrading.example" method="post" encType="text/plain" data-endpoint="" noValidate>
            <div className="field">
              <label htmlFor="c-name">Name</label>
              <input id="c-name" name="name" type="text" autoComplete="name" required aria-describedby="c-name-err" />
              <p className="field__error" id="c-name-err" hidden>Write your name.</p>
            </div>
            <div className="field">
              <label htmlFor="c-seat">Seat</label>
              <input id="c-seat" name="seat" type="text" required aria-describedby="c-seat-err" />
              <p className="field__error" id="c-seat-err" hidden>Write the seat you want.</p>
            </div>
            <div className="btn-row">
              <button className="btn btn--primary" type="submit">Send a note</button>
            </div>
            <p className="form__status" role="status" data-form-status />
          </form>
        </div>
      </section>
    </main>
  );
}
