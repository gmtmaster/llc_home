import { nutri } from "./nutriProduct";
import { lazy, Suspense, useEffect, useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Code2,
  FlaskConical,
  Gauge,
  Layers3,
  LayoutTemplate,
  PanelsTopLeft,
  Wrench,
} from "lucide-react";

import SiteNav from "./SiteNav";
import Pricing from "./Pricing";
import { services as servicePages } from "./editorialContent";
import SpotlightCard from "./rb/SpotlightCard/SpotlightCard";

import ContactForm from "./ContactForm";
import useReveal from "./useReveal";
import "./site.css";

const GradientASCII = lazy(() => import("./rb/GradientASCII/GradientASCII"));

function Horizon() {
  const [animated, setAnimated] = useState(false);
  useEffect(() => {
    const motion = matchMedia("(prefers-reduced-motion: no-preference) and (pointer: fine)");
    const hero = document.getElementById("top")!;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && motion.matches) setAnimated(true);
    });
    const sync = () => {
      if (!motion.matches) setAnimated(false);
      else if (hero.getBoundingClientRect().bottom > 0) setAnimated(true);
    };
    observer.observe(hero);
    motion.addEventListener("change", sync);
    return () => {
      observer.disconnect();
      motion.removeEventListener("change", sync);
    };
  }, []);
  return animated ? (
    <Suspense fallback={null}>
      <GradientASCII
        dpr={1}
        fontFamily={`"Geist Mono Variable", "Geist Mono", ui-monospace, SFMono-Regular, Menlo, Consolas, monospace`}
        colors={["#1e3fd8", "#f6f8ff", "#a5d8ff", "#38bdf8"]}
        shape="horizon"
        characters=" =+xX0S8#@"
        cellSize={18}
        density={0.8}
        glyphOpacity={0.85}
        glow={0.2}
        flicker={0.2}
        softness={0.5}
        flow={0.5}
        speed={1}
        gradientOpacity={0.9}
        grain={0.08}
        mouseInteraction
        scrambleRadius={0.1}
        clickEffect="wave"
        intro
      />
    </Suspense>
  ) : null;
}

const NAV = [
  { label: "Products", href: "#products" },
  { label: "Maestral Works", href: "#works" },
  { label: "Services", href: "#services" },
  { label: "Company", href: "#company" },
  { label: "Contact", href: "#contact" },
];

const capabilities = [
  {
    icon: Code2,
    title: "Products with a purpose",
    text: "Web platforms and useful tools, built around what people actually need to get done.",
  },
  {
    icon: Layers3,
    title: "Systems that connect",
    text: "Backends, APIs, and connected devices that turn separate pieces into a working whole.",
  },
  {
    icon: PanelsTopLeft,
    title: "Interfaces with care",
    text: "Clear websites and thoughtful interfaces, with attention to the small details along the way.",
  },
  {
    icon: FlaskConical,
    title: "Product exploration",
    text: "New product concepts, developed through working prototypes, practical testing, and focused iteration.",
  },
];

const serviceCards = [
  {
    icon: LayoutTemplate,
    title: "Landing page design",
    text: "Custom pages that explain your offer, build trust, and make it easy to request a quote or book an appointment.",
  },
  {
    icon: PanelsTopLeft,
    title: "Business & brand websites",
    text: "Fast, responsive websites that present your business and give customers a clear path to what they need.",
  },
  {
    icon: Gauge,
    title: "Technical SEO & performance",
    text: "Search-friendly site structure, metadata, structured data, and sitemaps, with attention to indexing and load times.",
  },
  {
    icon: Wrench,
    title: "Website maintenance",
    text: "Monthly site and form checks, minor technical updates, and small content edits after launch.",
  },
];
const services = serviceCards.map((card, index) => ({ ...card, href: servicePages[index].path }));

type Client = {
  name: string;
  id: string;
  kind: string;
  text: string;
  image: string;
  alt: string;
} & ({ url: string; host: string; inProgress?: never } | { url?: never; host?: never; inProgress: true });

