"use client";

import { PHONE } from "@/lib/site";
import { RequestStatus, ServiceRequestFields, useServiceRequest } from "./ServiceRequestFields";
import { ButtonArrow, buttonBase, buttonPrimary, cx } from "./ui";

/**
 * PLACEHOLDER confirmation — frontend-only, so it must not claim the request was
 * sent. Replace once a form backend is connected.
 */
const NOT_CONNECTED_MESSAGE = `Thanks — your details look complete. Online requests aren’t connected yet, so nothing has been sent. Please call ${PHONE.display} to book your service call.`;

/**
 * Compact booking form that straddles the hero and the trust bar. Same fields and
 * validation as the estimate form (ServiceRequestFields), laid out in one row on desktop.
 * The overlap is set by --booking-overlap (globals.css); the hero and trust bar add
 * the same amount of padding so nothing is covered.
 */
export function BookingBar() {
  const request = useServiceRequest({ successMessage: NOT_CONNECTED_MESSAGE });

  return (
    <section
      id="booking"
      aria-label="Book a service call"
      className="relative z-20 my-[calc(var(--booking-overlap)*-1)]"
    >
      <div className="shell">
        <form
          noValidate
          onSubmit={request.handleSubmit}
          className="rounded-card border border-concrete bg-white p-4 shadow-[0_18px_40px_-24px_rgb(24_24_24/0.45)] sm:p-5 desk:px-6"
        >
          <div className="grid grid-cols-2 gap-x-3 gap-y-3.5 sm:grid-cols-3 sm:gap-x-4 desk:grid-cols-[1.15fr_1fr_1.25fr_0.8fr_1.25fr_auto]">
            <ServiceRequestFields
              request={request}
              idPrefix="booking"
              controlClassName="h-12"
              cellClassName={{ service: "col-span-2 sm:col-span-1" }}
            />
            <button
              type="submit"
              className={cx(buttonBase, buttonPrimary, "col-span-2 h-12 self-end px-6 text-[15px] sm:col-span-1")}
            >
              Free Estimate
              <ButtonArrow />
            </button>
          </div>

          <RequestStatus idPrefix="booking" status={request.status} className="mt-3" />
        </form>
      </div>
    </section>
  );
}
