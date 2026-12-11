import type { ReactNode, SVGProps } from "react";
import type { ServiceIconName } from "@/lib/site";

type IconProps = SVGProps<SVGSVGElement>;

const base = { viewBox: "0 0 24 24", "aria-hidden": true, focusable: false } as const;

/* ---------- UI icons ---------- */

export function PhoneIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path
        fill="currentColor"
        d="M6.62 10.79a15.05 15.05 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.02-.24 11.4 11.4 0 0 0 3.57.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1.02z"
      />
    </svg>
  );
}

export function ArrowIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

export function ChevronDownIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" d="m6 9 6 6 6-6" />
    </svg>
  );
}

export function CheckIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" d="m4.5 12.5 5 5 10-11" />
    </svg>
  );
}

/* ---------- Reviews ---------- */

export function StarIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path fill="currentColor" d="M12 2.4l2.95 6.07 6.65.86-4.88 4.6 1.24 6.6L12 17.3l-5.96 3.23 1.24-6.6-4.88-4.6 6.65-.86z" />
    </svg>
  );
}

/** Google “G” mark, in its official colours. */
export function GoogleIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 48 48" aria-hidden focusable={false} {...props}>
      <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z" />
      <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z" />
      <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z" />
      <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z" />
    </svg>
  );
}

/* ---------- Trust icons (line style, matches the service icons) ---------- */

const trustLine = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.75,
  strokeLinecap: "round",
  strokeLinejoin: "round",
} as const;

export function ShieldIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <g {...trustLine}>
        <path d="M12 2.8 4.6 5.7v5.8c0 4.5 3.1 8.4 7.4 9.7 4.3-1.3 7.4-5.2 7.4-9.7V5.7z" />
        <path d="m8.8 12 2.3 2.3 4.2-4.4" />
      </g>
    </svg>
  );
}

export function PinIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <g {...trustLine}>
        <path d="M12 21.5s7-6.2 7-11.8a7 7 0 1 0-14 0c0 5.6 7 11.8 7 11.8z" />
        <circle cx="12" cy="9.7" r="2.6" />
      </g>
    </svg>
  );
}

export function ClockIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <g {...trustLine}>
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7v5l3.2 2" />
      </g>
    </svg>
  );
}

export const TRUST_ICONS = { shield: ShieldIcon, pin: PinIcon, clock: ClockIcon } as const;

/* ---------- Service icons (one consistent line style; 2px by default, override with strokeWidth) ---------- */

const line = {
  fill: "none",
  stroke: "currentColor",
  strokeLinecap: "round",
  strokeLinejoin: "round",
} as const;

const SERVICE_PATHS: Record<ServiceIconName, ReactNode> = {
  repair: (
    <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94z" />
  ),
  newSystem: (
    <>
      <path d="M2.8 11 12 3.4l9.2 7.6" />
      <path d="M5.2 9.2V20.6h13.6V9.2" />
      <path d="M10 20.6v-5.4h4v5.4" />
    </>
  ),
  drain: (
    <>
      <path d="M9.4 3h5.2M12 3v6.6" />
      <path d="M12 9.6v11" strokeDasharray="2.2 1.7" />
      <path d="M12 9.6 3 18.4M12 9.6l-4.6 10.4M12 9.6l4.6 10.4M12 9.6l9 8.8" strokeDasharray="2.2 1.7" />
    </>
  ),
  aerobic: (
    <>
      <path d="M12 2.8c-3.4 4.3-6.6 8.1-6.6 11.5a6.6 6.6 0 0 0 13.2 0c0-3.4-3.2-7.2-6.6-11.5z" />
      <path d="M8.9 14.6a3.1 3.1 0 0 0 3.1 3.1" />
    </>
  ),
  pump: (
    <>
      <path d="M12 2.6v2.6M9.6 5.2h4.8" />
      <path d="M6.4 8.2h11.2v5.6a5.6 5.6 0 0 1-11.2 0z" />
      <path d="M6.4 8.2V6.6M17.6 8.2V6.6" />
      <path d="M12 10.6v3.6" />
      <path d="M9 21.4h6M12 19.4v2" />
    </>
  ),
  lid: (
    <>
      <ellipse cx="12" cy="7.6" rx="8.6" ry="3.2" />
      <path d="M3.4 7.6v3.4c0 1.77 3.85 3.2 8.6 3.2s8.6-1.43 8.6-3.2V7.6" />
      <path d="M5.2 14.1v2.7c0 1.55 3.04 2.8 6.8 2.8s6.8-1.25 6.8-2.8v-2.7" />
    </>
  ),
};

export function ServiceIcon({ name, ...props }: IconProps & { name: ServiceIconName }) {
  return (
    <svg {...base} strokeWidth={2} {...props}>
      <g {...line}>{SERVICE_PATHS[name]}</g>
    </svg>
  );
}