const clients: Client[] = [
  {
    name: "FM Euro Cars",
    id: "work-fm-euro-cars",
    kind: "Mercedes-Benz specialist",
    text: "A landing page for an independent Fort Myers auto shop, with Mercedes-Benz diagnostics and repairs, a workshop gallery, and a clear route to request service.",
    url: "https://www.fmeurocars.com/",
    host: "fmeurocars.com",
    image: "/websites/fm-euro-cars.webp",
    alt: "FM Euro Cars homepage with a red Mercedes-Benz sports car and a Request Service button",
  },
  {
    name: "Bognart",
    id: "work-bognart",
    kind: "Interior design studio",
    text: "A bilingual Hungarian and English website for Bognár Csenge’s interior design studio, with photorealistic interiors, immersive scroll-driven stories built with GSAP and Lenis, an SEO-ready structure, and an integrated quote request and admin system.",
    url: "https://bognart.com/",
    host: "bognart.com",
    image: "/websites/bognart.webp",
    alt: "Bognart homepage with the headline “Spaces that feel like coming home.” over a photorealistic dining room with a marble table and globe chandelier",
  },
  {
    name: "LekoBrew",
    id: "work-lekobrew",
    kind: "Craft brewing brand website",
    text: "A bilingual English and Hungarian brand website for LEKO Brewing Co. A scroll-driven 3D can studio introduces the four-beer lineup, followed by the brewery’s story, tasting profiles, The Drop release page with batch alerts, and a Brewing Club signup.",
    url: "https://lekobrew.com/",
    host: "lekobrew.com",
    image: "/websites/lekobrew.webp",
    alt: "LEKO Brewing Co. homepage with the headline “Beer in good form.” beside 3D-rendered cans of Daylight Haze, Western Tide, Hazy Affair and Sweet Illusion",
  },
  {
    name: "Residential Cleaning",
    id: "work-residential-cleaning",
    kind: "Local service business",
    text: "A website for a residential cleaning business in Fort Myers, Florida. A conversion-focused, fully responsive homepage presents each service with starting prices and a scope comparison, leads to a short quote request form, and connects to local SEO service and area pages.",
    inProgress: true,
    image: "/websites/residential-cleaning.webp",
    alt: "Residential cleaning homepage design with the headline “A cleaner home. A little more time for you.” beside a sunlit Florida living room",
  },
];

function Tags({ items }: { items: string[] }) {
  return (
    <ul className="tags" aria-label="Tags">
      {items.map((t) => (
        <li key={t}>{t}</li>
      ))}
    </ul>
  );
}

function SectionHead({
  id,
  kicker,
  title,
  text,
}: {
  id: string;
  kicker: string;
  title: React.ReactNode;
  text?: string;
}) {
  return (
    <div className="section-head" data-reveal>
      <div>
        <p className="kicker">{kicker}</p>
        <h2 id={id}>{title}</h2>
      </div>
      {text && <p className="section-text">{text}</p>}
    </div>
  );
}

