import { lazy, Suspense, useEffect, useRef, useSyncExternalStore } from "react";
import Home from "./Home";
const PrivacyPage = lazy(() => import("./PrivacyPage"));

function subscribe(callback: () => void) {
  window.addEventListener("hashchange", callback);
  return () => window.removeEventListener("hashchange", callback);
}

const isPrivacy = () => window.location.hash.startsWith("#privacy-");

export function HomeRoute() {
  const privacy = useSyncExternalStore(subscribe, isPrivacy, () => false);
  const saved = useRef<number | null>(null);
  useEffect(() => {
    const previousTitle = document.title;
    document.title = privacy ? "Privacy Policy — Maestral Technologies" : previousTitle;
    const target = document.getElementById(window.location.hash.slice(1));
    if (privacy) {
      window.scrollTo({ top: 0, behavior: "instant" });
    } else if (saved.current !== null && !window.location.hash) {
      // The privacy view is shorter, so native restoration may have clamped Y.
      window.scrollTo({ top: saved.current, behavior: "instant" });
      saved.current = null;
    } else if (target && !window.scrollY) {
      target.scrollIntoView({ behavior: "instant" });
    }
    return () => { document.title = previousTitle; };
  }, [privacy]);
  return privacy ? <Suspense fallback={null}><PrivacyPage /></Suspense> : (
    <Home onPrivacy={() => { saved.current = window.scrollY; }} />
  );
}
