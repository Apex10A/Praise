"use client";

import { useEffect, useState } from "react";

const SHOW_AFTER_PX = 600;

export default function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const update = () => setVisible(window.scrollY > SHOW_AFTER_PX);

    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  if (!visible) {
    return null;
  }

  return (
    <button
      type="button"
      aria-label="Back to top"
      // Smooth or instant is decided by scroll-behavior in globals.css.
      onClick={() => window.scrollTo({ top: 0 })}
      className="fixed bottom-5 right-5 z-40 flex size-12 cursor-pointer items-center justify-center border-[3px] border-ink bg-card text-ink hover:bg-chalk sm:bottom-8 sm:right-8"
    >
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        className="size-6 fill-none stroke-current stroke-[3]"
      >
        <path d="M12 21V4M4 12l8-8 8 8" />
      </svg>
    </button>
  );
}
