import Lenis from "lenis";
import "lenis/dist/lenis.css";
import { cancelFrame, nextFrame } from "./frames";

function attach() {
  const lenis = new Lenis({
    autoRaf: false,
    lerp: 0.16,
    syncTouch: false,
    allowNestedScroll: true,
    prevent: node => node.matches("dialog,textarea,input,select,[contenteditable=true]"),
  });
  // The site currently uses native observers. Support a registered GSAP plugin
  // without shipping a second animation engine just for scroll updates.
  const plugins = window as Window & { ScrollTrigger?: { update: () => void } };
  const unsubscribe = lenis.on("scroll", () => plugins.ScrollTrigger?.update());
  let frame = 0;
  function tick(time: number) {
    frame = 0;
    lenis.raf(time);
    if (lenis.isScrolling === "smooth") frame = nextFrame(tick);
  }
  const wake = lenis.on("virtual-scroll", () => {
    if (!frame) frame = nextFrame(tick);
  });
  function reset() {
    cancelFrame(frame);
    frame = 0;
    lenis.reset();
  }
  function click(event: MouseEvent) {
    if (event.target instanceof Element && event.target.closest("a[href]")) reset();
  }
  function key(event: KeyboardEvent) {
    if (["Home", "End", "PageUp", "PageDown", "ArrowUp", "ArrowDown", " "].includes(event.key)) reset();
  }
  document.addEventListener("click", click, true);
  document.addEventListener("keydown", key, true);
  window.addEventListener("popstate", reset);
  return () => {
    reset();
    unsubscribe();
    wake();
    lenis.destroy();
    document.removeEventListener("click", click, true);
    document.removeEventListener("keydown", key, true);
    window.removeEventListener("popstate", reset);
  };
}

export function installScrolling(desktop: MediaQueryList) {
  let dispose: (() => void) | undefined;
  function stop() {
    dispose?.();
    dispose = undefined;
  }
  function sync() {
    if (!desktop.matches) stop();
    else dispose ??= attach();
  }
  desktop.addEventListener("change", sync);
  window.addEventListener("pagehide", stop);
  window.addEventListener("pageshow", sync);
  sync();
}
