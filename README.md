# LoVoglioWeddings

Website for **LoVoglioWeddings**, a destination wedding planning studio in Tuscany.
React + Vite + Tailwind CSS v4 + React Router, with `lucide-react` icons and `framer-motion` for editorial motion (reveals, parallax, page transitions — all respect `prefers-reduced-motion`; primitives live in `src/components/EditorialMotion.tsx`). Fully bilingual (EN / IT).

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # type-check + production build → dist/
```

## Pages

| Route | Page |
| --- | --- |
| `/` | Home |
| `/services` | Planning collections, destination support, FAQ (`/services#full-service` etc. jump to a collection) |
| `/portfolio` | Filterable gallery; `?category=villas\|countryside\|intimate`, `?wedding=<slug>` opens a story drawer |
| `/about` | Founder story, the four-step method, studio values |
| `/inquire` | Qualification form; `?service=<slug>` preselects a collection |

Unknown routes show a bilingual 404. `public/_redirects` makes client-side routes work on Netlify.

## Where things live

| Path | What |
| --- | --- |
| `src/data/translations.ts` | **All copy, EN + IT**, grouped by page. Wrap words in `*asterisks*` to italicise them in headings. Portfolio weddings live here too (`featured: true` shows one on Home). |
| `src/data/site.ts` | Routes, nav order and studio settings: `founderName`, contact email / WhatsApp / Instagram, `showPressStrip` (press logos vs. editorial highlights), optional `startingFees` per collection. |
| `src/data/images.ts` + `src/assets/images/` | Photo slots (bilingual alt text, crop position). Drop a file named after the slot (e.g. `hero.webp`) into `src/assets/images/` to replace a photo; a missing file falls back to the placeholder frame. Current photos are temporary Pexels stock — sources in `src/assets/images/README.md`. |
| `src/lib/inquiry.ts` | Form fields, validation, and `submitInquiry()` — currently a stand-in; connect it to Netlify Forms, Formspree or a CRM. |
| `src/index.css` | Palette, fonts and animation tokens (`@theme`). |
| `src/components/` | Shared UI: `EditorialPlaceholder`, `Button`, `CtaBanner`, `PageHeader`, `Accordion`, `WeddingDrawer`… |
| `src/components/layout/` | Header, mobile menu, footer, scroll-to-top. |
| `src/pages/` | One file per route. `src/sections/` holds the Home sections. |

The language choice is remembered in `localStorage` and sets `<html lang>`, each page title and meta description.

## Before launch

Every draft detail that must be replaced with real information is tagged `DRAFT_REPLACE_WITH_REAL`:

```bash
grep -rn DRAFT_REPLACE_WITH_REAL src
```
