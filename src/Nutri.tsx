import { nutri } from "./nutriProduct";
import useReveal from "./useReveal";

const gallery = [
  ["ecosystem", "From a meal to a pattern", "Log a meal in your own words, check it against your personal targets and follow your nutrition trends over time.", "Food composer, daily dashboard and nutrition trends on three iPhones"],
  ["widgets", "A glance between meals", "Small, medium and large iOS widgets put calories remaining, macro progress and Add food within reach.", "Calories remaining, Daily Overview and Daily Dashboard widgets"],
  ["appearance", "One day, two appearances", "The design keeps the same numbers in the same places across light and dark appearances. Colour draws attention to progress while the food diary keeps individual entries visible.", "The same daily nutrition totals in light and dark mode"],
  ["health", "Energy in context", "With permission, Apple Health connects nutrition intake and energy expenditure. The energy balance view brings both sides of the day together.", "Energy balance and daily activity views in the iOS app"],
  ["website", "Introducing the product", "The homepage walks through a day of tracking. The mobile Founders campaign focuses on a single early access offer.", "Desktop homepage and mobile Founders campaign preview"],
];

export default function Nutri() {
  useReveal();
  return (
    <main className="capital" id="main">
      <header className="container cap-intro">
        <a className="cap-label" href="/#product-nutri">← Products</a>
        <h1>{nutri.name}<span style={{ color: nutri.accent }}>.</span></h1>
        <div className="cap-line"><strong>{nutri.tagline}</strong><span>{nutri.status} · iOS</span></div>
        <p>Maestral Technologies LLC develops and owns {nutri.name}, a native iOS nutrition tracker built around transparent food data and personal goals.</p>
        <figure><img src={nutri.images + "/hero.webp"} width="1280" height="720" alt="Daily nutrition dashboard in dark mode" /></figure>
      </header>
      {gallery.map(([image, title, copy, alt]) => (
        <section className="container nutri-section" key={image} data-reveal>
          <h2>{title}</h2>
          <p>{copy}</p>
          <img src={nutri.images + "/" + image + ".webp"} width="1280" height="720" loading="lazy" alt={alt} />
        </section>
      ))}
      <footer className="container nutri-section">
        {nutri.destination ? <a className="btn btn-glass" href={nutri.destination}>Visit {nutri.name} website ↗</a> : <p>{nutri.status} · Product website coming soon</p>}
      </footer>
    </main>
  );
}
