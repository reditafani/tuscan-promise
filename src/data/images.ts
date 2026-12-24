import type { Lang } from './translations'

/**
 * Photography slots.
 *
 * Every frame on the site points at one slot below. A slot loads the file in
 * `src/assets/images/` whose name (without extension) matches `fileBase`:
 * jpg, jpeg, png, webp or avif. To change a photo, replace the file and keep
 * the same name — no code changes needed. If the file is missing, the frame
 * falls back to the editorial placeholder.
 *
 * DRAFT_REPLACE_WITH_REAL — every current file is temporary Pexels stock
 * (free Pexels licence). Replace them all with the planner's own wedding
 * photography before launch, then update the `alt` text to describe the new
 * photo. Sources are logged in `src/assets/images/README.md`.
 */

export type ImageSlot =
  | 'hero'
  | 'manifesto'
  | 'about-founder'
  | 'about-values'
  | 'services-hero'
  | 'services-hero-terrace'
  | 'service-full'
  | 'service-partial'
  | 'service-day'
  | 'portfolio-01'
  | 'portfolio-02'
  | 'portfolio-03'
  | 'portfolio-04'
  | 'portfolio-05'
  | 'portfolio-06'
  | 'portfolio-01-couple'
  | 'portfolio-02-couple'
  | 'portfolio-03-couple'
  | 'portfolio-04-couple'
  | 'portfolio-05-couple'
  | 'portfolio-06-couple'

export interface ImageDef {
  /** File name in src/assets/images/, without extension. */
  fileBase: string
  /** Ratio the photo is prepared at. Frames crop with object-cover. */
  aspectRatio: '16:9' | '3:2' | '4:5'
  /** CSS object-position, used when a frame crops the photo differently. */
  objectPosition?: string
  alt: Record<Lang, string>
}

