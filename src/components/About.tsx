import Image from "next/image";
import { IMAGES } from "@/lib/images";
import { ABOUT_POINTS, PHONE } from "@/lib/site";
import { CheckIcon, PhoneIcon } from "./icons";
import { Eyebrow, revealDelay } from "./ui";

/** About the company: photo + copy, approved highlights and a direct phone line. */
export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="section-y border-y border-concrete bg-stone">
      <div className="shell grid grid-cols-1 items-center gap-10 desk:grid-cols-[minmax(0,6fr)_minmax(0,5fr)] desk:gap-16 wide:gap-24">
        <figure data-reveal className="relative aspect-[4/3] overflow-hidden rounded-card bg-concrete sm:aspect-[16/10] desk:aspect-[6/5]">
          <Image
            src={IMAGES.about.src}
            alt={IMAGES.about.alt}
            fill
            sizes="(min-width: 961px) 55vw, 100vw"
            className="object-cover object-[55%_center]"
          />
        </figure>

        <div data-reveal style={revealDelay(120)}>
          <Eyebrow>Your local septic professionals</Eyebrow>
          <h2 id="about-title" className="mt-4 font-display text-h2 font-bold text-ink">
            Local Expertise. Dependable Service.
          </h2>
          <p className="mt-5 max-w-[56ch] text-lead text-muted">
            CS Septic &amp; Services provides dependable septic solutions for homeowners throughout its South Carolina
            service area. From repairs to new system installations, the company is committed to professional
            workmanship and reliable service.
          </p>

          <ul className="mt-8 grid grid-cols-1 gap-x-8 gap-y-3 sm:grid-cols-2">
            {ABOUT_POINTS.map((point) => (
              <li key={point} className="flex items-center gap-3 text-base font-semibold text-ink">
                <CheckIcon className="size-5 flex-none text-accent" />
                {point}
              </li>
            ))}
          </ul>

          <a
            href={PHONE.href}
            className="group mt-10 flex items-center gap-4 border-t border-ink/15 pt-6"
          >
            <span className="grid size-12 flex-none place-items-center rounded-button bg-accent text-white transition-colors duration-200 group-hover:bg-accent-hover">
              <PhoneIcon className="size-5" />
            </span>
            <span>
              <span className="block text-sm font-semibold text-muted">Talk to Our Team</span>
              <span className="block font-display text-[2rem] leading-none font-bold text-ink transition-colors duration-200 group-hover:text-accent">
                {PHONE.display}
              </span>
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
