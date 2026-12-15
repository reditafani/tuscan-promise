# Tuscan Promise

First-draft Home Page for **Tuscan Promise**, a destination wedding planning studio in Tuscany.
React + Vite + Tailwind CSS v4, with `lucide-react` icons.

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # type-check + production build
```

## Where things live

| Path | What |
| --- | --- |
| `src/data/translations.ts` | **All copy, EN + IT.** Wrap words in `*asterisks*` to italicise them in headings. |
| `src/data/site.ts` | Shared links (inquiry CTA target). |
| `src/index.css` | Palette, fonts and animation tokens (`@theme`). |
| `src/components/EditorialPlaceholder.tsx` | Photo placeholder frame (`ratio`, `label`, `tone="stone" \| "olive"`). |
| `src/sections/*` | One file per Home Page section, top to bottom. |

The language choice is remembered in `localStorage` and sets `<html lang>` and the page title.
