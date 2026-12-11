import { TRUST_POINTS } from "@/lib/site";
import { TRUST_ICONS } from "./icons";
import { cx } from "./ui";

/** Three trust indicators on a white band under the booking bar (top padding clears its overlap). */
export function TrustBar() {
  return (
    <section aria-label="Why homeowners trust us" className="border-b border-concrete bg-white pt-(--booking-overlap)">
      <ul data-reveal className="shell grid grid-cols-1 py-3 sm:grid-cols-3 sm:py-0">
        {TRUST_POINTS.map((point, i) => {
          const Icon = TRUST_ICONS[point.icon];
          return (
            <li
              key={point.label}
              className={cx(
                "flex items-center gap-3 py-3 text-[15px] font-semibold text-ink",
                "sm:justify-center sm:px-3 sm:py-7 sm:text-center desk:text-base",
                i > 0 && "border-t border-concrete sm:border-t-0 sm:border-l",
              )}
            >
              <Icon className="size-6 flex-none text-accent" />
              {point.label}
            </li>
          );
        })}
      </ul>
    </section>
  );
}
