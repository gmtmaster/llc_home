import { articles, services } from "./editorialContent";
import type { EditorialPage } from "./editorialContent";

export const origin = "https://www.maestral.tech";
export const brand = "Maestral Technologies";

type Route = {
  path: string;
  title: string;
  description: string;
  kind: "project" | "home" | "service" | "article" | "insights" | "404";
  page?: EditorialPage;
};

export const homeRoute: Route = {
  path: "/",
  title: `Digital Products, Web Design & SEO | ${brand}`,
  description: "Maestral builds digital products and connected systems, and offers responsive website design, technical SEO, and ongoing care for businesses and brands.",
  kind: "home",
};

const notFound: Route = {
  path: "/404",
  title: `Page Not Found | ${brand}`,
  description: "Return to Maestral Technologies to find services, insights, and products.",
  kind: "404",
};

function editorialRoute(page: EditorialPage, kind: "service" | "article" | "project"): Route {
  return {
    path: page.path,
    title: `${page.title} | ${brand}`,
    description: page.description,
    kind,
    page,
  };
}

export const routes: Route[] = [
  homeRoute,
  editorialRoute({
    path: "/projects/maestral-capital",
    heading: "Maestral Capital",
    title: "Maestral Capital | AI-Driven Capital Management System",
    description: "Maestral Technologies is developing a private research terminal that brings financial modelling, AI-assisted investment research and portfolio management together.",
    sections: [
      {
        heading: "Institutional intelligence. Intelligent capital management.",
        paragraphs: [
          "An analyst revising a revenue forecast needs to know which figures came from a filing, which depend on assumptions and how the change could affect portfolio risk. Today, answering those questions can mean moving between spreadsheets, research notes and separate risk tools.",
          "We are building Maestral Capital to keep that evidence together, from the first research question to a review of investment performance.",
        ],
      },
      {
        heading: "How we use AI",
        paragraphs: [
          "Our approach pairs financial engineering and quantitative research with software that runs reproducible calculations on structured data. The private prototype explores how analysts can inspect sources and review model inputs.",
          "We want AI to help researchers find contradictory evidence, question assumptions and explain results. Deterministic models calculate the figures, and people review the evidence.",
        ],
      },
      {
        heading: "Planned capabilities",
        items: [
          "Daily investment briefings that connect market developments to companies under review.",
          "Equity research tools for comparing fundamentals and discovering small-cap and emerging market opportunities.",
          "Corporate credit analysis focused on liquidity, debt obligations and refinancing risk.",
          "Investment banking models for valuation, forecasting and transaction scenarios.",
          "Quantitative workspaces for developing strategies and testing patterns identified by machine learning and statistical analysis.",
          "Portfolio construction and allocation tools for exploring concentration, stress scenarios and risk limits.",
          "Paper trading and performance monitoring to compare simulated outcomes with the original investment thesis.",
        ],
      },
      {
        heading: "Work in progress",
        paragraphs: [
          "Maestral Capital is an internal financial technology project in active research and development. The prototype is private. Maestral Technologies does not currently offer it as a public investment advisory or asset management service.",
        ],
      },
    ],
    next: { href: "/#products", label: "Back to products" },
  }, "project"),
  ...services.map((page) => editorialRoute(page, "service")),
  {
    path: "/insights",
    title: `Website Insights & Guides | ${brand}`,
    description: "Practical guides from Maestral on website pricing, page structure, landing page SEO, website maintenance, and custom web apps.",
    kind: "insights",
  },
  ...articles.map((page) => editorialRoute(page, "article")),
  notFound,
];

export function getRoute(path: string) {
  const normalized = path.replace(/\/$/, "") || "/";
  return routes.find((route) => route.path === normalized) ?? notFound;
}
