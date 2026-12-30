import { mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { brand, origin, render, routes } from "../dist-ssr/render.js";

const template = await readFile("dist/index.html", "utf8");
// Load route CSS before the browser paints the server-rendered markup.
const manifest = JSON.parse(await readFile("dist/.vite/manifest.json", "utf8"));
const editorialStyles = manifest["src/App.tsx"].css
  .map((file) => `<link rel="stylesheet" crossorigin href="/${file}">`)
  .join("\n    ");
const escape = (value) => value.replace(/[&<>"']/g, (character) => ({
  "&": "&amp;",
  "<": "&lt;",
  ">": "&gt;",
  '"': "&quot;",
  "'": "&#39;",
})[character]);

const projectImage = route => route.path === "/projects/nutri" ? "/projects/nutri/hero.webp" : "/projects/capital/terminal.webp";

function structuredData(route, url) {
  const organization = { "@type": "Organization", name: brand, url: origin };
  if (route.kind === "project") return { "@type": "WebPage", name: route.title, description: route.description, url, publisher: organization, image: origin + projectImage(route) };
  if (route.kind === "home") return { "@type": "WebSite", name: brand, url, publisher: organization };
  if (route.kind === "insights") {
    return {
      "@type": "CollectionPage",
      name: "Website insights",
      url,
      mainEntity: {
        "@type": "ItemList",
        itemListElement: routes.filter(({ kind }) => kind === "article").map(({ path, page }, index) => ({
          "@type": "ListItem", position: index + 1, name: page.heading, url: origin + path,
        })),
      },
    };
  }
  if (route.kind === "service") {
    return {
      "@type": "Service",
      name: route.page.heading,
      description: route.description,
      url,
      provider: organization,
    };
  }
  return {
    "@type": "Article",
    headline: route.page.heading,
    description: route.description,
    url,
    mainEntityOfPage: url,
    author: organization,
    publisher: organization,
  };
}

for (const route of routes) {
  const url = origin + route.path;
  const head = route.kind === "404"
    ? '<meta name="robots" content="noindex">'
    : [
        ...(route.kind === "project" ? [
          `<meta property="og:title" content="${escape(route.title)}">`,
          `<meta property="og:description" content="${escape(route.description)}">`,
          `<meta property="og:url" content="${url}">`,
          `<meta property="og:image" content="${origin}${projectImage(route)}">`,
        ] : []),
        `<link rel="canonical" href="${url}">`,
        `<script type="application/ld+json">${JSON.stringify({
          "@context": "https://schema.org",
          ...structuredData(route, url),
        }).replaceAll("<", "\\u003c")}</script>`,
      ].join("\n    ");
  const styles = route.path === "/" ? "" : editorialStyles;
  const html = template
    .replace(/<title>[^<]*<\/title>/, () => `<title>${escape(route.title)}</title>`)
    .replace(/<meta\s+name="description"\s+content="[^"]*"\s*\/>/, () => `<meta name="description" content="${escape(route.description)}">`)
    .replace("</head>", () => `  ${styles}\n    ${head}\n  </head>`)
    .replace('<div id="root"></div>', () => `<div id="root">${render(route.path)}</div>`);
  const output = join("dist", route.path === "/" ? "index.html" : `${route.path.slice(1)}.html`);
  await mkdir(dirname(output), { recursive: true });
  await writeFile(output, html);
}

const urls = routes.filter(({ kind }) => kind !== "404").map(({ path }) =>
  `  <url><loc>${escape(origin + path)}</loc></url>`,
);
await writeFile("dist/sitemap.xml", [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  ...urls,
  "</urlset>",
  "",
].join("\n"));
await writeFile("dist/robots.txt", `User-agent: *\nAllow: /\n\nSitemap: ${origin}/sitemap.xml\n`);
