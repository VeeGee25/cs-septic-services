import { GOOGLE_REVIEWS } from "@/lib/site";
import { GoogleIcon, StarIcon } from "./icons";
import { cx } from "./ui";

/**
 * Google rating badge. PLACEHOLDER figures — see GOOGLE_REVIEWS in src/lib/site.ts.
 * `id="reviews"` is the target of the “Reviews” nav link.
 */
export function GoogleReviewsBadge({ className }: { className?: string }) {
  return (
    <div
      id="reviews"
      className={cx(
        "on-light inline-flex items-center gap-3.5 rounded-card bg-white py-3 pr-5 pl-4 shadow-[0_18px_40px_-20px_rgb(0_0_0/0.6)]",
        className,
      )}
    >
      <GoogleIcon className="size-9 flex-none" />
      <div>
        <p className="text-[13px] leading-none font-semibold text-ink">Google Rating</p>
        <div className="mt-1.5 flex items-center gap-2">
          <span className="font-display text-[1.75rem] leading-none font-bold text-ink">{GOOGLE_REVIEWS.rating}</span>
          <span
            role="img"
            aria-label={`Rated ${GOOGLE_REVIEWS.rating} out of 5 stars`}
            className="inline-flex gap-0.5 text-gold"
          >
            {Array.from({ length: 5 }, (_, i) => (
              <StarIcon key={i} className="size-[18px]" />
            ))}
          </span>
        </div>
        <p className="mt-1.5 text-[13px] leading-none text-muted">Based on {GOOGLE_REVIEWS.count} reviews</p>
      </div>
    </div>
  );
}
