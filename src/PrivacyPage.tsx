import { useLayoutEffect } from "react";
import PrivacyNotice from "./PrivacyNotice";
// The production privacy page is reused unchanged, with its original stylesheet
// injected only while it is shown so it cannot affect the new homepage.
import legacyCss from "./App.css?inline";

export default function PrivacyPage() {
  useLayoutEffect(() => {
    const style = document.createElement("style");
    style.textContent = legacyCss;
    document.head.appendChild(style);
    document.documentElement.classList.add("legacy-page");
    return () => {
      style.remove();
      document.documentElement.classList.remove("legacy-page");
    };
  }, []);
  return <PrivacyNotice />;
}
