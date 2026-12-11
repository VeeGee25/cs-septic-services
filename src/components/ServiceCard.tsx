"use client";

import Image from "next/image";
import { SERVICE_PHOTOS } from "@/lib/images";
import { selectService } from "@/lib/select-service";
import type { Service } from "@/lib/site";
import { ArrowIcon, ServiceIcon } from "./icons";

/**
 * Service card: 4:3 media, title, one-line summary and a “Learn more” link. There
 * are no service pages (homepage only), so the link is a placeholder destination:
 * it jumps to the estimate form with this service pre-selected. The whole card is clickable
 * (the link's ::after covers it) while only the link is in the tab order.
 *
 * Media is the service's photo from SERVICE_PHOTOS when one exists; until then a
 * blueprint panel with the service's line drawing keeps all six cards consistent.
 */
export function ServiceCard({ service, index }: { service: Service; index: number }) {
  const photo = SERVICE_PHOTOS[service.icon];
  const number = String(index + 1).padStart(2, "0");

  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-card border border-concrete bg-white transition-[border-color,box-shadow] duration-300 ease-brand hover:border-ink/25 hover:shadow-[0_16px_32px_-24px_rgb(24_24_24/0.45)]">
      <div className="relative aspect-[16/10] overflow-hidden border-b border-concrete sm:aspect-[4/3]">
        {photo ? (
          <Image
            src={photo.src}
            alt={photo.alt}
            fill
            sizes="(min-width: 961px) 400px, (min-width: 640px) 50vw, 100vw"
            className="object-cover transition-transform duration-500 ease-brand group-hover:scale-[1.04]"
          />
        ) : (
          <div aria-hidden className="blueprint absolute inset-0 grid place-items-center">
            <ServiceIcon
              name={service.icon}
              strokeWidth={1.25}
              className="size-24 text-ink transition-transform duration-500 ease-brand group-hover:scale-[1.06] sm:size-28"
            />
          </div>
        )}
        <span
          aria-hidden
          className="absolute top-0 left-0 bg-ink px-3 py-1.5 font-display text-lg leading-none font-bold text-white"
        >
          {number}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-6 desk:p-7">
        <h3 className="font-display text-h3 font-bold text-ink">{service.name}</h3>
        <p className="mt-2.5 flex-1 text-[15px] leading-relaxed text-muted">{service.summary}</p>
        <a
          href="#estimate"
          onClick={() => selectService(service.name)}
          className="mt-5 inline-flex items-center gap-2 self-start text-[15px] font-semibold text-accent transition-colors duration-200 group-hover:text-accent-hover after:absolute after:inset-0 after:content-['']"
        >
          Learn more<span className="sr-only"> about {service.name}</span>
          <ArrowIcon className="size-4 transition-transform duration-200 ease-brand group-hover:translate-x-1" />
        </a>
      </div>
    </article>
  );
}
