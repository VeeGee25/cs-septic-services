import Image from "next/image";
import { IMAGES } from "@/lib/images";
import { GoogleReviewsBadge } from "./GoogleReviewsBadge";
import { ButtonArrow, buttonBase, buttonLg, buttonPrimary, CallButton, cx, Eyebrow } from "./ui";

/**
 * Hero: fills the first screen below the info bar and header. Full-bleed job-site
 * photo under a charcoal overlay (heavier where the copy sits), bold condensed
 * headline, orange primary action, outlined call action, and the Google rating badge
 * (top-right on wide screens, above the copy on smaller ones).
 * Bottom padding leaves room for the booking bar that overlaps the hero's lower edge.
 */
export function Hero() {
  return (
    <section
      id="home"
      aria-labelledby="hero-title"
      className="on-dark min-h-hero relative isolate flex flex-col justify-end overflow-hidden bg-ink pt-16 pb-[calc(3rem+var(--booking-overlap))] sm:pb-[calc(4rem+var(--booking-overlap))] desk:justify-center desk:pt-20 desk:pb-[calc(5rem+var(--booking-overlap))]"
    >
      <div className="absolute inset-0 -z-10">
        <Image
          src={IMAGES.hero.src}
          alt={IMAGES.hero.alt}
          fill
          preload
          fetchPriority="high"
          sizes="100vw"
          className="object-cover object-[58%_center] sm:object-[74%_center] desk:object-[center_60%]"
        />
        {/* Phones/tablets: copy sits at the bottom, so the overlay deepens downwards */}
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgb(24_24_24/0.35)_0%,rgb(24_24_24/0.6)_35%,rgb(24_24_24/0.94)_100%)] desk:hidden" />
        {/* Desktop: copy sits on the left, so the overlay deepens towards it */}
        <div className="absolute inset-0 hidden bg-[linear-gradient(90deg,rgb(24_24_24/0.93)_0%,rgb(24_24_24/0.84)_45%,rgb(24_24_24/0.4)_75%,rgb(24_24_24/0.2)_100%)] desk:block" />
      </div>

      {/* Below 1181px the badge sits above the copy; from 1181px it sits top-right, level with the eyebrow */}
      <div className="shell flex flex-col gap-6 wide:flex-row wide:items-start wide:justify-between wide:gap-10">
        <div className="max-w-[42rem] desk:max-w-none">
          <Eyebrow tone="dark">Local South Carolina septic experts</Eyebrow>

          <h1 id="hero-title" className="mt-5 font-display text-display font-extrabold text-white">
            {/* Highlights use the bright orange made for dark backgrounds (6.3:1 on charcoal) */}
            <span className="desk:whitespace-nowrap">
              Reliable Septic <span className="text-accent-bright">Solutions</span>.
            </span>
            <br />
            <span className="text-white/75 desk:whitespace-nowrap">
              Done Right the <span className="text-accent-bright">First</span> Time.
            </span>
          </h1>

          <p className="mt-5 max-w-[48ch] text-lead text-white/85 sm:mt-6">
            From septic repairs to complete system installations, CS Septic &amp; Services provides dependable septic
            solutions for South Carolina homeowners.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <a href="#estimate" className={cx(buttonBase, buttonPrimary, buttonLg)}>
              Get a Free Estimate
              <ButtonArrow />
            </a>
            <CallButton variant="secondary-dark" />
          </div>
        </div>
        {/* After the headline in reading order; shown first on smaller screens */}
        <GoogleReviewsBadge className="order-first self-start wide:order-none wide:flex-none" />
      </div>
    </section>
  );
}
