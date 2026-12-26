import { StrictMode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import "@fontsource-variable/manrope";
import "@fontsource-variable/geist-mono";
import "./site.css";
import { HomeRoute } from "./HomeRoute";

const desktop = matchMedia("(min-width: 801px) and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)");
function enableScroll() {
  if (desktop.matches) {
    desktop.removeEventListener("change", enableScroll);
    void import("./scroll").then(({ installScrolling }) => installScrolling(desktop));
  }
}
desktop.addEventListener("change", enableScroll);
enableScroll();

const root = document.getElementById("root")!;
const path = window.location.pathname;
async function editorial(path: string) {
  const { default: App } = await import("./App");
  return <App path={path} />;
}
const content = path === "/" ? <HomeRoute /> : await editorial(path);
const app = <StrictMode>{content}</StrictMode>;

if (root.hasChildNodes()) hydrateRoot(root, app);
else createRoot(root).render(app);
