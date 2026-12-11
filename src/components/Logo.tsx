import Image from "next/image";
import { LOGOS } from "@/lib/images";
import { cx } from "./ui";

type LogoProps = {
  /** dark = black artwork for light backgrounds; light = white artwork for dark backgrounds. */
  tone?: "dark" | "light";
  label: string;
  /** Sets the logo height, e.g. "h-10 desk:h-12". Width follows the artwork's aspect ratio. */
  className?: string;
  /** Load immediately instead of lazily — use for the above-the-fold header logo. */
  eager?: boolean;
};

/** CS Septic & Services logo (never recoloured), linking back to the top of the page. */
export function Logo({ tone = "dark", label, className, eager = false }: LogoProps) {
  return (
    <a href="#top" aria-label={label} className={cx("block flex-none", className)}>
      <Image {...LOGOS[tone]} alt="" loading={eager ? "eager" : "lazy"} className="h-full w-auto" />
    </a>
  );
}