export default function Home({ onPrivacy }: { onPrivacy: () => void }) {
  useReveal();
  const [active, setActive] = useState<string>("");

  // Keep the pill nav's active item in step with the section in view.
  useEffect(() => {
    const ids = NAV.map((n) => n.href.slice(1));
    const els = ids.map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => {
        const hit = entries.filter((e) => e.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (hit) setActive("#" + hit.target.id);
      },
      { rootMargin: "-40% 0px -50% 0px", threshold: [0, 0.25, 0.5] },
    );
    els.forEach((el) => io.observe(el));
    const top = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) setActive("");
    }, { threshold: 0.5 });
    top.observe(document.getElementById("top")!);
    return () => {
      io.disconnect();
      top.disconnect();
    };
  }, []);

  return (
    <div className="site">
      <a className="skip" href="#main">Skip to content</a>
      <SiteNav items={NAV} active={active} home />

      <main id="main">
        {/* ---------------- Hero ---------------- */}
        <section className="hero" id="top" aria-labelledby="hero-title">
          <div className="hero-bg" aria-hidden="true">
            <Horizon />
          </div>
          <div className="hero-fade" aria-hidden="true" />
          <div className="hero-inner">
            <div className="badge">
              <span className="badge-dot" aria-hidden="true" />
              <span className="brand-shine">Maestral Technologies · Software & systems</span>
            </div>
            <h1 id="hero-title">
              Digital products.
              <br />
              Built with purpose<span className="y">.</span>
            </h1>
            <p className="hero-text">
              We develop our own digital products and connected systems, and build fast, responsive websites for
              businesses and brands.
            </p>
            <div className="hero-ctas">
              <a className="btn btn-primary" href="#products">
                Explore our products <ArrowRight size={18} aria-hidden="true" />
              </a>
              <a className="btn btn-yellow" href="#contact">
                Discuss your website <ArrowUpRight size={18} aria-hidden="true" />
              </a>
            </div>
          </div>
          <div className="hero-strip">
            <span>Built by Maestral</span>
            <a href="#product-tidelink">Tidelink</a>
            <a href="#product-capital">Maestral Capital</a>
            <a href="#product-pulse">PULSE</a>
            <a href="#product-nutri">{nutri.name}</a>
            <a href="#product-loverisse">Loverisse</a>
            <a href="#product-brewos">BrewOS</a>
          </div>
        </section>

        {/* ---------------- Products ---------------- */}
        <section className="section" id="products" aria-labelledby="products-title">
          <div className="container">
            <SectionHead
              id="products-title"
              kicker="Products"
              title={
                <>
                  Products by Maestral<span className="y">.</span>
                </>
              }
              text="A portfolio of digital products and connected systems, designed, developed and operated by Maestral Technologies."
            />

            <div className="product-grid">
              <SpotlightCard className="pcard pcard-feature pcard-wear" spotlightColor="rgba(255, 106, 61, 0.18)" data-reveal id="product-tidelink">
                <div className="pcard-copy">
                  <div className="pcard-top">
                    <span className="pill">Creator tools</span>
                  </div>
                  <h3>Tidelink</h3>
                  <p>
                    A home for a creator’s links, content, and audience, with a product direction spanning publishing,
                    memberships, and profile analytics.
                  </p>
                  <Tags items={["Publishing", "Memberships", "Analytics"]} />
                </div>
                <div className="pcard-media">
                  <img
                    src="/projects/tidelink/campaign.webp"
                    srcSet="/projects/tidelink/campaign-640.webp 640w, /projects/tidelink/campaign.webp 1600w" sizes="(max-width: 800px) 94vw, 600px"
                    alt="Tidelink analytics dashboard beside three creator profiles on phones in the Pop, Afterhours and Editorial looks"
                    width={1600}
                    height={1000}
                    loading="lazy"
                  />
                </div>
              </SpotlightCard>

              <SpotlightCard className="pcard pcard-feature pcard-wear" spotlightColor="rgba(255, 166, 60, 0.18)" data-reveal id="product-capital">
                <div className="pcard-copy">
                  <div className="pcard-top"><span className="pill">Financial Technology / Artificial Intelligence</span></div>
                  <h3>Maestral Capital</h3>
                  <strong>AI-Driven Capital Management System</strong>
                  <p>An institutional financial intelligence platform in development, bringing together AI-assisted research, quantitative analysis, financial modelling and portfolio management.</p>
                  <Tags items={["In development", "Private prototype"]} />
                  <a className="copy-link" href="/projects/maestral-capital">Explore Maestral Capital →</a>
                </div>
                <div className="pcard-media">
                  <img src="/projects/capital/terminal.webp" srcSet="/projects/capital/terminal-800.webp 800w, /projects/capital/terminal.webp 1600w" sizes="(max-width: 800px) 94vw, 620px" width={1600} height={1000} loading="lazy"
                    alt="Maestral Capital workstation with income statement and revenue charts" />
                </div>
              </SpotlightCard>

              <SpotlightCard className="pcard pcard-feature pcard-wear pcard-pulse" spotlightColor="rgba(163, 152, 239, 0.18)" data-reveal id="product-pulse">
                <div className="pcard-copy">
                  <div className="pcard-top">
                    <span className="pill">Wearable Technology · Health &amp; Performance</span>
                  </div>
                  <h3>PULSE</h3>
                  <p className="pcard-lede">Understand your body. Elevate your performance.</p>
                  <p>
                    PULSE is a connected health and performance platform that transforms wearable data into meaningful
                    insights across recovery, sleep, strain, cardiovascular health and long-term health trends. The
                    platform combines a native iOS application, Bluetooth wearable connectivity, custom physiological
                    analytics, dedicated backend infrastructure and an authenticated web dashboard.
                  </p>
                  <Tags
                    items={[
                      "Native iOS",
                      "Bluetooth LE",
                      "Wearable data processing",
                      "Physiological analytics",
                      "Rust + Swift",
                      "Backend infrastructure",
                      "Secure account auth",
                      "Web dashboard",
                      "Data visualization",
                      "Long-term trends",
                    ]}
                  />
                  <a className="btn btn-glass btn-sm pcard-link" href="https://pulse-web-seven-xi.vercel.app">
                    Visit PULSE <ArrowUpRight size={16} aria-hidden="true" />
                  </a>
                </div>
                <div className="pcard-media">
                  <picture>
                    <source media="(max-width: 640px)" srcSet="/projects/pulse/mobile.webp" width={900} height={1125} />
                    <img
                      src="/projects/pulse/cover.webp"
                      alt="PULSE iOS app on two iPhones showing the Today overview with Sleep, Recovery and Strain rings and the Recovery screen"
                      width={1600}
                      height={800}
                      loading="lazy"
                    />
                  </picture>
                </div>
                <div className="pulse-gallery">
                  <figure>
                    <img
                      src="/projects/pulse/platform.webp"
                      alt="PULSE web dashboard in a browser with seven-day Recovery and Strain charts, beside the iOS app"
                      width={1600}
                      height={800}
                      loading="lazy"
                    />
                    <figcaption>iOS app and web dashboard</figcaption>
                  </figure>
                  <figure>
                    <img
                      src="/projects/pulse/healthspan.webp"
                      alt="The native PULSE Healthspan orb showing PULSE Age, with the Pace of Aging scale and the Healthspan screen"
                      width={1600}
                      height={800}
                      loading="lazy"
                    />
                    <figcaption>Healthspan</figcaption>
                  </figure>
                  <figure>
                    <img
                      src="/projects/pulse/app-showcase.webp"
                      alt="Five PULSE iOS screens: Recovery, Sleep, Strain, Healthspan and the membership profile"
                      width={1600}
                      height={800}
                      loading="lazy"
                    />
                    <figcaption>Recovery, sleep, strain, Healthspan and membership</figcaption>
                  </figure>
                </div>
              </SpotlightCard>

              <SpotlightCard className="pcard pcard-feature pcard-wear" spotlightColor="rgba(97, 227, 193, .18)" data-reveal id="product-nutri">
                <div className="pcard-copy">
                  <div className="pcard-top">
                    <span className="pill">Consumer Technology · Health &amp; Wellness</span>
                    <span className="status">{nutri.status}</span>
                  </div>
                  <h3>{nutri.name}</h3>
                  <p className="pcard-lede">{nutri.tagline}</p>
                  <p>A native iOS tracker with transparent food data, intelligent meal logging, personal nutrition goals, Apple Health and Home Screen widgets.</p>
                  <a className="btn btn-glass btn-sm pcard-link" href={nutri.path}>Explore product <ArrowRight size={16} /></a>
                </div>
                <div className="pcard-media">
                  <img src={nutri.images + "/hero.webp"} width={1280} height={720} loading="lazy" alt={nutri.name + " daily nutrition dashboard on iPhone"} />
                </div>
              </SpotlightCard>

              <SpotlightCard className="pcard pcard-half" spotlightColor="rgba(165, 216, 255, 0.22)" data-reveal id="product-loverisse">
                <div className="pcard-media">
                  <img
                    src="/projects/loverisse/campaign-card.webp"
                    srcSet="/projects/loverisse/campaign-card-640.webp 640w, /projects/loverisse/campaign-card.webp 1600w" sizes="(max-width: 800px) 94vw, 600px"
                    alt="Loverisse planning overview with RSVP totals and a wedding countdown, over a couple walking through a sunlit estate courtyard"
                    width={1600}
                    height={1000}
                    loading="lazy"
                  />
                </div>
                <div className="pcard-copy">
                  <div className="pcard-top">
                    <span className="pill">Wedding platform</span>
                    <span className="status">In development</span>
                  </div>
                  <h3>Loverisse</h3>
                  <p>
                    Create a digital wedding invitation and matching website, share event details, and manage your guest
                    list and RSVPs in one place.
                  </p>
                  <ul className="checks">
                    <li>Digital invitations & wedding websites</li>
                    <li>Guest lists & RSVP workflows</li>
                    <li>Event information in one place</li>
                  </ul>
                </div>
              </SpotlightCard>

              <SpotlightCard className="pcard pcard-half" spotlightColor="rgba(165, 216, 255, 0.22)" data-reveal id="product-brewos">
                <div className="pcard-media">
                  <img
                    src="/projects/brewos/campaign.webp"
                    srcSet="/projects/brewos/campaign-640.webp 640w, /projects/brewos/campaign.webp 1600w" sizes="(max-width: 800px) 94vw, 600px"
                    alt="BrewOS live fermentation chart of gravity, temperature and ABV, beside a stainless steel fermenter tap and a hand holding hop pellets"
                    width={1600}
                    height={1000}
                    loading="lazy"
                  />
                </div>
                <div className="pcard-copy">
                  <span className="pill">Brewery management</span>
                  <h3>BrewOS</h3>
                  <p>
                    Brewery management software bringing production workflows, batch tracking, and live fermentation
                    monitoring into one operational workspace. RAPT Pill integration connects fermentation telemetry
                    with the batch it belongs to.
                  </p>
                  <Tags items={["Batch tracking", "Live fermentation", "RAPT Pill"]} />
                </div>
              </SpotlightCard>
            </div>
            <p className="fineprint">Loverisse and PULSE previews show synthetic sample data. PULSE images are iOS simulator and web dashboard captures in its Industrial Sunset marketing theme. PULSE provides wellness insights and is not a medical device.</p>
          </div>
        </section>

        {/* ---------------- Capabilities ---------------- */}
        <section className="section section-tint" id="company" aria-labelledby="cap-title">
          <div className="container">
            <SectionHead
              id="cap-title"
              kicker="Capabilities"
              title={
                <>
                  From “what if” to “here it is<span className="y">.</span>”
                </>
              }
              text="Design, development, and the work that connects them."
            />
            <div className="cap-grid">
              {capabilities.map(({ icon: Icon, title, text }) => (
                <SpotlightCard key={title} className="ccard" spotlightColor="rgba(165, 216, 255, 0.18)" data-reveal>
                  <span className="icon">
                    <Icon size={22} strokeWidth={1.6} aria-hidden="true" />
                  </span>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </SpotlightCard>
              ))}
            </div>

            <div className="philosophy" data-reveal>
              <figure className="philo-media">
                <img
                  src="/images/city-perspective.webp"
                    srcSet="/images/city-perspective-640.webp 640w, /images/city-perspective.webp 1024w" sizes="(max-width: 800px) 94vw, 600px"
                  alt="Glass office towers in the City of London at dusk, with the Gherkin between them"
                  width="1024"
                  height="683"
                  loading="lazy"
                  decoding="async"
                />
                <figcaption>
                  <p className="kicker">How we work</p>
                  <p className="statement">
                    We build and run our own products first. That is the standard we bring to every client project.
                  </p>
                </figcaption>
              </figure>
              <ul className="principles">
                <li>
                  <h3>We operate what we ship</h3>
                  <p>Our products stay in use after launch, so reliability and maintenance are part of every decision.</p>
                </li>
                <li>
                  <h3>One team, device to interface</h3>
                  <p>Connected hardware, backends, web platforms and iOS apps, designed and built together.</p>
                </li>
                <li>
                  <h3>Built for real use</h3>
                  <p>Clear interfaces and fast pages, with attention to the small details along the way.</p>
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* ---------------- Maestral Works ---------------- */}
        <section className="section works" id="works" aria-labelledby="works-title">
          <div className="works-glow" aria-hidden="true" />
          <div className="container">
            <SectionHead
              id="works-title"
              kicker="Maestral Works · Client work"
              title={
                <>
                  Websites for businesses and brands<span className="y">.</span>
                </>
              }
              text="The same care we put into our own products, applied to selected client websites."
            />
            <div className="client-grid">
              {clients.map((c) => (
                <article key={c.name} id={c.id} className="client" data-reveal>
                  <div className="browser">
                    <div className="browser-bar">
                      <span className="lights" aria-hidden="true">
                        <i />
                        <i />
                        <i />
                      </span>
                      <span className="url">{c.host ?? "In development"}</span>
                    </div>
                    <img src={c.image} srcSet={`${c.image.replace(".webp", "-640.webp")} 640w, ${c.image} 1440w`} sizes="(max-width: 800px) 94vw, 580px" alt={c.alt} width={1440} height={810} loading="lazy" />
                  </div>
                  <div className="client-copy">
                    <div>
                      <p className="kicker">{c.kind}</p>
                      <h3>{c.name}</h3>
                      <p>{c.text}</p>
                    </div>
                    {c.url ? (
                      <a className="btn btn-glass btn-sm" href={c.url}>
                        View website <ArrowUpRight size={16} aria-hidden="true" />
                        <span className="sr-only"> for {c.name}</span>
                      </a>
                    ) : (
                      <span className="status">Work in progress</span>
                    )}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ---------------- Services ---------------- */}
        <section className="section" id="services" aria-labelledby="services-title">
          <div className="container">
            <SectionHead
              id="services-title"
              kicker="Services"
              title={
                <>
                  What we build for clients<span className="y">.</span>
                </>
              }
            />
            <div className="svc-grid">
              {services.map(({ icon: Icon, title, text, href }) => (
                <SpotlightCard key={title} className="scard" spotlightColor="rgba(242, 194, 48, 0.14)" data-reveal>
                  <span className="icon icon-y">
                    <Icon size={22} strokeWidth={1.6} aria-hidden="true" />
                  </span>
                  <h3><a href={href}>{title}</a></h3>
                  <p>{text}</p>
                </SpotlightCard>
              ))}
            </div>
            <div className="service-actions">
              <a className="btn btn-yellow btn-sm" href="#pricing">View packages <ArrowRight size={16} aria-hidden="true" /></a>
              <a className="btn btn-glass btn-sm" href="/insights">Read website insights <ArrowRight size={16} aria-hidden="true" /></a>
            </div>
          </div>
        </section>

        <Pricing />

        {/* ---------------- Contact ---------------- */}
        <section className="section" id="contact" aria-labelledby="contact-title">
          <div className="container">
            <div className="contact-panel" data-reveal>
              <div className="contact-intro">
                <p className="kicker">Contact</p>
                <h2 id="contact-title">
                  Have something
                  <br />
                  in mind<span className="y">?</span>
                </h2>
                <p>
                  Tell us what you’re building, whether it’s a new website, a digital product, or a connected system.
                </p>
              </div>
              <ContactForm />
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container footer-grid">
          <div className="footer-about">
            <a href="#top" className="footer-brand">
              Maestral Technologies<span className="y">.</span>
            </a>
            <p>Digital products. Connected systems. Built by Maestral.</p>
          </div>
          <div className="footer-address">
            <span className="footer-company-name">Maestral Technologies LLC</span>
            <address>
              30 N Gould St Ste R
              <br />
              Sheridan, WY 82801
              <br />
              United States
            </address>
          </div>
          <div className="footer-details">
            <a href="/insights">Insights</a>
            <a href="#privacy-policy" onClick={onPrivacy} className="footer-privacy-link">
              Privacy Policy
            </a>
            <p>© <span suppressHydrationWarning>{new Date().getFullYear()}</span> Maestral Technologies LLC</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
