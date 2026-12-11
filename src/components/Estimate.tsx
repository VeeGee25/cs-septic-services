import { PHONE, SERVICE_AREA } from "@/lib/site";
import { EstimateForm } from "./EstimateForm";
import { PhoneIcon, PinIcon, ShieldIcon } from "./icons";
import { Eyebrow, revealDelay } from "./ui";

/** Estimate request: reassurance and direct contact on the left, the form on the right. */
export function Estimate() {
  return (
    <section id="estimate" aria-labelledby="estimate-title" className="section-y bg-paper">
      <div className="shell grid grid-cols-1 gap-10 desk:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] desk:gap-16 wide:gap-24">
        <div data-reveal className="desk:pt-4">
          <Eyebrow>Let’s get to work</Eyebrow>
          <h2 id="estimate-title" className="mt-4 font-display text-h2 font-bold text-ink">
            Need Septic Service?
            <br />
            Request Your Estimate Today.
          </h2>
          <p className="mt-5 max-w-[46ch] text-lead text-muted">
            Tell us what’s going on with your system and we’ll follow up about your estimate. Prefer to talk it
            through? Give us a call.
          </p>

          <a href={PHONE.href} className="group mt-8 inline-flex items-center gap-4">
            <span className="grid size-12 flex-none place-items-center rounded-button bg-ink text-white transition-colors duration-200 group-hover:bg-accent">
              <PhoneIcon className="size-5" />
            </span>
            <span>
              <span className="block text-sm font-semibold text-muted">Call us directly</span>
              <span className="block font-display text-[2rem] leading-none font-bold text-ink transition-colors duration-200 group-hover:text-accent">
                {PHONE.display}
              </span>
            </span>
          </a>

          <ul className="mt-8 grid gap-4 border-t border-concrete pt-8">
            <li className="flex items-start gap-3">
              <ShieldIcon className="mt-0.5 size-6 flex-none text-accent" />
              <span>
                <span className="block font-semibold text-ink">Licensed &amp; Insured</span>
                <span className="text-[15px] text-muted">Professional septic work you can rely on.</span>
              </span>
            </li>
            <li className="flex items-start gap-3">
              <PinIcon className="mt-0.5 size-6 flex-none text-accent" />
              <span>
                <span className="block font-semibold text-ink">Local {SERVICE_AREA} service</span>
                <span className="text-[15px] text-muted">Serving homeowners across our {SERVICE_AREA} service area.</span>
              </span>
            </li>
          </ul>
        </div>

        <div data-reveal style={revealDelay(120)} className="rounded-card border border-concrete bg-white p-5 shadow-[0_16px_40px_-28px_rgb(24_24_24/0.35)] sm:p-8 desk:p-10">
          <EstimateForm />
        </div>
      </div>
    </section>
  );
}
