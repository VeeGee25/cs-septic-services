"use client";

import { selectService } from "@/lib/select-service";

/** Footer service link: jumps to the estimate form with the service pre-selected. */
export function FooterServiceLink({ name, className }: { name: string; className?: string }) {
  return (
    <a href="#estimate" onClick={() => selectService(name)} className={className}>
      {name}
    </a>
  );
}