export const images: Record<ImageSlot, ImageDef> = {
  // Source: https://www.pexels.com/photo/the-landscape-of-tuscany-with-cypress-trees-27659795/ · Photo by YIYANG LIU
  hero: {
    fileBase: 'hero',
    aspectRatio: '16:9',
    objectPosition: 'center 60%',
    alt: {
      en: "A cypress-lined road winding through the hills of the Val d’Orcia",
      it: "Una strada di cipressi tra le colline della Val d’Orcia",
    },
  },
  // Source: https://www.pexels.com/photo/close-up-of-a-plate-with-a-napkin-and-fresh-fruit-22469106/ · Photo by Polina Semernina
  manifesto: {
    fileBase: 'manifesto',
    aspectRatio: '4:5',
    alt: {
      en: 'A linen napkin tied with a leaf and small citrus fruit on a hand-thrown plate',
      it: 'Un tovagliolo di lino legato con una foglia e piccoli agrumi su un piatto in ceramica',
    },
  },
  // Source: https://www.pexels.com/photo/historic-european-courtyard-with-stone-archway-30526580/ · Photo by Mika du Bosquet Small grove
  'about-founder': {
    fileBase: 'about-founder',
    aspectRatio: '4:5',
    objectPosition: 'center 55%',
    alt: {
      en: 'A quiet stone courtyard in Italy, seen through an archway',
      it: 'Un cortile in pietra in Italia, visto attraverso un arco',
    },
  },
  // Source: https://www.pexels.com/photo/foggy-hills-3892172/ · Photo by Aliona & Pasha
  'about-values': {
    fileBase: 'about-values',
    aspectRatio: '16:9',
    alt: {
      en: 'Morning mist settling over the rolling hills of Tuscany',
      it: 'Nebbia del mattino sulle colline toscane',
    },
  },
  // Source: https://www.pexels.com/photo/wedding-reception-table-set-on-grass-field-26975888/ · Photo by Josh Withers
  'services-hero': {
    fileBase: 'services-hero',
    aspectRatio: '16:9',
    objectPosition: 'center 65%',
    alt: {
      en: 'A long dinner table set on the lawn under string lights at dusk',
      it: 'Una lunga tavolata apparecchiata sul prato, sotto luci sospese al tramonto',
    },
  },
  // Source: supplied by the site owner as a local file; original URL and photographer to be confirmed.
  'services-hero-terrace': {
    fileBase: 'services-hero-terrace',
    aspectRatio: '16:9',
    objectPosition: 'center 55%',
    alt: {
      en: 'Round tables dressed in white for a reception under a sunlit pergola, with peony centrepieces and raffia bows on the chairs',
      it: 'Tavoli rotondi vestiti di bianco per un ricevimento sotto un pergolato al sole, con centrotavola di peonie e fiocchi di rafia sulle sedie',
    },
  },
  // Source: https://www.pexels.com/photo/a-journal-on-a-table-19979628/ · Photo by Sara mazin
  'service-full': {
    fileBase: 'service-full',
    aspectRatio: '4:5',
    alt: {
      en: 'A planning notebook and pen on a leather desk pad, with white blossoms in the foreground',
      it: 'Un quaderno di progetto e una penna su un sottomano in pelle, con fiori bianchi in primo piano',
    },
  },
  // Source: https://www.pexels.com/photo/white-flowers-over-white-ceramic-plate-9850185/ · Photo by Kasia Sikorska
  'service-partial': {
    fileBase: 'service-partial',
    aspectRatio: '4:5',
    alt: {
      en: 'Dried white flowers on a hand-thrown ceramic plate over natural linen',
      it: 'Fiori bianchi essiccati su un piatto in ceramica artigianale, sopra lino grezzo',
    },
  },
  // Source: https://www.pexels.com/photo/iron-folding-chairs-decorated-with-flowers-on-gravel-14809834/ · Photo by Alina Skazka
  'service-day': {
    fileBase: 'service-day',
    aspectRatio: '4:5',
    alt: {
      en: 'Wrought-iron ceremony chairs dressed with garden roses in an Italian garden',
      it: 'Sedie in ferro battuto decorate con rose da giardino in un giardino all’italiana',
    },
  },
  // Source: https://www.pexels.com/photo/panoramic-view-of-florence-with-the-santa-maria-del-fiore-cathedral-in-the-center-18101408/ · Photo by Dico Baskoro
  'portfolio-01': {
    fileBase: 'portfolio-01',
    aspectRatio: '4:5',
    objectPosition: 'center 35%',
    alt: {
      en: 'Florence and the Duomo in late-afternoon light, seen from the hills',
      it: 'Firenze e il Duomo nella luce del tardo pomeriggio, visti dalle colline',
    },
  },
  // Source: https://www.pexels.com/photo/elegant-outdoor-wedding-table-setting-with-candelabra-35985204/ · Photo by Jonathan Borba
  'portfolio-02': {
    fileBase: 'portfolio-02',
    aspectRatio: '4:5',
    objectPosition: 'center 40%',
    alt: {
      en: 'An outdoor dinner table with a tall candelabra and white flowers, hills behind',
      it: 'Una tavola all’aperto con un alto candelabro e fiori bianchi, colline sullo sfondo',
    },
  },
  // Source: https://www.pexels.com/photo/photo-of-two-pots-with-citrus-trees-in-the-yard-14742372/ · Photo by Alina Skazka
  'portfolio-03': {
    fileBase: 'portfolio-03',
    aspectRatio: '4:5',
    objectPosition: 'center 55%',
    alt: {
      en: 'Two citrus trees in terracotta pots against a sunlit stone wall',
      it: 'Due alberi di agrumi in vasi di terracotta contro un muro di pietra al sole',
    },
  },
  // Source: https://www.pexels.com/photo/rural-landscape-with-vineyard-14515698/ · Photo by Helena Jankovičová Kováčová
  'portfolio-04': {
    fileBase: 'portfolio-04',
    aspectRatio: '4:5',
    objectPosition: 'center 60%',
    alt: {
      en: 'Vineyard rows at golden hour below the towers of a Tuscan hill town',
      it: 'Filari di vite all’ora dorata, sotto le torri di un borgo toscano',
    },
  },
  // Source: https://www.pexels.com/photo/charming-stone-house-in-italian-countryside-34574357/ · Photo by drB drB
  'portfolio-05': {
    fileBase: 'portfolio-05',
    aspectRatio: '4:5',
    objectPosition: 'center 60%',
    alt: {
      en: 'A stone building with a terracotta roof between two cypress trees on a wooded hillside',
      it: 'Un edificio in pietra con tetto in cotto tra due cipressi, su una collina boscosa',
    },
  },
  // Source: https://www.pexels.com/photo/elegant-vintage-dining-room-with-candlelit-ambiance-34179567/ · Photo by Ruby Ruby
  'portfolio-06': {
    fileBase: 'portfolio-06',
    aspectRatio: '4:5',
    objectPosition: 'center 60%',
    alt: {
      en: 'A candlelit dinner table in a room of old brick and stone',
      it: 'Una tavola a lume di candela in una sala di mattoni e pietra antichi',
    },
  },
  // Couple covers for the portfolio stories (pre-cropped to 4:5).
  // Source: https://www.pexels.com/photo/17395497/ · Photo by Efrem Efre
  'portfolio-01-couple': {
    fileBase: 'portfolio-01-couple',
    aspectRatio: '4:5',
    objectPosition: 'center 30%',
    alt: {
      en: 'Black-and-white photo of a bride in a floral dress and veil embracing the groom in a light jacket on a Florence terrace, the Duomo behind them',
      it: 'Foto in bianco e nero di una sposa con abito a fiori e velo che abbraccia lo sposo in giacca chiara su una terrazza di Firenze, con il Duomo alle spalle',
    },
  },
  // Source: https://www.pexels.com/photo/25182722/ · Photo by Riccardo Vespa
  'portfolio-02-couple': {
    fileBase: 'portfolio-02-couple',
    aspectRatio: '4:5',
    objectPosition: 'center 45%',
    alt: {
      en: 'A bride and groom kissing on a grassy hilltop under a wide summer sky, rolling countryside beyond',
      it: 'Due sposi che si baciano su una collina erbosa sotto un ampio cielo estivo, con la campagna sullo sfondo',
    },
  },
  // Source: https://www.pexels.com/photo/18424670/ · Photo by Hatice Baran
  'portfolio-03-couple': {
    fileBase: 'portfolio-03-couple',
    aspectRatio: '4:5',
    objectPosition: 'center 30%',
    alt: {
      en: 'A laughing bride with a white peony in her hair embracing the groom in a green garden',
      it: 'Una sposa sorridente con una peonia bianca tra i capelli che abbraccia lo sposo in un giardino verde',
    },
  },
  // Source: supplied by the site owner as a local file (735×490); original URL and photographer to be confirmed.
  'portfolio-04-couple': {
    fileBase: 'portfolio-04-couple',
    aspectRatio: '3:2',
    objectPosition: '74% 50%',
    alt: {
      en: 'A groom in a tuxedo kisses the bride’s cheek at a railing above Florence at sunset, the Duomo and Palazzo Vecchio behind them',
      it: 'Lo sposo in smoking bacia la sposa sulla guancia, appoggiati a una ringhiera sopra Firenze al tramonto, con il Duomo e Palazzo Vecchio alle spalle',
    },
  },
  // Source: https://www.pexels.com/photo/40037777/ · Photo by Daniel Duarte
  'portfolio-05-couple': {
    fileBase: 'portfolio-05-couple',
    aspectRatio: '4:5',
    objectPosition: 'center 50%',
    alt: {
      en: 'Black-and-white close-up of a bride and groom touching foreheads and smiling under her veil',
      it: 'Primo piano in bianco e nero di due sposi che sorridono fronte contro fronte sotto il velo',
    },
  },
  // Source: https://www.pexels.com/photo/4208789/ · Photo by Monica De Paolis
  'portfolio-06-couple': {
    fileBase: 'portfolio-06-couple',
    aspectRatio: '4:5',
    objectPosition: 'center 25%',
    alt: {
      en: 'Black-and-white silhouette of a bride and groom kissing by a tall window, her gown trailing across a tiled floor',
      it: 'Silhouette in bianco e nero di due sposi che si baciano davanti a un’alta finestra, lo strascico dell’abito sul pavimento di cotto',
    },
  },
}

