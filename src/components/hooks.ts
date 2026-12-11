"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";

function subscribeToScroll(onChange: () => void) {
  window.addEventListener("scroll", onChange, { passive: true });
  window.addEventListener("resize", onChange);
  return () => {
    window.removeEventListener("scroll", onChange);
    window.removeEventListener("resize", onChange);
  };
}

/**
 * True once the page has scrolled past `threshold` pixels. Pass a function to
 * measure against the viewport, e.g. `(vh) => vh * 0.8`. False during SSR.
 */
export function useScrolledPast(threshold: number | ((viewportHeight: number) => number)) {
  return useSyncExternalStore(
    subscribeToScroll,
    () => window.scrollY > (typeof threshold === "number" ? threshold : threshold(window.innerHeight)),
    () => false,
  );
}

/**
 * True while the user is scrolling down past `offset` pixels; false when they scroll
 * up or are near the top. Ignores movements smaller than `tolerance` (touch jitter,
 * iOS bounce) so the bar doesn't flicker.
 */
export function useHideOnScrollDown(offset: number, tolerance = 8) {
  const [hidden, setHidden] = useState(false);
  const lastY = useRef(0);

  useEffect(() => {
    lastY.current = window.scrollY;
    let frame = 0;
    const update = () => {
      frame = 0;
      const y = window.scrollY;
      const delta = y - lastY.current;
      if (y <= offset) setHidden(false);
      else if (delta > tolerance) setHidden(true);
      else if (delta < -tolerance) setHidden(false);
      else return; // keep the reference point until the move is big enough
      lastY.current = y;
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
    };
  }, [offset, tolerance]);

  return hidden;
}
