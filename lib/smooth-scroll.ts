import type Lenis from "lenis";

/** The page's smooth scroller, when one is running (not for reduced motion). */
let current: Lenis | null = null;

export function setSmoothScroll(lenis: Lenis | null) {
  current = lenis;
}

/** Scrolls smoothly when the smooth scroller runs, otherwise lets the browser decide. */
export function scrollToTarget(target: number | HTMLElement) {
  if (current) {
    current.scrollTo(target, { duration: 1.4 });
  } else if (typeof target === "number") {
    window.scrollTo({ top: target });
  } else {
    target.scrollIntoView();
  }
}
