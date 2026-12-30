import { nutri } from "./nutriProduct";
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
    path: nutri.path,
    heading: nutri.name,
    title: nutri.name + " | " + nutri.tagline,
    description: nutri.status + " at Maestral Technologies LLC. Explore " + nutri.name + " for iOS, its nutrition diary, widgets and Apple Health connectivity.",
    sections: [],
    next: { href: "/#products", label: "Back to products" },
  }, "project"),
  editorialRoute({
    path: "/projects/maestral-capital",
    heading: "Maestral Capital",
    title: "Maestral Capital | AI-Driven Capital Management System",
    description: "Maestral Technologies is developing a private research terminal that brings financial modelling, AI-assisted investment research and portfolio management together.",
    sections: [],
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
