import useReveal from "./useReveal";
import "./capital.css";

const desks = [
  ["Equity research", "Trace a change in earnings back to the income statement and compare reporting periods."],
  ["Corporate credit intelligence", "Examine debt maturities alongside cash flow and refinancing needs."],
  ["Investment banking", "Compare how deal terms could affect the combined business."],
  ["Financial modelling", "Test the sensitivity of a valuation to margins and growth assumptions."],
  ["Quantitative research", "Explore a hypothesis across companies and test whether it holds over time."],
];

export default function Capital() {
  useReveal();
  return (
    <main id="main" className="capital">
      <header className="container cap-intro">
        <a href="/#products" className="cap-label">← Products</a>
        <h1>Maestral Capital<span className="y">.</span></h1>
        <div className="cap-line">
          <strong>AI-Driven Capital Management System</strong>
          <span>Private prototype</span>
        </div>
        <p>Building the next generation of investment intelligence.</p>
        <figure>
          <img src="/projects/capital/terminal.webp" srcSet="/projects/capital/terminal-800.webp 800w, /projects/capital/terminal.webp 1600w"
            sizes="(max-width: 1240px) 94vw, 1160px" width={1600} height={1000} fetchPriority="high"
            alt="Maestral Capital workstation showing an income statement and annual revenue charts" />
          <figcaption>Research terminal prototype. Figures shown for illustration only.</figcaption>
        </figure>
      </header>
      <section className="cap-paper">
        <div className="container cap-split" data-reveal>
          <h2>The vision</h2>
          <div>
            <p className="cap-lead">A single change in a revenue forecast can send an analyst back through a filing, a spreadsheet and weeks of research notes.</p>
            <p>We’re building Maestral Capital to keep the evidence behind an investment decision in view. Our aim is to let an analyst follow a reported figure into a valuation and see how a different assumption could change the risk of a portfolio.</p>
          </div>
        </div>
      </section>
      <section className="container cap-research">
        <h2>Institutional financial intelligence</h2>
        <p>The prototype explores financial statements and historical trends. We plan to connect five research workspaces around the same underlying evidence.</p>
        <div className="cap-desk">
          <img src="/projects/capital/detail.webp" width={765} height={550} loading="lazy" alt="Detail of the prototype’s statement rows, reporting periods and revenue chart" />
          <dl>
            {desks.map(([name, detail]) => (
              <div key={name}><dt>{name}</dt><dd>{detail}</dd></div>
            ))}
          </dl>
        </div>
      </section>
      <section className="cap-analyst">
        <div className="container cap-split" data-reveal>
          <h2>Beyond traditional terminals</h2>
          <div>
            <p className="cap-lead">What would change your mind about a company?</p>
            <p>We want an AI investment analyst to search filings for evidence that challenges a thesis and cite the passages behind each finding. For small-cap companies with limited analyst coverage, a daily briefing could surface changes buried in disclosures.</p>
            <p>Our machine learning research will explore statistical patterns and test whether they persist in data outside the original study period.</p>
          </div>
        </div>
      </section>
      <section className="container cap-split" data-reveal>
        <h2>Intelligent portfolio management</h2>
        <div>
          <p className="cap-lead">Where does a portfolio depend on the same assumption twice?</p>
          <p>Our long-term goal is to help investors construct portfolios, compare allocations and identify shared risks across holdings. We plan to use paper trading to study how positions behave under different conditions.</p>
          <p>Continuous monitoring would flag changes in exposure. Performance attribution would help distinguish the effects of allocation decisions from the selection of individual securities.</p>
        </div>
      </section>
      <section className="cap-paper">
        <div className="container cap-split" data-reveal>
          <h2>Engineering the financial intelligence layer</h2>
          <div>
            <p className="cap-lead">Every calculation starts with a source.</p>
            <p>We structure financial data around its filing, reporting period and retrieval date. Deterministic code performs calculations so reviewers can reproduce a result and inspect its inputs.</p>
            <p>Our design gives quantitative methods and machine learning distinct roles in testing hypotheses. AI-assisted research helps explain the evidence and draw attention to gaps for human review.</p>
          </div>
        </div>
      </section>
      <section className="container cap-close">
        <h2>Currently in development<span className="y">.</span></h2>
        <p>Maestral Capital is a private research and development project at Maestral Technologies. The planned tools are experimental. We do not currently offer public investment advisory or asset management services through this project.</p>
        <a className="btn btn-yellow" href="/#products">Back to products →</a>
      </section>
    </main>
  );
}
