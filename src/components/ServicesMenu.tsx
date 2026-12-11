"use client";

import { useEffect, useId, useRef, useState } from "react";
import { selectService } from "@/lib/select-service";
import { SERVICES } from "@/lib/site";
import { ArrowIcon, ChevronDownIcon, ServiceIcon } from "./icons";
import { cx } from "./ui";

const CLOSE_DELAY_MS = 150;

/**
 * Desktop nav item: “Services” link plus a dropdown of every service.
 * Opens on hover (with a short close delay so the pointer can travel to the panel),
 * and via the chevron button for keyboard and touch users. Escape or moving focus
 * away closes it. Each service jumps to the estimate form with that service selected.
 */
export function ServicesDropdown({ linkClassName }: { linkClassName: string }) {
  const [open, setOpen] = useState(false);
  const closeTimer = useRef<number | undefined>(undefined);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const panelId = useId();

  useEffect(() => () => window.clearTimeout(closeTimer.current), []);

  const show = () => {
    window.clearTimeout(closeTimer.current);
    setOpen(true);
  };
  const hideSoon = () => {
    window.clearTimeout(closeTimer.current);
    closeTimer.current = window.setTimeout(() => setOpen(false), CLOSE_DELAY_MS);
  };

  return (
    <li
      className="relative flex items-center gap-1.5"
      onMouseEnter={show}
      onMouseLeave={hideSoon}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setOpen(false);
      }}
      onKeyDown={(e) => {
        if (e.key === "Escape" && open) {
          setOpen(false);
          buttonRef.current?.focus();
        }
      }}
    >
      <a href="#services" className={linkClassName}>
        Services
      </a>
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        aria-label={open ? "Hide services" : "Show services"}
        onClick={() => setOpen((value) => !value)}
        className="grid size-7 cursor-pointer place-items-center rounded-control text-ink transition-colors hover:bg-stone"
      >
        <ChevronDownIcon className={cx("size-4 transition-transform duration-200 ease-brand", open && "rotate-180")} />
      </button>

      {/* Anchored to the header's bottom edge, so the pointer never crosses a gap */}
      <div
        id={panelId}
        className={cx(
          "absolute top-full left-1/2 z-10 -translate-x-1/2 transition-[opacity,translate,visibility] duration-200 ease-brand",
          open ? "visible translate-y-0 opacity-100" : "pointer-events-none invisible -translate-y-1 opacity-0",
        )}
      >
        <div className="w-[320px] rounded-b-card border border-t-0 border-concrete bg-white p-2 shadow-[0_24px_40px_-24px_rgb(24_24_24/0.35)]">
          <ul>
            {SERVICES.map((service) => (
              <li key={service.name}>
                <a
                  href="#estimate"
                  onClick={() => {
                    selectService(service.name);
                    setOpen(false);
                  }}
                  className="group/item flex min-h-11 items-center gap-3 rounded-control px-3 py-2 text-[15px] font-medium text-ink transition-colors duration-150 hover:bg-stone focus-visible:bg-stone"
                >
                  <ServiceIcon
                    name={service.icon}
                    className="size-5 flex-none text-muted transition-colors duration-150 group-hover/item:text-accent"
                  />
                  {service.name}
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-1 border-t border-concrete pt-1">
            <a
              href="#services"
              onClick={() => setOpen(false)}
              className="group/all flex min-h-11 items-center justify-between rounded-control px-3 text-sm font-semibold text-accent transition-colors duration-150 hover:bg-accent-soft"
            >
              View all services
              <ArrowIcon className="size-4 transition-transform duration-300 ease-brand group-hover/all:translate-x-1 duration-200" />
            </a>
          </div>
        </div>
      </div>
    </li>
  );
}

/** Mobile/tablet menu item: “Services” link plus an expandable list of services. */
export function MobileServicesItem({ onNavigate }: { onNavigate: () => void }) {
  const [open, setOpen] = useState(false);
  const listId = useId();

  return (
    <li>
      <div className="flex items-center">
        <a
          href="#services"
          onClick={onNavigate}
          className="flex min-h-13 flex-1 items-center text-[17px] font-semibold text-ink transition-colors hover:text-accent"
        >
          Services
        </a>
        <button
          type="button"
          aria-expanded={open}
          aria-controls={listId}
          aria-label={open ? "Hide services" : "Show services"}
          onClick={() => setOpen((value) => !value)}
          className="grid size-11 cursor-pointer place-items-center rounded-control text-ink hover:bg-stone"
        >
          <ChevronDownIcon className={cx("size-5 transition-transform duration-200 ease-brand", open && "rotate-180")} />
        </button>
      </div>

      {/* Animates height with the grid-rows 0fr→1fr technique; inert keeps hidden links out of the tab order */}
      <div
        id={listId}
        inert={!open}
        className={cx(
          "grid transition-[grid-template-rows] duration-300 ease-brand",
          open ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
        )}
      >
        <ul className="min-h-0 overflow-hidden pb-1">
          {SERVICES.map((service) => (
            <li key={service.name}>
              <a
                href="#estimate"
                onClick={() => {
                  selectService(service.name);
                  onNavigate();
                }}
                className="flex min-h-11 items-center gap-3 border-l-2 border-concrete pl-4 text-[15px] font-medium text-muted transition-colors hover:border-accent hover:text-ink"
              >
                <ServiceIcon name={service.icon} className="size-5 flex-none" />
                {service.name}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </li>
  );
}
