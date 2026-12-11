"use client";

import { useEffect, useState } from "react";
import { PHONE } from "@/lib/site";
import { PhoneIcon } from "./icons";
import { cx } from "./ui";

/** Form regions the button must never cover. */
const FORMS = ["#booking form", "#estimate form"];
/** Space the button occupies at the bottom-right corner (size + offset + a little margin). */
const ZONE = 96;

/** True while a form overlaps the bottom-right corner, where the button sits. */
function useFormUnderButton() {
  const [covered, setCovered] = useState(false);
  useEffect(() => {
    let frame = 0;
    const check = () => {
      frame = 0;
      const top = window.innerHeight - ZONE;
      const left = window.innerWidth - ZONE;
      setCovered(
        FORMS.some((selector) => {
          const r = document.querySelector(selector)?.getBoundingClientRect();
          return !!r && r.bottom > top && r.top < window.innerHeight && r.right > left;
        }),
      );
    };
    const onChange = () => {
      if (!frame) frame = requestAnimationFrame(check);
    };
    check();
    window.addEventListener("scroll", onChange, { passive: true });
    window.addEventListener("resize", onChange);
    return () => {
      window.removeEventListener("scroll", onChange);
      window.removeEventListener("resize", onChange);
      cancelAnimationFrame(frame);
    };
  }, []);
  return covered;
}

/**
 * Phones and tablets: round orange call button pinned to the bottom-right corner.
 * Steps aside while a form passes underneath it, so it never covers form controls.
 * Hidden from desktop up, where the info bar shows the phone number.
 */
export function FloatingCallButton() {
  const hidden = useFormUnderButton();

  return (
    <a
      href={PHONE.href}
      aria-label={`Call ${PHONE.display}`}
      inert={hidden}
      className={cx(
        "fixed right-[max(16px,env(safe-area-inset-right))] bottom-[max(16px,env(safe-area-inset-bottom))] z-40 grid size-14 place-items-center rounded-full bg-accent text-white shadow-[0_10px_24px_-8px_rgb(24_24_24/0.55)] desk:hidden",
        "transition-[background-color,scale,opacity] duration-200 ease-brand hover:bg-accent-hover active:scale-95",
        hidden ? "pointer-events-none scale-75 opacity-0" : "scale-100 opacity-100",
      )}
    >
      <PhoneIcon className="size-6" />
    </a>
  );
}
