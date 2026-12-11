"use client";

import { useEffect, useState, type FormEvent, type ReactNode } from "react";
import { SELECT_SERVICE_EVENT, SERVICE_OTHER, SERVICES } from "@/lib/site";
import {
  fieldClass,
  invalidClass,
  isBlank,
  isValidOptionalEmail,
  isValidOptionalZip,
  isValidPhone,
  labelClass,
  type FormStatus,
} from "./form";
import { cx } from "./ui";

/**
 * Service-request fields and validation: full name, phone, email, ZIP and service.
 * The hook holds the form state; the field component renders the controls as grid
 * cells so the parent form decides the layout (via `cellClassName`) and can add
 * fields of its own. Reusable if a second request form is ever added.
 */

export type RequestField = "name" | "email" | "phone" | "zip" | "service";
const FIELD_ORDER: RequestField[] = ["name", "phone", "email", "zip", "service"];

export const REQUEST_ERROR_MESSAGE =
  "Please fix the highlighted fields. Name, phone number (with area code) and service are required; email and ZIP code must be valid if entered.";

type Options = {
  successMessage: string;
  /** Pre-select a service when a service card or nav item is clicked. */
  listenForServiceSelection?: boolean;
};

export function useServiceRequest({ successMessage, listenForServiceSelection = false }: Options) {
  const [service, setService] = useState("");
  const [invalid, setInvalid] = useState<Partial<Record<RequestField, boolean>>>({});
  const [status, setStatus] = useState<FormStatus>({ kind: "idle" });

  useEffect(() => {
    if (!listenForServiceSelection) return;
    const onSelect = (e: Event) => {
      setService((e as CustomEvent<string>).detail);
      setInvalid((prev) => ({ ...prev, service: false }));
    };
    window.addEventListener(SELECT_SERVICE_EVENT, onSelect);
    return () => window.removeEventListener(SELECT_SERVICE_EVENT, onSelect);
  }, [listenForServiceSelection]);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);

    const errors: Record<RequestField, boolean> = {
      name: isBlank(data.get("name")),
      email: !isValidOptionalEmail(data.get("email")),
      phone: !isValidPhone(data.get("phone")),
      zip: !isValidOptionalZip(data.get("zip")),
      service: !service,
    };
    setInvalid(errors);

    const firstInvalid = FIELD_ORDER.find((key) => errors[key]);
    if (firstInvalid) {
      setStatus({ kind: "error", message: REQUEST_ERROR_MESSAGE });
      form.querySelector<HTMLElement>(`[name="${firstInvalid}"]`)?.focus();
      return;
    }

    // TODO: send `data` to a form backend (e.g. a Server Action, Formspree, or a CRM webhook),
    // set `aria-busy` on the submit button while it is in flight, then reset the form on success.
    // Until then nothing is transmitted, so the entries stay in place and the message says so.
    setStatus({ kind: "success", message: successMessage });
  }

  const clear = (field: RequestField) =>
    invalid[field] && setInvalid((prev) => ({ ...prev, [field]: false }));

  return { service, setService, invalid, status, handleSubmit, clear };
}

export type ServiceRequest = ReturnType<typeof useServiceRequest>;

type FieldsProps = {
  request: ServiceRequest;
  /** Prefix for element ids, unique per form on the page. */
  idPrefix: string;
  /** Height and any per-field sizing shared by every control. */
  controlClassName?: string;
  /** Optional wrapper classes per field, e.g. grid column spans. */
  cellClassName?: Partial<Record<RequestField, string>>;
};

/** Id of the form's status message, which invalid fields point to via aria-describedby. */
export const statusId = (idPrefix: string) => `${idPrefix}-status`;

function FieldLabel({ htmlFor, required, children }: { htmlFor: string; required?: boolean; children: ReactNode }) {
  return (
    <label htmlFor={htmlFor} className={labelClass}>
      {children}
      {required ? (
        <>
          <span aria-hidden className="text-accent"> *</span>
          <span className="sr-only"> (required)</span>
        </>
      ) : (
        <span className="font-normal text-muted"> (optional)</span>
      )}
    </label>
  );
}

/** Renders the five shared fields as grid cells; the parent form provides the grid. */
export function ServiceRequestFields({ request, idPrefix, controlClassName, cellClassName = {} }: FieldsProps) {
  const { service, setService, invalid, clear } = request;
  const id = (field: RequestField) => `${idPrefix}-${field}`;
  // Each cell is a column with the control pinned to the bottom, so controls in the
  // same row line up even when one label wraps onto two lines (e.g. on narrow phones).
  const cell = (field: RequestField) => cx("flex flex-col", cellClassName[field]);
  const control = (field: RequestField) => cx(fieldClass, "mt-auto", controlClassName, invalid[field] && invalidClass);
  const a11y = (field: RequestField) => ({
    "aria-invalid": invalid[field] || undefined,
    "aria-describedby": invalid[field] ? statusId(idPrefix) : undefined,
  });

  return (
    <>
      <div className={cell("name")}>
        <FieldLabel htmlFor={id("name")} required>Full Name</FieldLabel>
        <input
          id={id("name")} name="name" type="text" autoComplete="name" required
          {...a11y("name")} onInput={() => clear("name")}
          className={control("name")}
        />
      </div>
      <div className={cell("phone")}>
        <FieldLabel htmlFor={id("phone")} required>Phone Number</FieldLabel>
        <input
          id={id("phone")} name="phone" type="tel" autoComplete="tel" inputMode="tel" required
          {...a11y("phone")} onInput={() => clear("phone")}
          className={control("phone")}
        />
      </div>
      <div className={cell("email")}>
        <FieldLabel htmlFor={id("email")}>Email Address</FieldLabel>
        <input
          id={id("email")} name="email" type="email" autoComplete="email" inputMode="email"
          {...a11y("email")} onInput={() => clear("email")}
          className={control("email")}
        />
      </div>
      <div className={cell("zip")}>
        <FieldLabel htmlFor={id("zip")}>ZIP Code</FieldLabel>
        <input
          id={id("zip")} name="zip" type="text" autoComplete="postal-code" inputMode="numeric" maxLength={10}
          {...a11y("zip")} onInput={() => clear("zip")}
          className={control("zip")}
        />
      </div>
      <div className={cell("service")}>
        <FieldLabel htmlFor={id("service")} required>Service Needed</FieldLabel>
        <select
          id={id("service")} name="service" required value={service}
          onChange={(e) => { setService(e.target.value); clear("service"); }}
          {...a11y("service")}
          className={cx(control("service"), "select-chevron cursor-pointer pr-10", !service && "text-muted")}
        >
          <option value="" disabled>Select a service</option>
          {SERVICES.map((s) => (
            <option key={s.name} value={s.name}>{s.name}</option>
          ))}
          <option value={SERVICE_OTHER}>{SERVICE_OTHER}</option>
        </select>
      </div>
    </>
  );
}

/** Live region for the form's error / success message. */
export function RequestStatus({ status, idPrefix, className }: { status: FormStatus; idPrefix: string; className?: string }) {
  return (
    <p
      id={statusId(idPrefix)}
      role="status"
      aria-live="polite"
      className={cx(
        "border-l-4 px-4 py-3 text-sm leading-relaxed",
        status.kind === "error" && "border-danger bg-white font-semibold text-danger",
        status.kind === "success" && "border-accent bg-accent-soft font-medium text-ink",
        status.kind === "idle" && "sr-only",
        className,
      )}
    >
      {status.kind === "idle" ? "" : status.message}
    </p>
  );
}
