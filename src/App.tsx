import { useEffect, useSyncExternalStore } from "react";
import Home from "./Home";
import PrivacyPage from "./PrivacyPage";

// Same hash routing as production: #privacy-* shows the legal page.
function subscribe(callback: () => void) {
  window.addEventListener("hashchange", callback);
  return () => window.removeEventListener("hashchange", callback);
}
const isPrivacy = () => window.location.hash.startsWith("#privacy-");

export default function App() {
  const privacy = useSyncExternalStore(subscribe, isPrivacy, () => false);
  useEffect(() => {
    document.title = privacy
      ? "Privacy Policy — Maestral Technologies"
      : "Maestral Technologies — Products & Systems";
    const target = document.getElementById(window.location.hash.slice(1));
    if (target) target.scrollIntoView({ behavior: "instant" });
    else window.scrollTo({ top: 0, behavior: "instant" });
  }, [privacy]);
  return privacy ? <PrivacyPage /> : <Home />;
}
