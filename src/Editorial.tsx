import { ArrowUpRight } from "lucide-react";
import { articles, services } from "./editorialContent";
import type { EditorialPage } from "./editorialContent";
import SiteNav from "./SiteNav";

const nav = [
  { label: "Services", href: "/#services" },
  { label: "Products", href: "/#products" },
  { label: "Work", href: "/#works" },
  { label: "Pricing", href: "/#pricing" },
  { label: "Insights", href: "/insights" },
  { label: "Contact", href: "/#contact" },
];

export default function Editorial({
  page,
  kind,
}: { page?: EditorialPage; kind: "project" | "service" | "article" | "insights" | "404" }) {
  const project = kind === "project";
  const parent = project ? "/#products" : kind === "service" ? "/#services" : "/insights";
  const label = { project: "Products", service: "Services", article: "Insights", insights: "Insights", "404": "Page unavailable" }[kind];
  const heading = page?.heading ?? (kind === "insights" ? "Website insights" : "Page not found");
  return (
    <div className="site">
      <a className="skip" href="#main">Skip to content</a>
      <SiteNav items={nav} active={parent} />
      <main id="main">
        <div className="editorial-hero">
          <div className="container">
            <nav className="breadcrumbs" aria-label="Breadcrumb">
              <a href="/">Home</a>
              <span aria-hidden="true">/</span>
              {page ? <a href={parent}>{label}</a> : <span aria-current="page">{label}</span>}
            </nav>
            {project && <p className="pill">AI-Driven Capital Management System · Work in Progress</p>}
            <h1>{heading}{!heading.endsWith("?") && <span className="y" aria-hidden="true">.</span>}</h1>
            {page && <p className="editorial-lead">{page.description}</p>}
            {kind === "insights" && <p className="editorial-lead">Practical guides to planning, launching, and looking after a website.</p>}
          </div>
        </div>
        {page && (
          <div className="container editorial-body">
            <div className="editorial-copy">
              {project && (
                <figure style={{ margin: 0 }}>
                  <img src="/projects/capital/terminal.webp" width={1600} height={1000} style={{ width: "100%", height: "auto" }}
                    alt="Black and amber research terminal with an income statement and charts" />
                  <figcaption>Private prototype with a demonstration header. Financial figures shown for illustration.</figcaption>
                </figure>
              )}
              {page.sections.map(({ heading: title, paragraphs, items, link }) => (
                <section key={title}>
                  <h2>{title}</h2>
                  {paragraphs?.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
                  {items && <ul className="checks">{items.map((item) => <li key={item}>{item}</li>)}</ul>}
                  {link && <p><a className="copy-link" href={link.href}>{link.label}</a></p>}
                </section>
              ))}
              {page.service && <p><a className="copy-link" href={page.service.href}>{page.service.label}</a></p>}
              <a className="btn btn-yellow editorial-cta" href={page.next.href}>
                {page.next.label} <ArrowUpRight size={18} aria-hidden="true" />
              </a>
            </div>
            {project ? (
              <aside className="editorial-aside">
                <h2>Featured project</h2>
                <p>Financial Technology / Artificial Intelligence</p>
                <p>Active research and development · Private prototype</p>
              </aside>
            ) : <aside className="editorial-aside" aria-labelledby="related-title">
              <h2 id="related-title">{kind === "service" ? "Explore services" : "More insights"}</h2>
              <ul>
                {(kind === "service" ? services : articles).filter(({ path }) => page.path !== path).map(({ path, heading: title }) => (
                  <li key={path}><a href={path}>{title}</a></li>
                ))}
              </ul>
            </aside>}
          </div>
        )}
        {kind === "insights" && (
          <div className="container insights-grid">
            {articles.map(({ path, heading: title, description }) => (
              <article className="offer-card insight-card" key={path}>
                <h2><a href={path}>{title}</a></h2>
                <p>{description}</p>
              </article>
            ))}
          </div>
        )}
        {kind === "404" && <div className="container"><a className="btn btn-yellow" href="/">Back to Maestral</a></div>}
      </main>
      <footer className="footer editorial-footer">
        <div className="container editorial-footer-inner">
          <a href="/" className="footer-brand">Maestral Technologies<span className="y">.</span></a>
          <a href="/#works">Selected work</a>
          <a href="/#pricing">Pricing</a>
          <a href="/#privacy-policy">Privacy Policy</a>
        </div>
      </footer>
    </div>
  );
}
