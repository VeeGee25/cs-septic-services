import type { CSSProperties } from "react";
import { PROCESS_STEPS } from "@/lib/site";
import { revealDelay, SectionHeading } from "./ui";

/**
 * Three numbered steps along a shared rule. Proposed copy — confirm with the client.
 *
 * The steps light up in turn: a step's number turns orange while the line above it
 * fills orange left to right over 5s, then the next step takes over, looping.
 * Timing lives in globals.css (.process-step); `--step` sets each one's start.
 */
export function Process() {
  return (
    <section id="process" aria-labelledby="process-title" className="section-y bg-white">
      <div className="shell">
        <SectionHeading id="process-title" eyebrow="How it works" title="Getting septic service is simple" />

        <ol className="mt-10 grid grid-cols-1 gap-x-8 sm:grid-cols-3 desk:mt-14 desk:gap-x-10">
          {PROCESS_STEPS.map((step, i) => (
            <li
              key={step.title}
              data-reveal
              style={{ ...revealDelay(i * 110), "--step": i } as CSSProperties}
              className="process-step relative border-t-2 border-concrete pt-6 pb-10 sm:pb-0"
            >
              <span aria-hidden className="process-line absolute -top-0.5 left-0 h-0.5 w-full origin-left scale-x-0 bg-accent" />
              <span aria-hidden className="process-number block font-display text-[4.5rem] leading-none font-extrabold text-ink">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-4 font-display text-h3 font-bold text-ink">
                <span className="sr-only">Step {i + 1}: </span>
                {step.title}
              </h3>
              <p className="mt-2.5 max-w-[36ch] text-base leading-relaxed text-muted">{step.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
