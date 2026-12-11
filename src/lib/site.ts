/**
 * Business details and page content shared across components.
 *
 * Copy rule: only state what the client has approved. No invented testimonials,
 * years in business, project counts, addresses, coverage towns, 24/7 claims,
 * certifications, awards, pricing or guarantees.
 *
 * Anything marked PLACEHOLDER must be replaced before the site is published.
 */

/** PLACEHOLDER — demonstration number (555 numbers are reserved for fiction). */
export const PHONE = {
  display: "(555) 024-0183",
  href: "tel:+15550240183",
} as const;

/** PLACEHOLDER — demonstration Google rating shown in the hero. */
export const GOOGLE_REVIEWS = {
  rating: "5.0",
  count: "120+",
} as const;

export const SERVICE_AREA = "South Carolina";

/**
 * `section` is the element that marks the link as active while it is mid-screen
 * (Home is active over the hero). Reviews points at the Google rating in the hero;
 * there is no testimonials section until the client supplies real reviews.
 */
export const NAV_LINKS: readonly { label: string; href: string; section?: string }[] = [
  { label: "Home", href: "#top", section: "#home" },
  { label: "Services", href: "#services", section: "#services" },
  { label: "About Us", href: "#about", section: "#about" },
  { label: "Reviews", href: "#reviews" },
  { label: "Contact", href: "#contact", section: "#contact" },
];

export type ServiceIconName = "repair" | "newSystem" | "drain" | "aerobic" | "pump" | "lid";

export type Service = {
  name: string;
  /** One-sentence description, shown on the service card. */
  summary: string;
  icon: ServiceIconName;
};

export const SERVICES: readonly Service[] = [
  {
    name: "Septic Repair",
    summary: "Diagnose and repair septic system problems to restore proper functionality.",
    icon: "repair",
  },
  {
    name: "New Septic Systems",
    summary: "Professional installation of new septic systems tailored to your property’s needs.",
    icon: "newSystem",
  },
  {
    name: "Drain Fields",
    summary: "Drain field installation, repair, and replacement solutions.",
    icon: "drain",
  },
  {
    name: "Aerobic Systems",
    summary: "Installation and servicing of aerobic wastewater treatment systems.",
    icon: "aerobic",
  },
  {
    name: "Pumps & Lift Stations",
    summary: "Installation and repair of septic pumps and lift station systems.",
    icon: "pump",
  },
  {
    name: "Risers & Lids",
    summary: "Installation and replacement of septic risers and access lids.",
    icon: "lid",
  },
];

/** Extra option in the estimate form's service list. */
export const SERVICE_OTHER = "Not Sure / Other";

export const TRUST_POINTS = [
  { label: "Licensed & Insured", icon: "shield" },
  { label: "Locally Owned & Operated", icon: "pin" },
  { label: "Fast, Reliable Response", icon: "clock" },
] as const;

export const ABOUT_POINTS = [
  "Licensed and insured",
  "Local South Carolina service",
  "Professional workmanship",
  "Fast response",
] as const;

/** Proposed website copy — subject to client confirmation. */
export const PROCESS_STEPS = [
  { title: "Contact Us", text: "Call our team or submit an estimate request." },
  { title: "Assess Your Needs", text: "We evaluate your septic system and discuss the appropriate solution." },
  { title: "Get the Job Done", text: "Our team completes the agreed septic service." },
] as const;

/** Fired by a service link so the estimate form can pre-select that service. */
export const SELECT_SERVICE_EVENT = "cs:select-service";
