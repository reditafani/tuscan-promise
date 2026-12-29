/**
 * Site-wide configuration: routes, studio details and launch toggles.
 *
 * Anything marked `DRAFT_REPLACE_WITH_REAL` is a placeholder. Search the
 * project for that tag before launch.
 */

export const routes = {
  home: '/',
  services: '/services',
  portfolio: '/portfolio',
  about: '/about',
  inquire: '/inquire',
} as const

export type RouteKey = keyof typeof routes

/** Order of links in the header, mobile menu and footer. */
export const navOrder: RouteKey[] = ['services', 'portfolio', 'about']

/** Slugs of the three planning collections (match `servicesPage.tiers[].slug`). */
export type CollectionSlug = 'full-service' | 'partial-planning' | 'day-management'

export const site = {
  /**
   * Founder's name as it should appear in signatures and role lines.
   * Leave empty and the site reads cleanly without it (no signature is shown).
   */
  founderName: 'Hannah',

  contact: {
    email: 'hello@lovoglioweddings.com', // DRAFT_REPLACE_WITH_REAL
    /** Display format; the WhatsApp link is built from its digits. Leave empty to hide (hidden for now at the owner's request). */
    whatsapp: '', // DRAFT_REPLACE_WITH_REAL
    /** Handle without the @, e.g. 'lovoglioweddings'. Leave empty to hide (hidden for now at the owner's request). */
    instagram: '', // DRAFT_REPLACE_WITH_REAL
  },

  /** IANA zone used for the "Now in Florence" clock on /inquire. */
  timeZone: 'Europe/Rome',

  /**
   * Home "As Featured In" strip. Keep `false` until there are real, published
   * features; the Editorial Highlights strip is shown in its place.
   * Real outlet names live in `translations.ts` → `home.press.outlets`.
   */
  showPressStrip: false, // DRAFT_REPLACE_WITH_REAL — set true only with real press

  /**
   * Optional starting fees per collection. While empty, Services shows
   * "Custom proposal". Add a value to display "From …" instead, e.g.:
   *   'full-service': '€18,000',
   *   'partial-planning': '€9,500',
   *   'day-management': '€4,500',
   */
  startingFees: {
    // DRAFT_REPLACE_WITH_REAL — only add real, current fees
  } as Partial<Record<CollectionSlug, string>>,
}

/** Link to a wedding on the portfolio page (scrolls to its entry). */
export const weddingHref = (slug: string) => `${routes.portfolio}#${slug}`

export const contactLinks = {
  email: `mailto:${site.contact.email}`,
  whatsapp: site.contact.whatsapp ? `https://wa.me/${site.contact.whatsapp.replace(/\D/g, '')}` : '',
  instagram: site.contact.instagram ? `https://instagram.com/${site.contact.instagram}` : '',
}

/** "Name · Role" when a founder name is set, otherwise just the role. */
export const withFounderName = (role: string) => (site.founderName ? `${site.founderName} · ${role}` : role)
