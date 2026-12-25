"use client";

import { useEffect, useRef, useState } from "react";

interface ProjectVideoProps {
  src: string;
  /** Used for the pause button's label. */
  title: string;
}

/** Start loading a little before the card reaches the screen. */
const LOAD_MARGIN = "300px 0px";

/**
 * A short silent clip laid over the project's screenshot. It loads only when
 * the card comes near the screen and plays only while it is on screen. People
 * who ask for less motion, or have data saver on, keep the screenshot.
 */
export default function ProjectVideo({ src, title }: ProjectVideoProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [allowed, setAllowed] = useState(false);
  const [near, setNear] = useState(false);
  const [showing, setShowing] = useState(false);
  const [paused, setPaused] = useState(false);
  const pausedRef = useRef(false);

  useEffect(() => {
    const still = window.matchMedia("(prefers-reduced-motion: reduce)");
    const connection = (
      navigator as Navigator & { connection?: { saveData?: boolean } }
    ).connection;
    const update = () => setAllowed(!still.matches && !connection?.saveData);
    update();
    still.addEventListener("change", update);
    return () => still.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!allowed || !video) {
      return;
    }

    const loader = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setNear(true);
          loader.disconnect();
        }
      },
      { rootMargin: LOAD_MARGIN }
    );
    const player = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !pausedRef.current) {
          video.play().catch(() => {});
        } else {
          video.pause();
        }
      },
      { threshold: 0.35 }
    );

    loader.observe(video);
    player.observe(video);
    return () => {
      loader.disconnect();
      player.disconnect();
    };
  }, [allowed]);

  if (!allowed) {
    return null;
  }

  const toggle = () => {
    const video = videoRef.current;
    if (!video) {
      return;
    }
    pausedRef.current = !pausedRef.current;
    setPaused(pausedRef.current);
    if (pausedRef.current) {
      video.pause();
    } else {
      video.play().catch(() => {});
    }
  };

  return (
    <>
      <video
        ref={videoRef}
        src={near ? src : undefined}
        muted
        loop
        playsInline
        preload="none"
        aria-hidden="true"
        onPlaying={() => setShowing(true)}
        className={`absolute inset-0 h-full w-full object-cover object-top transition-opacity duration-500 ${
          showing ? "opacity-100" : "opacity-0"
        }`}
      />
      {showing && (
        <button
          type="button"
          onClick={toggle}
          aria-label={`${paused ? "Play" : "Pause"} video of ${title}`}
          className="absolute bottom-2 right-2 flex size-9 cursor-pointer items-center justify-center border-2 border-ink bg-chalk/90 text-ink hover:bg-card"
        >
          <svg aria-hidden="true" viewBox="0 0 24 24" className="size-4 fill-current">
            {paused ? (
              <path d="M7 4l13 8-13 8z" />
            ) : (
              <path d="M6 4h4v16H6zM14 4h4v16h-4z" />
            )}
          </svg>
        </button>
      )}
    </>
  );
}
