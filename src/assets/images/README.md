# Site photography

> **DRAFT_REPLACE_WITH_REAL** — every photo in this folder is **temporary stock**.
> Replace all of them with the planner's own wedding photography (with the
> couples' and photographers' permission) before launch.

## How to replace a photo

1. Export the new photo at the slot's ratio: **16:9** about 1600 px wide, **4:5** about 1200 px wide. Aim for under ~350 KB (JPEG quality 75–80, or WebP).
2. Save it here under the **same base name**, e.g. `hero.jpg` or `portfolio-03.webp`. Any of `jpg`, `jpeg`, `png`, `webp`, `avif` works. Delete the old file so only one file per base name remains.
3. Update that slot's `alt` text (EN + IT) in `src/data/images.ts` so it describes the new photo, and adjust `objectPosition` if the crop needs it.

No other code changes are needed. If a file is missing, the site shows the editorial placeholder frame for that slot.

## Slots

| File | Ratio | Used on |
| --- | --- | --- |
| `hero` | 16:9 | Home hero (dark scrim behind text) |
| `manifesto` | 4:5 | Home — "Italian beauty, American clarity" |
| `about-founder` | 4:5 | Home — Meet the Planner; About hero. **Replace with a real portrait of the founder.** |
| `about-values` | 16:9 | About — values band |
| `services-hero` | 16:9 | Portfolio drawer galleries (former Services header) |
| `services-hero-terrace` | 16:9 | Services header |
| `service-full` | 4:5 | Services — Full-Service Planning & Design |
| `service-partial` | 4:5 | Services — Partial Planning & Styling |
| `service-day` | 4:5 | Services — Wedding Day Management |
| `portfolio-01-couple`, `-02-`, `-03-`, `-05-`, `-06-couple` | 4:5 | Couple covers: Portfolio cards, Home featured weddings, story drawer cover |
| `portfolio-04` | 4:5 | Emma & Nathan gallery (former cover) |
| `portfolio-04-couple` | 3:2 | Cover of the Emma & Nathan story |
| `portfolio-01` … `portfolio-06` (except 04) | 4:5 | Venue photo that opens each story's drawer gallery |

The couple covers are saved already cropped to 4:5. The story drawer galleries open with that story's venue photo, then reuse the atmospheric slots above (see `weddingImages` in `src/data/images.ts`). Once real wedding galleries exist, add new files and slots for them.

## Current temporary sources

All from [Pexels](https://www.pexels.com/license/) (free to use, no attribution required — credited here for tracking). The files were downloaded from the Pexels image CDN, then cropped to the slot ratio and compressed.

| File | Source page | Photographer |
| --- | --- | --- |
| `hero.jpg` | https://www.pexels.com/photo/the-landscape-of-tuscany-with-cypress-trees-27659795/ | YIYANG LIU |
| `manifesto.jpg` | https://www.pexels.com/photo/close-up-of-a-plate-with-a-napkin-and-fresh-fruit-22469106/ | Polina Semernina |
| `about-founder.jpg` | https://www.pexels.com/photo/historic-european-courtyard-with-stone-archway-30526580/ | Mika du Bosquet Small grove |
| `about-values.jpg` | https://www.pexels.com/photo/foggy-hills-3892172/ | Aliona & Pasha |
| `services-hero.jpg` | https://www.pexels.com/photo/wedding-reception-table-set-on-grass-field-26975888/ | Josh Withers |
| `services-hero-terrace.jpg` | Supplied by the site owner as a local file; original URL to be confirmed | To be confirmed |
| `service-full.jpg` | https://www.pexels.com/photo/a-journal-on-a-table-19979628/ | Sara mazin |
| `service-partial.jpg` | https://www.pexels.com/photo/white-flowers-over-white-ceramic-plate-9850185/ | Kasia Sikorska |
| `service-day.jpg` | https://www.pexels.com/photo/iron-folding-chairs-decorated-with-flowers-on-gravel-14809834/ | Alina Skazka |
| `portfolio-01.jpg` | https://www.pexels.com/photo/panoramic-view-of-florence-with-the-santa-maria-del-fiore-cathedral-in-the-center-18101408/ | Dico Baskoro |
| `portfolio-02.jpg` | https://www.pexels.com/photo/elegant-outdoor-wedding-table-setting-with-candelabra-35985204/ | Jonathan Borba |
| `portfolio-03.jpg` | https://www.pexels.com/photo/photo-of-two-pots-with-citrus-trees-in-the-yard-14742372/ | Alina Skazka |
| `portfolio-04.jpg` | https://www.pexels.com/photo/rural-landscape-with-vineyard-14515698/ | Helena Jankovičová Kováčová |
| `portfolio-05.jpg` | https://www.pexels.com/photo/charming-stone-house-in-italian-countryside-34574357/ | drB drB |
| `portfolio-06.jpg` | https://www.pexels.com/photo/elegant-vintage-dining-room-with-candlelit-ambiance-34179567/ | Ruby Ruby |
| `portfolio-01-couple.jpg` | https://www.pexels.com/photo/17395497/ (Pexels ID 17395497) | Efrem Efre |
| `portfolio-02-couple.jpg` | https://www.pexels.com/photo/25182722/ (Pexels ID 25182722) | Riccardo Vespa |
| `portfolio-03-couple.jpg` | https://www.pexels.com/photo/18424670/ (Pexels ID 18424670) | Hatice Baran |
| `portfolio-04-couple.jpg` | Supplied by the site owner as a local file (735×490); original URL to be confirmed | To be confirmed |
| `portfolio-05-couple.jpg` | https://www.pexels.com/photo/40037777/ (Pexels ID 40037777) | Daniel Duarte |
| `portfolio-06-couple.jpg` | https://www.pexels.com/photo/4208789/ (Pexels ID 4208789) | Monica De Paolis |

The five couple photos were supplied as local Pexels downloads (photo ID taken from each file name), then cropped to 4:5 and compressed.

The couple photos show real people photographed by others; none of them, and none of the place and detail shots, shows a real LoVoglioWeddings wedding, couple or venue. Do not present any of them as the studio's own work once the site is live.
