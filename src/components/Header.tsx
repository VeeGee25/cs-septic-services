"use client";

import { useEffect, useRef, useState } from "react";
import { NAV_LINKS, PHONE } from "@/lib/site";
import { useHideOnScrollDown, useScrolledPast } from "./hooks";
import { Logo } from "./Logo";
import { MobileServicesItem, ServicesDropdown } from "./ServicesMenu";
import { PhoneIcon } from "./icons";
import { ButtonArrow, buttonBase, buttonPrimary, buttonSecondary, cx } from "./ui";

/** Selector of the observed section currently in the middle of the viewport. */
function useActiveSection(selectors: readonly string[]) {
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    const sections = selectors
      .map((href) => document.querySelector<HTMLElement>(href))
      .filter((el): el is HTMLElement => el !== null);

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(`#${entry.target.id}`);
        }
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [selectors]);

  return active;
}

const NAV_SECTIONS = NAV_LINKS.flatMap((link) => (link.section ? [link.section] : []));
/** The nav item that carries the services dropdown. */
const SERVICES_HREF = "#services";

/** Desktop nav link: charcoal text, orange underline when hovered or active. */
export function navLinkClass(isActive: boolean) {
  return cx(
    "relative flex h-full items-center text-[15px] font-medium text-ink transition-colors duration-200",
    "after:absolute after:inset-x-0 after:bottom-0 after:h-[3px] after:origin-left after:bg-accent after:transition-transform after:duration-300 after:ease-brand",
    isActive ? "after:scale-x-100" : "after:scale-x-0 hover:after:scale-x-100",
  );
}

/**
 * Sticky white header. On desktop it always stays visible. On phones and tablets it
 * hides while scrolling down (more room for content) and returns on any scroll up.
 */
export function Header() {
  const scrolled = useScrolledPast(40);
  // Phones/tablets: slide the header away while scrolling down, back on scroll up.
  // Offset = info bar + header, so it never hides while still in its natural place.
  const scrollingDown = useHideOnScrollDown(120);
  const activeSection = useActiveSection(NAV_SECTIONS);
  const isActive = (link: (typeof NAV_LINKS)[number]) => !!link.section && link.section === activeSection;
  const [menuOpen, setMenuOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const headerHidden = scrollingDown && !menuOpen;

  // Close the mobile menu on Escape or a click outside the header.
  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMenuOpen(false);
    const onClick = (e: MouseEvent) => {
      if (!headerRef.current?.contains(e.target as Node)) setMenuOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("click", onClick);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("click", onClick);
    };
  }, [menuOpen]);

  return (
    <header
      ref={headerRef}
      className={cx(
        "sticky top-0 z-50 h-(--header-h) border-b border-concrete bg-white transition-[box-shadow,translate] duration-300 ease-brand",
        (scrolled || menuOpen) && "shadow-[0_6px_20px_-12px_rgb(24_24_24/0.25)]",
        // never hidden on desktop, or while the mobile menu is open
        headerHidden && "max-desk:-translate-y-full max-desk:shadow-none",
      )}
    >
      <div className="shell flex h-full items-center gap-3 sm:gap-5 desk:gap-8">
        <Logo label="CS Septic & Services — home" eager tone="dark" className="h-10 sm:h-11 desk:h-12" />

        {/* Desktop navigation */}
        <nav aria-label="Primary" className="ml-auto hidden h-full desk:block">
          <ul className="flex h-full items-stretch gap-[clamp(24px,2.8vw,40px)]">
            {NAV_LINKS.map((link) =>
              link.href === SERVICES_HREF ? (
                <ServicesDropdown key={link.href} linkClassName={navLinkClass(isActive(link))} />
              ) : (
                <li key={link.href} className="flex">
                  <a
                    href={link.href}
                    aria-current={isActive(link) ? "location" : undefined}
                    className={navLinkClass(isActive(link))}
                  >
                    {link.label}
                  </a>
                </li>
              ),
            )}
          </ul>
        </nav>

        <a
          href="#estimate"
          className={cx(
            buttonBase,
            buttonPrimary,
            "ml-auto h-11 px-4 text-sm max-[359px]:hidden sm:px-5 sm:text-[15px] desk:ml-0 desk:h-12",
          )}
        >
          Get an Estimate
          <ButtonArrow className="max-sm:hidden" />
        </a>

        {/* Mobile / tablet menu toggle */}
        <button
          type="button"
          aria-expanded={menuOpen}
          aria-controls="mobile-nav"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          onClick={() => setMenuOpen((open) => !open)}
          className="flex size-11 flex-none cursor-pointer max-[359px]:ml-auto flex-col justify-center gap-[5px] rounded-button border-[1.5px] border-ink px-[11px] transition-colors hover:bg-stone desk:hidden"
        >
          <span className={cx("h-0.5 bg-ink transition-transform duration-300", menuOpen && "translate-y-[7px] rotate-45")} />
          <span className={cx("h-0.5 bg-ink transition-opacity duration-200", menuOpen && "opacity-0")} />
          <span className={cx("h-0.5 bg-ink transition-transform duration-300", menuOpen && "-translate-y-[7px] -rotate-45")} />
        </button>
      </div>

      {/* Mobile / tablet menu panel — drops down full-width under the header */}
      <nav
        id="mobile-nav"
        aria-label="Mobile"
        inert={!menuOpen}
        className={cx(
          "absolute inset-x-0 top-full max-h-[calc(100svh-var(--header-h))] overflow-y-auto overscroll-contain border-b border-concrete bg-white shadow-[0_24px_40px_-24px_rgb(24_24_24/0.35)] desk:hidden",
          "transition-[opacity,translate,visibility] duration-200 ease-brand",
          menuOpen ? "visible translate-y-0 opacity-100" : "invisible -translate-y-2 opacity-0",
        )}
      >
        <div className="shell py-3">
          <ul className="divide-y divide-concrete">
            {NAV_LINKS.map((link) =>
              link.href === SERVICES_HREF ? (
                <MobileServicesItem key={link.href} onNavigate={() => setMenuOpen(false)} />
              ) : (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={() => setMenuOpen(false)}
                    className={cx(
                      "flex min-h-13 items-center text-[17px] font-semibold text-ink transition-colors hover:text-accent",
                      isActive(link) && "text-accent",
                    )}
                  >
                    {link.label}
                  </a>
                </li>
              ),
            )}
          </ul>
          <div className="mt-3 mb-2 grid gap-3 sm:grid-cols-2">
            <a
              href="#estimate"
              onClick={() => setMenuOpen(false)}
              className={cx(buttonBase, buttonPrimary, "h-13 w-full text-base")}
            >
              Get an Estimate
              <ButtonArrow />
            </a>
            <a href={PHONE.href} className={cx(buttonBase, buttonSecondary, "h-13 w-full text-base")}>
              <PhoneIcon className="size-[1.1em]" />
              Call {PHONE.display}
            </a>
          </div>
        </div>
      </nav>
    </header>
  );
}
