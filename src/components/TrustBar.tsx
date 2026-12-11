import { TRUST_POINTS } from "@/lib/site";
import { TRUST_ICONS } from "./icons";

/**
 * Three trust indicators on a white band under the booking bar (top padding clears
 * its overlap). Each item is an icon centred above its label. Phones: stacked, with
 * a large bare icon so each item stands on its own. Tablet up: three columns, the
 * icon in a soft circle.
 */
export function TrustBar() {
  return (
    <section aria-label="Why homeowners trust us" className="border-b border-concrete bg-white pt-(--booking-overlap)">
      <ul data-reveal className="shell grid grid-cols-1 gap-10 py-12 sm:grid-cols-3 sm:gap-6 sm:py-9">
        {TRUST_POINTS.map((point) => {
          const Icon = TRUST_ICONS[point.icon];
          return (
            <li
              key={point.label}
              className="flex flex-col items-center gap-3 text-center text-lg leading-snug font-semibold text-ink sm:text-[15px] desk:text-base"
            >
              <span className="grid place-items-center sm:size-12 sm:rounded-full sm:bg-accent-soft">
                <Icon className="size-12 text-accent max-sm:[stroke-width:1.25] sm:size-6" />
              </span>
              {point.label}
            </li>
          );
        })}
      </ul>
    </section>
  );
}
