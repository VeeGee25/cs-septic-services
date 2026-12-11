# CS Septic & Services — Homepage

Next.js 16 (App Router) · TypeScript · Tailwind CSS 4. One page only; every nav link is an in-page anchor.

## Run

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build (type-checks too)
npm start        # serve the production build
npm run lint
```

## Where things live

| What | File |
|---|---|
| Design tokens: colours, fonts, type scale, radii, easing, breakpoints, spacing utilities | `src/app/globals.css` |
| Phone, Google rating, nav, services, trust points, about points, process steps | `src/lib/site.ts` |
| Photo paths + alt text, service-card photos, logo files | `src/lib/images.ts` |
| Fonts (Barlow Condensed + Inter) and page metadata | `src/app/layout.tsx` |
| Section order | `src/app/page.tsx` |
| Sections | `src/components/` — `TopBar`, `Header` (+ `ServicesMenu`), `Hero`, `BookingBar`, `TrustBar`, `Services` (+ `ServicesGrid`, `ServiceCard`), `About`, `Process`, `Estimate` (+ `EstimateForm`), `FinalCta`, `Footer`, `FloatingCallButton` |
| Buttons, eyebrow, section heading, call button | `src/components/ui.tsx` |
| Form fields, validation and status message | `src/components/ServiceRequestFields.tsx`, `src/components/form.ts` |

## Design system

Charcoal black + industrial orange, roughly 65% neutral / 25% charcoal / 10% orange.

- **Colours** (`bg-*`, `text-*`, `border-*`): `ink` #181818, `ink-2` #333333, `accent` #C2410C,
  `accent-hover` #9A3412, `accent-soft` #FFF7ED, `accent-bright` #F97316 (orange text on charcoal only), `muted` #525252, `concrete` #E7E5E4, `stone` #F5F5F4,
  `paper` #FAFAF9, `white`. Functional: `mist` (secondary text on charcoal), `steel` (form borders,
  3:1 contrast), `danger`, `gold` (review stars only).
- **Orange text:** `text-accent` on light surfaces (≈5:1); on charcoal use `text-accent-bright`
  (6.3:1) — `text-accent` is only 3.4:1 there.
- **Type:** `font-display` = Barlow Condensed (600–800), `font-sans` = Inter. Fluid sizes `text-display`,
  `text-h2`, `text-h3`, `text-lead`.
- **Radii:** `rounded-control` 4px, `rounded-button` 6px, `rounded-card` 8px. No pills.
- **Booking bar overlap:** `--booking-overlap` (32px, 48px on desktop) — the hero and trust bar pad by the same amount.
- **Spacing:** `shell` (1280px content; 20/32/48/64px gutters) and `section-y` (56/80/112px).
- **Buttons:** `buttonBase` + `buttonPrimary` / `buttonSecondary` / `buttonSecondaryDark` + `buttonMd` / `buttonLg`.
- **Dark regions** add `on-dark` (white focus ring); a light card inside one adds `on-light`.
- **Motion:** 150–300ms on `ease-brand` for interactions. Section content fades up as it enters the
  screen: mark an element `data-reveal` (stagger with `style={revealDelay(ms)}`); `RevealOnScroll.tsx`
  handles it. Content on screen at load, reduced motion, print and no-JS are always visible.

## Photos

| Slot | Current file |
|---|---|
| Hero | `public/images/SC Truck.jpg` (company photo) |
| About | `public/images/about-crew-excavation.jpg` |
| Service cards | Septic Repair: `public/images/services/septic-repair.jpg`; New Septic Systems: `public/images/services/new-septic-system.jpg`; Drain Fields: `public/images/services/drain-field.png` (low-res, 848 × 300); Aerobic Systems: `public/images/services/aerobic-system.jpg` (low-res, 739 × 415); Pumps & Lift Stations: `public/images/services/pump-station.jpg` (low-res, 500 × 375); Risers & Lids: `public/images/services/risers-lids.jpg` (1080 × 607); others — add to `SERVICE_PHOTOS` in `src/lib/images.ts` |

The About photo shows other companies' branding (equipment, vests); replace it with a CS crew photo when available. Until a service has
a photo, its card shows a blueprint-grid panel with the service's line drawing.

## Placeholder content — replace before launch

Search the source for `PLACEHOLDER`.

- **Phone** `(555) 024-0183` — `PHONE` in `src/lib/site.ts`.
- **Google rating** `5.0 · 120+ Google reviews` — `GOOGLE_REVIEWS` in `src/lib/site.ts`.
- **Form confirmations** — the booking bar and the estimate form are frontend-only. On a valid
  submit they say nothing was sent and ask the visitor to call. Connect a backend at the `TODO` in
  `ServiceRequestFields.tsx` and replace `NOT_CONNECTED_MESSAGE` in `BookingBar.tsx` and `EstimateForm.tsx`.
- **Process steps** and the supporting lines in the estimate section are proposed copy — confirm
  with the client.
- **"Learn more"** on service cards jumps to the estimate form with that service selected (there are
  no service pages). **"Reviews"** in the nav points to the Google rating in the hero.

`_static-prototype/` holds the original plain HTML/CSS version for reference; it isn't part of the
app and can be deleted.
