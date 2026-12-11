export const offers = [
  {
    id: "single-page",
    name: "Single-page website",
    price: "From $199",
    includes: [
      "One responsive page with up to five content sections",
      "Copy and images you provide",
      "Contact form and technical SEO basics",
      "One consolidated round of revisions",
    ],
  },
  {
    id: "multi-page",
    name: "Multi-page website",
    price: "From $399",
    includes: [
      "Up to four content pages with a shared visual identity",
      "Responsive layouts and a contact form",
      "SEO basics for each page",
      "One consolidated round of revisions",
    ],
  },
  {
    id: "web-app",
    name: "Custom web applications",
    price: "Custom quote",
    includes: ["Custom SaaS products and dashboards", "User accounts, databases, and integrations scoped together before we begin"],
  },
  {
    id: "website-care",
    name: "Website Care",
    price: "$29/month",
    includes: [
      "Monthly site and contact form checks, plus minor technical updates as needed",
      "Up to 30 minutes of small content edits per month. Unused time does not roll over.",
      "Larger development work and ongoing SEO content are quoted separately.",
    ],
  },
  {
    id: "domain",
    name: "Domain registration assistance",
    price: "$10 service fee + domain cost",
    includes: [
      "One-time service fee per registration",
      "You own the domain, ideally in your own registrar account.",
      "Registration, renewals, and premium-domain charges are billed separately.",
    ],
  },
  {
    id: "seo",
    name: "SEO & Growth",
    price: "Custom quote",
    includes: ["Technical audit, search-intent content planning, and ongoing optimization", "We agree on the work before starting."],
  },
] as const;

export const extraCosts =
  "Custom copywriting, hosting, domains, paid services, specialized integrations, and larger custom features are priced separately where applicable.";

export function contactHref(offer?: (typeof offers)[number]["id"]) {
  return offer ? `/?package=${offer}#contact-form` : "/#contact-form";
}
