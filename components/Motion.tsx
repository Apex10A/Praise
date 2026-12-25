"use client";

import Lenis from "lenis";
import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { scrollToTarget, setSmoothScroll } from "@/lib/smooth-scroll";

const REVEAL_STEP_MS = 90;

/**
 * Smooth scrolling and scroll reveals. Nothing here runs for people who ask
 * their device for less motion, and nothing is hidden until this has run.
 */
export default function Motion() {
  const pathname = usePathname();

  // Smooth scrolling, once for the whole visit.
  useEffect(() => {
    const still = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (still.matches) {
      return;
    }

    const lenis = new Lenis({ autoRaf: true, lerp: 0.1 });
    setSmoothScroll(lenis);

    // Links to a part of this page glide there instead of jumping.
    // Keyboard presses (detail 0) keep the browser's jump, which also moves focus.
    const onClick = (event: MouseEvent) => {
      if (event.defaultPrevented || event.detail === 0 || event.button !== 0) {
        return;
      }
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
        return;
      }
      const link =
        event.target instanceof Element ? event.target.closest("a") : null;
      if (!link?.hash || link.target === "_blank") {
        return;
      }
      const url = new URL(link.href);
      if (url.origin !== location.origin || url.pathname !== location.pathname) {
        return;
      }
      const target = document.getElementById(decodeURIComponent(url.hash.slice(1)));
      if (!target) {
        return;
      }
      event.preventDefault();
      history.pushState(null, "", url.hash);
      scrollToTarget(target);
    };

    const onPreferenceChange = () => {
      if (still.matches) {
        lenis.destroy();
        setSmoothScroll(null);
      }
    };

    document.addEventListener("click", onClick, true);
    still.addEventListener("change", onPreferenceChange);
    return () => {
      document.removeEventListener("click", onClick, true);
      still.removeEventListener("change", onPreferenceChange);
      lenis.destroy();
      setSmoothScroll(null);
    };
  }, []);

  // Scroll reveals, set up again on each page.
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    const elements = document.querySelectorAll<HTMLElement>("[data-reveal]");
    const observer = new IntersectionObserver(
      (entries) => {
        // Things that come into view together arrive one after another.
        entries
          .filter((entry) => entry.isIntersecting)
          .forEach((entry, index) => {
            const element = entry.target as HTMLElement;
            if (!element.style.getPropertyValue("--reveal-delay")) {
              element.style.setProperty(
                "--reveal-delay",
                `${Math.min(index, 4) * REVEAL_STEP_MS}ms`
              );
            }
            element.classList.add("is-in");
            observer.unobserve(element);
          });
      },
      { rootMargin: "0px 0px -8% 0px" }
    );

    elements.forEach((element) => observer.observe(element));
    document.documentElement.classList.add("motion-ready");

    return () => observer.disconnect();
  }, [pathname]);

  return <div aria-hidden="true" className="scroll-progress" />;
}
