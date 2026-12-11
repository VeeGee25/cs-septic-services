import { ButtonArrow, buttonBase, buttonLg, buttonSecondaryDark, CallButton, cx } from "./ui";

/** Closing call to action on charcoal: call first, estimate second. */
export function FinalCta() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="on-dark bg-ink">
      <div data-reveal className="shell grid grid-cols-1 items-end gap-8 py-16 sm:py-20 desk:grid-cols-[1fr_auto] desk:gap-16 desk:py-24">
        <div>
          <h2 id="contact-title" className="font-display text-h2 font-extrabold text-white">
            Septic Problems? We’re Here to Help.
          </h2>
          <p className="mt-4 text-lead text-mist">Contact your local septic service professionals today.</p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row">
          <CallButton />
          <a href="#estimate" className={cx(buttonBase, buttonSecondaryDark, buttonLg)}>
            Get an Estimate
            <ButtonArrow />
          </a>
        </div>
      </div>
    </section>
  );
}
