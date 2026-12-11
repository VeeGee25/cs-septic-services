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
export const SERVICE_PHOTOS: Partial<Record<ServiceIconName, Photo>> = {};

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
