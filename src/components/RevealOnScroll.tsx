"use client";

import { useEffect } from "react";

/** How far into the screen an element must come before it fades in (fraction of screen height). */
const TRIGGER = 0.92;

/**
 * Fades `[data-reveal]` elements in as they enter the screen (styles in globals.css).
 *
 * Only elements that start below the fold are hidden, and only after the page is
 * interactive, so content on screen at load never flickers and the page is fully
 * visible without JavaScript. On every scroll frame, anything that has reached the
 * trigger line — including anything a fast fling or an anchor jump skipped past —
 * is revealed, so nothing can stay hidden. Each element fades in once. Skipped
 * entirely for people who prefer reduced motion.
 */
export function RevealOnScroll() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let pending = [...document.querySelectorAll<HTMLElement>("[data-reveal]")].filter(
      (el) => el.getBoundingClientRect().top > window.innerHeight,
    );
    if (pending.length === 0) return;
    pending.forEach((el) => el.classList.add("reveal-pending"));

    let frame = 0;
    const check = () => {
      frame = 0;
      const line = window.innerHeight * TRIGGER;
      pending = pending.filter((el) => {
        if (el.getBoundingClientRect().top >= line) return true;
        el.classList.remove("reveal-pending");
        return false;
      });
      if (pending.length === 0) stop();
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(check);
    };
    const stop = () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    return () => {
      stop();
      cancelAnimationFrame(frame);
      pending.forEach((el) => el.classList.remove("reveal-pending"));
    };
  }, []);

  return null;
}
