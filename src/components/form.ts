import { cx } from "./ui";

/** Shared input / select / textarea styling. States: hover, focus, invalid, disabled. */
export const fieldClass = cx(
  "block w-full rounded-control border border-steel bg-white px-3.5 text-base leading-[1.4] text-ink sm:text-[15px]",
  "transition-[border-color,box-shadow] duration-150 ease-brand",
  "hover:border-ink focus:border-accent focus:shadow-[0_0_0_3px_rgb(194_65_12/0.18)] focus:outline-none",
  "disabled:cursor-not-allowed disabled:bg-stone disabled:opacity-70",
);

export const invalidClass = "border-danger shadow-[0_0_0_3px_rgb(180_35_24/0.14)] hover:border-danger";

/** Visible field label. */
export const labelClass = "mb-1.5 block text-[13px] leading-5 font-semibold text-ink";

export type FormStatus =
  | { kind: "idle" }
  | { kind: "error"; message: string }
  | { kind: "success"; message: string };

/* ---------- Validation helpers ---------- */

export const isBlank = (value: FormDataEntryValue | null) => String(value ?? "").trim() === "";

/** US phone: at least 10 digits once formatting is stripped. */
export const isValidPhone = (value: FormDataEntryValue | null) =>
  String(value ?? "").replace(/\D/g, "").length >= 10;

/** Optional field: empty is fine, otherwise must look like an email. */
export const isValidOptionalEmail = (value: FormDataEntryValue | null) => {
  const email = String(value ?? "").trim();
  return email === "" || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
};

/** Optional field: empty is fine, otherwise a 5-digit (or ZIP+4) US ZIP code. */
export const isValidOptionalZip = (value: FormDataEntryValue | null) => {
  const zip = String(value ?? "").trim();
  return zip === "" || /^\d{5}(-\d{4})?$/.test(zip);
};
