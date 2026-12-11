import { cacheLife } from "next/cache";
import type { ReactNode } from "react";
import { NAV_LINKS, PHONE, SERVICE_AREA, SERVICES } from "@/lib/site";
import { FooterServiceLink } from "./FooterServiceLink";
import { PhoneIcon } from "./icons";
import { Logo } from "./Logo";

async function getCurrentYear() {
  "use cache";
  cacheLife("max");
  return new Date().getFullYear();
}

const linkClass = "text-[15px] text-mist transition-colors duration-200 hover:text-white";

function Column({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div>
      <h2 className="font-display text-lg leading-none font-bold text-white">{title}</h2>
      <div className="mt-5">{children}</div>
    </div>
  );
}

export async function Footer() {
  const year = await getCurrentYear();

  return (
    <footer aria-labelledby="footer-title" className="on-dark border-t border-ink-2 bg-ink pb-[calc(env(safe-area-inset-bottom)+5rem)] desk:pb-0">
      <h2 id="footer-title" className="sr-only">CS Septic &amp; Services</h2>

      <div data-reveal className="shell grid grid-cols-1 gap-12 py-14 sm:grid-cols-2 sm:py-20 desk:grid-cols-[1.4fr_1fr_1.1fr_1.1fr] desk:gap-10">
        <div className="sm:col-span-2 desk:col-span-1">
          <Logo tone="light" label="CS Septic & Services — back to top" className="h-16 sm:h-[72px]" />
          <p className="mt-6 max-w-[34ch] text-[15px] leading-relaxed text-mist">
            Septic repairs, new system installations, drain fields, aerobic systems, pumps, lift stations, risers
            and lids for homeowners across {SERVICE_AREA}.
          </p>
          <a
            href={PHONE.href}
            className="mt-4 inline-flex items-center gap-2.5 font-display text-[2rem] leading-none font-bold whitespace-nowrap text-white transition-colors duration-200 hover:text-white/80"
          >
            <PhoneIcon className="size-6 flex-none text-accent" />
            {PHONE.display}
          </a>
        </div>

        <Column title="Navigation">
          <ul className="grid gap-3">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a href={link.href} className={linkClass}>{link.label}</a>
              </li>
            ))}
          </ul>
        </Column>

        <Column title="Services">
          <ul className="grid gap-3">
            {SERVICES.map((service) => (
              <li key={service.name}>
                <FooterServiceLink name={service.name} className={linkClass} />
              </li>
            ))}
          </ul>
        </Column>

        <Column title="Contact">
          <dl className="grid gap-5 text-[15px]">
            <div>
              <dt className="text-mist">Phone</dt>
              <dd className="mt-1">
                <a href={PHONE.href} className="font-semibold text-white hover:underline hover:underline-offset-4">
                  {PHONE.display}
                </a>
              </dd>
            </div>
            <div>
              <dt className="text-mist">Service area</dt>
              <dd className="mt-1 font-semibold text-white">{SERVICE_AREA}</dd>
            </div>
            <div>
              <dt className="text-mist">Estimates</dt>
              <dd className="mt-1">
                <a href="#estimate" className="font-semibold text-white hover:underline hover:underline-offset-4">
                  Get an estimate
                </a>
              </dd>
            </div>
          </dl>
        </Column>
      </div>

      <div className="border-t border-ink-2">
        <p className="shell py-6 text-sm text-mist">
          © {year} CS Septic &amp; Services · Proudly serving {SERVICE_AREA}
        </p>
      </div>
    </footer>
  );
}
