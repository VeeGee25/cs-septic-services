import type { CSSProperties, ReactNode } from "react";
import { PHONE } from "@/lib/site";
import { ArrowIcon, PhoneIcon } from "./icons";

/** Join class names, skipping falsy values. */
export function cx(...classes: (string | false | null | undefined)[]) {
  return classes.filter(Boolean).join(" ");
}

/* ---------- Buttons ----------
   Compose: buttonBase + one variant + one size, e.g.
   cx(buttonBase, buttonPrimary, buttonLg). States: hover, focus-visible (global
   ring), active (pressed), disabled / aria-busy (dimmed, not clickable). */

export const buttonBase = cx(
  "group inline-flex cursor-pointer items-center justify-center gap-2.5 rounded-button font-semibold leading-none whitespace-nowrap",
  "transition-[background-color,border-color,color] duration-200 ease-brand",
  "disabled:pointer-events-none disabled:opacity-50 aria-busy:pointer-events-none aria-busy:opacity-70",
);

/** Industrial orange — the one main action in any view. */
export const buttonPrimary = "bg-accent text-white hover:bg-accent-hover active:bg-accent-hover";

/** Outlined, for light surfaces. */
export const buttonSecondary =
  "border-[1.5px] border-ink bg-transparent text-ink hover:bg-ink hover:text-white active:bg-ink-2";

/** Outlined, for charcoal surfaces and over photography. */
export const buttonSecondaryDark =
  "border-[1.5px] border-white/80 bg-transparent text-white hover:border-white hover:bg-white hover:text-ink";

export const buttonMd = "h-12 px-5 text-[15px]";
export const buttonLg = "h-14 px-7 text-base";

/** The arrow that nudges right on hover — place inside a `group` element. */
export function ButtonArrow({ className }: { className?: string }) {
  return (
    <ArrowIcon
      className={cx("size-[1.1em] flex-none transition-transform duration-200 ease-brand group-hover:translate-x-1", className)}
    />
  );
}

type CallButtonProps = {
  variant?: "primary" | "secondary" | "secondary-dark";
  size?: "md" | "lg";
  className?: string;
};

/** “Call <phone>” as a button. */
export function CallButton({ variant = "primary", size = "lg", className }: CallButtonProps) {
  const variantClass = {
    primary: buttonPrimary,
    secondary: buttonSecondary,
    "secondary-dark": buttonSecondaryDark,
  }[variant];
  return (
    <a href={PHONE.href} className={cx(buttonBase, variantClass, size === "lg" ? buttonLg : buttonMd, className)}>
      <PhoneIcon className="size-[1.1em] flex-none" />
      Call {PHONE.display}
    </a>
  );
}

/* ---------- Scroll reveal ---------- */

/** Stagger for items revealed together (e.g. a grid of cards): pass to `style`. */
export const revealDelay = (ms: number) => ({ "--reveal-delay": `${ms}ms` }) as CSSProperties;

/* ---------- Section headings ---------- */

type Tone = "light" | "dark";

/** Short label above a heading. Orange on light surfaces; white on charcoal (orange text fails contrast there). */
export function Eyebrow({ children, tone = "light", className }: { children: ReactNode; tone?: Tone; className?: string }) {
  return (
    <p
      className={cx(
        "text-[13px] font-semibold tracking-[0.06em] uppercase",
        tone === "light" ? "text-accent" : "text-white",
        className,
      )}
    >
      {children}
    </p>
  );
}

type SectionHeadingProps = {
  id: string;
  eyebrow: string;
  title: ReactNode;
  /** Optional supporting paragraph. On desktop it sits to the right of the title. */
  intro?: ReactNode;
  tone?: Tone;
  className?: string;
};

/** Eyebrow + h2 (+ intro), left-aligned on the page grid. */
export function SectionHeading({ id, eyebrow, title, intro, tone = "light", className }: SectionHeadingProps) {
  return (
    <header
      data-reveal
      className={cx(
        "grid gap-5",
        Boolean(intro) && "desk:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] desk:items-end desk:gap-16",
        className,
      )}
    >
      <div>
        <Eyebrow tone={tone}>{eyebrow}</Eyebrow>
        <h2
          id={id}
          className={cx("mt-4 font-display text-h2 font-bold text-balance", tone === "light" ? "text-ink" : "text-white")}
        >
          {title}
        </h2>
      </div>
      {intro && (
        <p className={cx("max-w-[52ch] text-lead", tone === "light" ? "text-muted" : "text-mist")}>{intro}</p>
      )}
    </header>
  );
}
