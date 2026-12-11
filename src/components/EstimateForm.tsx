"use client";

import { PHONE } from "@/lib/site";
import { fieldClass, labelClass } from "./form";
import { RequestStatus, ServiceRequestFields, useServiceRequest } from "./ServiceRequestFields";
import { ButtonArrow, buttonBase, buttonLg, buttonPrimary, cx } from "./ui";

/**
 * PLACEHOLDER confirmation — the form is frontend-only, so it must not claim the
 * request was sent. Replace once a form backend is connected.
 */
const NOT_CONNECTED_MESSAGE = `Thanks — your details look complete. Online requests aren’t connected yet, so nothing has been sent. Please call ${PHONE.display} and we’ll take your estimate request by phone.`;

/** Estimate request form (frontend-only validation, no backend). */
export function EstimateForm() {
  const request = useServiceRequest({
    successMessage: NOT_CONNECTED_MESSAGE,
    // Service cards, the nav dropdown and footer links pre-select a service here.
    listenForServiceSelection: true,
  });

  return (
    <form
      noValidate
      onSubmit={request.handleSubmit}
      aria-labelledby="estimate-form-title"
      className="grid grid-cols-1 gap-4 sm:grid-cols-2"
    >
      <h3 id="estimate-form-title" className="font-display text-[1.75rem] leading-none font-bold text-ink sm:col-span-2">
        Request an estimate
      </h3>
      <p className="-mt-1 text-sm text-muted sm:col-span-2">
        Fields marked <span className="text-accent">*</span> are required.
      </p>

      <ServiceRequestFields
        request={request}
        idPrefix="estimate"
        controlClassName="h-12"
        cellClassName={{ service: "sm:col-span-2" }}
      />

      <div className="sm:col-span-2">
        <label htmlFor="estimate-message" className={labelClass}>
          Brief Description <span className="font-normal text-muted">(optional)</span>
        </label>
        <textarea
          id="estimate-message" name="message" rows={3} placeholder="Tell us briefly what’s going on"
          className={cx(fieldClass, "min-h-24 resize-y py-3")}
        />
      </div>

      <button type="submit" className={cx(buttonBase, buttonPrimary, buttonLg, "mt-1 w-full sm:col-span-2")}>
        Request My Estimate
        <ButtonArrow />
      </button>

      <RequestStatus idPrefix="estimate" status={request.status} className="sm:col-span-2" />
    </form>
  );
}
