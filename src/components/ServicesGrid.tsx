"use client";

import { useId, useRef, useState } from "react";
import { SERVICES } from "@/lib/site";
import { ChevronDownIcon } from "./icons";
import { ServiceCard } from "./ServiceCard";
import { buttonBase, buttonSecondary, cx, revealDelay } from "./ui";

/** Cards shown on phones while the list is collapsed. */
const MOBILE_VISIBLE = 3;

/**
 * Service cards. Phones show the first three plus a “View all services” button
 * that expands the rest in place (there are no service pages) and then reads
 * “See less” to collapse them again; tablets and up always show all six.
 */
export function ServicesGrid() {
  const [expanded, setExpanded] = useState(false);
  const listId = useId();
  const buttonRef = useRef<HTMLButtonElement>(null);

  function toggle() {
    const next = !expanded;
    setExpanded(next);
    if (!next) {
      // Collapsing removes three tall cards above the button, so the page would
      // jump into the next section. Bring the button (which keeps focus) back into view.
      requestAnimationFrame(() => buttonRef.current?.scrollIntoView({ block: "center" }));
    }
  }

  return (
    <>
      <ul
        id={listId}
        className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6 desk:mt-14 desk:grid-cols-3"
      >
        {SERVICES.map((service, i) => {
          const extra = i >= MOBILE_VISIBLE;
          return (
            <li
              key={service.name}
              data-reveal
              style={revealDelay((i % 3) * 90)}
              className={cx(
                extra && !expanded && "max-sm:hidden",
                // newly shown cards fade up (skipped under reduced motion)
                extra && expanded && "max-sm:motion-safe:animate-[service-in_500ms_var(--ease-brand)_both]",
              )}
            >
              <ServiceCard service={service} index={i} />
            </li>
          );
        })}
      </ul>

      <button
        ref={buttonRef}
        type="button"
        aria-controls={listId}
        aria-expanded={expanded}
        onClick={toggle}
        className={cx(buttonBase, buttonSecondary, "mt-6 h-12 w-full text-[15px] sm:hidden")}
      >
        {expanded ? "See less" : "View all services"}
        <ChevronDownIcon
          className={cx("size-[1.1em] transition-transform duration-200", expanded && "rotate-180")}
        />
      </button>
    </>
  );
}
