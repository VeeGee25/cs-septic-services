import { PHONE, SERVICE_AREA } from "@/lib/site";
import { PhoneIcon, PinIcon, ShieldIcon } from "./icons";

/** Compact charcoal information bar above the header (scrolls away; the header stays). */
export function TopBar() {
  return (
    <div id="top" className="on-dark h-(--topbar-h) bg-ink text-[13px] text-white sm:text-sm">
      <div className="shell flex h-full items-center justify-between gap-4">
        <ul className="flex items-center gap-6">
          <li className="flex items-center gap-2 max-sm:hidden">
            <PinIcon className="size-4 flex-none text-accent" />
            Proudly Serving {SERVICE_AREA}
          </li>
          <li className="flex items-center gap-2">
            <ShieldIcon className="size-4 flex-none text-accent" />
            Licensed &amp; Insured
          </li>
        </ul>
        <a
          href={PHONE.href}
          className="flex min-h-10 items-center gap-2 font-semibold whitespace-nowrap transition-colors duration-200 hover:text-white/80"
        >
          <PhoneIcon className="size-3.5 flex-none text-accent" />
          <span className="max-[400px]:sr-only">Phone:</span> {PHONE.display}
        </a>
      </div>
    </div>
  );
}
