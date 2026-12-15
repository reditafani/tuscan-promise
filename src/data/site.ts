/**
 * Routes and studio contact details shared across the site.
 * Contact details are placeholders — replace before launch.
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

export const site = {
  email: 'hello@tuscanpromise.com',
  /** IANA zone used for the "Currently in Florence" clock on /inquire. */
  timeZone: 'Europe/Rome',
}

/** Link to a portfolio wedding (opens its story drawer). */
export const weddingHref = (slug: string) => `${routes.portfolio}?wedding=${slug}`
