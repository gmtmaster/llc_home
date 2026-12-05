import { ArrowUpRight, Gauge, LayoutTemplate, PanelsTopLeft } from "lucide-react";

const services = [
  {
    icon: LayoutTemplate,
    title: "Conversion-focused landing pages",
    description:
      "Custom pages that explain your offer, build trust, and make it easy to request a quote or book an appointment.",
  },
  {
    icon: PanelsTopLeft,
    title: "Business & brand websites",
    description:
      "Fast, responsive websites that present your business and give customers a clear path to what they need.",
  },
  {
    icon: Gauge,
    title: "Technical SEO & performance",
    description:
      "Search-friendly site structure, metadata, structured data, and sitemaps, with attention to indexing and load times.",
  },
];

const websites = [
  {
    name: "FM Euro Cars",
    specialty: "Mercedes-Benz specialist",
    description:
      "A landing page for an independent Fort Myers auto shop, with Mercedes-Benz diagnostics and repairs, a workshop gallery, and a clear route to request service.",
    url: "https://www.fmeurocars.com/",
    image: "/websites/fm-euro-cars.webp",
    alt: "FM Euro Cars homepage with a red Mercedes-Benz sports car and a Request Service button",
  },
  {
    name: "Bognart",
    specialty: "Interior design",
    description:
      "A portfolio for Bognár Csenge’s interior design studio, with room-by-room project photography, design services, and a route to request a quote.",
    url: "https://bognart.com/",
    image: "/websites/bognart.webp",
    alt: "Bognart’s website portfolio featuring residential interiors in warm, natural tones",
  },
];

export default function WebsiteServices() {
  return (
    <>
      <section
        id="services"
        className="studio-services"
        aria-labelledby="services-title"
      >
        <div className="page-width section-space">
          <div className="section-heading">
            <div>
              <p className="section-kicker">Services</p>
              <h2 id="services-title" className="website-heading">
                Websites for businesses and brands.
              </h2>
            </div>
            <a href="#contact-form" className="studio-button primary">
              Discuss your website <ArrowUpRight size={18} aria-hidden="true" />
            </a>
          </div>
          <div className="website-service-grid">
            {services.map(({ icon: Icon, title, description }) => (
              <article key={title} className="website-service-card">
                <span className="website-service-icon">
                  <Icon size={22} strokeWidth={1.6} aria-hidden="true" />
                </span>
                <h3>{title}</h3>
                <p>{description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section
        id="websites"
        className="studio-websites"
        aria-labelledby="websites-title"
      >
        <div className="page-width section-space">
          <div className="section-heading">
            <div>
              <p className="section-kicker">Client work</p>
              <h2 id="websites-title" className="website-heading">Selected websites</h2>
            </div>
          </div>
          <div className="website-reference-grid">
            {websites.map(({ name, specialty, description, url, image, alt }) => (
              <article key={name} className="project-card website-reference-card">
                <div className="website-reference-media">
                  <img
                    src={image}
                    alt={alt}
                    width="1440"
                    height="810"
                    loading="lazy"
                  />
                </div>
                <div className="website-reference-copy">
                  <p className="section-kicker">{specialty}</p>
                  <h3>{name}</h3>
                  <p>{description}</p>
                  <a href={url} className="text-link">
                    View website<span className="sr-only"> for {name}</span>
                    <ArrowUpRight size={17} aria-hidden="true" />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
