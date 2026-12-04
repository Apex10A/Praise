"use client";

import { useEffect, useRef } from "react";

const RADIUS = 11;
/** Resting place relative to the pointer, so the ball never covers the target. */
const OFFSET = 20;
/** Share of the remaining distance covered each 60fps frame. */
const FOLLOW = 0.16;
const FRAME_MS = 1000 / 60;
const INTERACTIVE = "a, button";

/**
 * A football that rolls after the mouse pointer. Decorative only: the real
 * cursor stays, and touch and reduced-motion users never see the ball.
 */
export default function CursorBall() {
  const ballRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ball = ballRef.current;
    const allowed = window.matchMedia(
      "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)"
    );

    if (!ball) {
      return;
    }

    let x = 0;
    let y = 0;
    let targetX = 0;
    let targetY = 0;
    let angle = 0;
    let scale = 1;
    let targetScale = 1;
    let shown = false;
    let frame = 0;
    let lastTime = 0;

    const hide = () => {
      shown = false;
      ball.style.opacity = "0";
      cancelAnimationFrame(frame);
      frame = 0;
    };

    const roll = (time: number) => {
      const elapsed = Math.min(time - lastTime, 50);
      const follow = 1 - Math.pow(1 - FOLLOW, elapsed / FRAME_MS);
      lastTime = time;

      const dx = (targetX - x) * follow;
      const dy = (targetY - y) * follow;
      x += dx;
      y += dy;
      scale += (targetScale - scale) * follow;
      // Roll by the distance travelled, in the direction of travel.
      angle += (Math.hypot(dx, dy) / RADIUS) * (dx < 0 ? -1 : 1);

      ball.style.transform = `translate3d(${x - RADIUS}px, ${y - RADIUS}px, 0) rotate(${angle}rad) scale(${scale})`;

      const settled =
        Math.hypot(targetX - x, targetY - y) < 0.1 &&
        Math.abs(targetScale - scale) < 0.01;
      frame = settled ? 0 : requestAnimationFrame(roll);
    };

    const onMove = (event: PointerEvent) => {
      if (!allowed.matches || event.pointerType !== "mouse") {
        return;
      }

      targetX = event.clientX + OFFSET;
      targetY = event.clientY + OFFSET;
      targetScale =
        event.target instanceof Element && event.target.closest(INTERACTIVE)
          ? 1.5
          : 1;

      if (!shown) {
        shown = true;
        x = targetX;
        y = targetY;
        ball.style.opacity = "1";
      }

      if (!frame) {
        lastTime = performance.now();
        frame = requestAnimationFrame(roll);
      }
    };

    const onPreferenceChange = () => {
      if (!allowed.matches) {
        hide();
      }
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", hide);
    allowed.addEventListener("change", onPreferenceChange);

    return () => {
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", hide);
      allowed.removeEventListener("change", onPreferenceChange);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div
      ref={ballRef}
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-50 size-[22px] opacity-0 transition-opacity duration-200"
    >
      <svg viewBox="0 0 24 24" className="size-full">
        <circle
          cx="12"
          cy="12"
          r="11"
          className="fill-white stroke-ink stroke-[1.5]"
        />
        <path
          d="M12 7.5l4.3 3.1-1.6 5H9.3l-1.6-5z"
          className="fill-ink"
        />
        <path
          d="M12 7.5V2M16.3 10.6l5-1.7M14.7 15.6l3.2 4.5M9.3 15.6l-3.2 4.5M7.7 10.6l-5-1.7"
          className="fill-none stroke-ink stroke-[1.5]"
        />
      </svg>
    </div>
  );
}