/**
 * Cover and gallery slots for each portfolio story, keyed by wedding slug.
 * Covers show the couple; each story's earlier venue photo opens its gallery,
 * and the rest borrow atmospheric shots from other slots until real photos
 * arrive. The drawer shows every frame at 3:2 and letterboxes 4:5 photos.
 */
export const weddingImages: Record<string, { cover: ImageSlot; gallery: [ImageSlot, ImageSlot, ImageSlot, ImageSlot] }> = {
  'olivia-james': { cover: 'portfolio-01-couple', gallery: ['portfolio-01', 'services-hero', 'manifesto', 'service-day'] },
  'sophie-daniel': { cover: 'portfolio-02-couple', gallery: ['portfolio-02', 'hero', 'service-partial', 'manifesto'] },
  'grace-matthew': { cover: 'portfolio-03-couple', gallery: ['portfolio-03', 'service-day', 'service-partial', 'services-hero'] },
  'emma-nathan': { cover: 'portfolio-04-couple', gallery: ['portfolio-04', 'about-values', 'manifesto', 'service-full'] },
  'ava-lucas': { cover: 'portfolio-05-couple', gallery: ['portfolio-05', 'hero', 'service-day', 'about-values'] },
  'claire-benjamin': { cover: 'portfolio-06-couple', gallery: ['portfolio-06', 'services-hero', 'about-founder', 'manifesto'] },
}

/** Planning collections → slot, keyed by collection slug. */
export const serviceImages: Record<string, ImageSlot> = {
  'full-service': 'service-full',
  'partial-planning': 'service-partial',
  'day-management': 'service-day',
}

// Every image file in src/assets/images/, resolved by Vite at build time.
const files = import.meta.glob<string>('../assets/images/*.{jpg,jpeg,png,webp,avif}', {
  eager: true,
  import: 'default',
})

const srcByBase: Record<string, string> = {}
for (const [path, url] of Object.entries(files)) {
  const base = path.split('/').pop()!.replace(/\.[^.]+$/, '')
  srcByBase[base] = url
}

/** URL of the slot's photo, or undefined when no file has been added yet. */
export function imageSrc(slot: ImageSlot): string | undefined {
  return srcByBase[images[slot].fileBase]
}
