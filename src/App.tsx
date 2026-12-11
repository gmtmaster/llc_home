import { useEffect, useSyncExternalStore } from "react";
import Home from "./Home";
import PrivacyPage from "./PrivacyPage";
import Editorial from "./Editorial";
import { getRoute, homeRoute } from "./routes";

function subscribe(callback: () => void) {
  window.addEventListener("hashchange", callback);
  return () => window.removeEventListener("hashchange", callback);
}

const isPrivacy = () => window.location.hash.startsWith("#privacy-");

function HomeRoute() {
  const privacy = useSyncExternalStore(subscribe, isPrivacy, () => false);
  useEffect(() => {
    document.title = privacy ? "Privacy Policy — Maestral Technologies" : homeRoute.title;
    const target = document.getElementById(window.location.hash.slice(1));
    if (target) target.scrollIntoView({ behavior: "instant" });
    else window.scrollTo({ top: 0, behavior: "instant" });
  }, [privacy]);
  return privacy ? <PrivacyPage /> : <Home />;
}

export default function App({ path }: { path: string }) {
  const { kind, page } = getRoute(path);
  return kind === "home" ? <HomeRoute /> : <Editorial kind={kind} page={page} />;
}
