# CS Septic & Services — Homepage

Static, dependency-free site: `index.html`, `css/styles.css`, `js/main.js`.

## Run locally
```
python -m http.server 5173
```
Then open http://localhost:5173 (or just open `index.html` directly in a browser).

## Replacing photos
All photography lives in `assets/images/`. Overwrite a file with the same name, or update the path:

| Slot | File | Where it's referenced | Suggested size |
|---|---|---|---|
| Hero (excavator / septic install) | `hero-excavator-septic-install.jpg` | `index.html` → `.hero__media img` | ≥ 1600 × 1200 |
| Why Choose CS (home + truck) | `why-septic-truck-residential.jpg` | `index.html` → `.why__media img` | ≥ 1400 × 700 |
| Footer tree texture | `footer-tree-canopy.jpg` | `css/styles.css` → `--img-footer` | ≥ 1600 × 600 |

Images use `object-fit: cover`, so they never stretch. Tune framing with `object-position`
on `.hero__media img` / `.why__media img`. The current files are low-resolution temporary
crops from the design mockup — replace them with real photos before launch.

## Still to wire up
- Estimate form: front-end validation only. Hook up a backend in `js/main.js` (see the TODO).
- Phone number `(555) 010-0123` / `tel:+15550100123` is a placeholder; search & replace both forms.
- "Our Process" nav link points to the estimate section (the design has no separate process section).
