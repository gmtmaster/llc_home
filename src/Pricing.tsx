import { ArrowUpRight } from "lucide-react";
import { contactHref, extraCosts, offers } from "./offers";

export default function Pricing() {
  return (
    <section className="section section-tint" id="pricing" aria-labelledby="pricing-title">
      <div className="container">
        <div className="section-head">
          <div>
            <p className="kicker">Pricing</p>
            <h2 id="pricing-title">Choose a starting point<span className="y">.</span></h2>
          </div>
          <p className="section-text">We’ll confirm the scope and price with you before work begins.</p>
        </div>
        <div className="offer-grid">
          {offers.map((offer) => (
            <article className="offer-card" key={offer.id} id={`offer-${offer.id}`}>
              <h3>{offer.name}</h3>
              <p className="offer-price">{offer.price}</p>
              <ul className="checks">
                {offer.includes.map((item) => <li key={item}>{item}</li>)}
              </ul>
              <a className="btn btn-glass btn-sm" href={contactHref(offer.id)}>
                Ask about this package <span className="sr-only">for {offer.name}</span>
                <ArrowUpRight size={16} aria-hidden="true" />
              </a>
            </article>
          ))}
        </div>
        <p className="pricing-note">{extraCosts}</p>
      </div>
    </section>
  );
}
