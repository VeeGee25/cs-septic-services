import type { ServiceIconName } from "./site";

/**
 * All photography in one place. To replace a photo, drop a new file into
 * /public/images and update `src` (and the intrinsic width/height) here.
 * Every photo renders with object-fit: cover, so it is never stretched.
 *
 * The hero is the company's own photo. The About photo is a supplied job-site
 * photo; it shows other companies' branding (equipment, vests), so swap in a
 * CS crew photo when one is available.
 */
export type Photo = { src: string; width: number; height: number; alt: string };

export const IMAGES = {
  hero: {
    src: "/images/SC Truck.jpg",
    width: 4261,
    height: 2273,
    alt: "CS Septic & Services tanker truck driving along a gravel road past open fields and trees",
  },
  about: {
    src: "/images/about-crew-excavation.jpg",
    width: 3000,
    height: 2000,
    alt: "Crew in hard hats and safety vests watching an excavator load soil into a dump truck outside a home",
  },
} as const satisfies Record<string, Photo>;

/**
 * Service-card photos (4:3 works best). Until a service has a real photo, its card
 * shows a blueprint-style panel with the service's line drawing instead — add
 * entries here as job-site photos become available, e.g.
 *
 *   drain: { src: "/images/services/drain-field.jpg", width: 1600, height: 1200,
 *            alt: "Crew laying gravel and pipe in a new drain field trench" },
 */
export const SERVICE_PHOTOS: Partial<Record<ServiceIconName, Photo>> = {
  repair: {
    src: "/images/services/septic-repair.jpg",
    width: 4240,
    height: 2832,
    alt: "Track loader pouring concrete into a backyard trench while a worker guides it with a shovel",
  },
  newSystem: {
    src: "/images/services/new-septic-system.jpg",
    width: 6000,
    height: 3985,
    alt: "Mini excavator and tracked dumper beside a freshly dug excavation in a residential garden",
  },
  // Only 848 × 300 — replace with a larger photo (≥ 1600px wide) when available.
  drain: {
    src: "/images/services/drain-field.png",
    width: 848,
    height: 300,
    alt: "New drain field under construction: rows of perforated pipe laid on gravel beds in an excavated trench",
  },
  // Only 739 × 415 — replace with a larger photo (≥ 1600px wide) when available.
  aerobic: {
    src: "/images/services/aerobic-system.jpg",
    width: 739,
    height: 415,
    alt: "Aerobic treatment tanks being installed, with green access risers and connecting pipes in freshly dug soil",
  },
  // Only 500 × 375 — replace with a larger photo (≥ 1600px wide) when available.
  pump: {
    src: "/images/services/pump-station.jpg",
    width: 500,
    height: 375,
    alt: "Concrete pump station chamber with a metal access hatch and vent pipe on a grassy lot",
  },
  // 1080 × 607 — fine on desktop; a larger photo would be sharper on phones.
  lid: {
    src: "/images/services/risers-lids.jpg",
    width: 1080,
    height: 607,
    alt: "Green septic access lids on concrete risers set into a lawn, beside a white inspection pipe",
  },
};

/**
 * Logo artwork (transparent PNGs, 720 × 343). `width`/`height` are the largest
 * size it renders at so Next serves a right-sized file; the aspect ratio must
 * match the artwork. The logo is never recoloured — only these two files are used.
 */
export const LOGOS = {
  /** Black/grey artwork for light backgrounds. */
  dark: { src: "/logo/cs-logo-dark.png", width: 168, height: 80 },
  /** White artwork for dark backgrounds. */
  light: { src: "/logo/cs-logo-light.png", width: 168, height: 80 },
} as const;
