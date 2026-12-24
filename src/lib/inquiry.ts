/**
 * Inquiry form model, validation and submission.
 *
 * `submitInquiry` is a stand-in that resolves after a short delay. To receive
 * real inquiries, replace its body with a POST to your form backend
 * (e.g. Netlify Forms, Formspree or a CRM webhook).
 */

export const inquiryFields = [
  'coupleNames',
  'email',
  'phone',
  'date',
  'region',
  'guests',
  'service',
  'budget',
  'timezone',
  'vision',
] as const

export type InquiryField = (typeof inquiryFields)[number]
export type InquiryValues = Record<InquiryField, string>
export type InquiryErrorKey = 'required' | 'email' | 'select' | 'phone'
export type InquiryErrors = Partial<Record<InquiryField, InquiryErrorKey>>

const requiredText: InquiryField[] = ['coupleNames', 'email', 'date', 'budget']
const requiredSelect: InquiryField[] = ['region', 'guests', 'service']

export const emptyInquiry = (): InquiryValues =>
  Object.fromEntries(inquiryFields.map((f) => [f, ''])) as InquiryValues

export function isRequired(field: InquiryField) {
  return requiredText.includes(field) || requiredSelect.includes(field)
}

export function validateInquiry(values: InquiryValues): InquiryErrors {
  const errors: InquiryErrors = {}
  for (const field of requiredText) {
    if (!values[field].trim()) errors[field] = 'required'
  }
  for (const field of requiredSelect) {
    if (!values[field]) errors[field] = 'select'
  }
  if (values.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(values.email.trim())) {
    errors.email = 'email'
  }
  const phone = values.phone.trim()
  if (phone && (!/^[+()\d\s.-]+$/.test(phone) || phone.replace(/\D/g, '').length < 7)) {
    errors.phone = 'phone'
  }
  return errors
}

/** Best-guess time-zone option from the visitor's browser. */
export function guessTimezone(): string {
  try {
    const zone = Intl.DateTimeFormat().resolvedOptions().timeZone
    if (/^America\/(New_York|Detroit|Toronto|Indiana|Kentucky)/.test(zone)) return 'et'
    if (/^America\/(Chicago|Winnipeg|Mexico_City)/.test(zone)) return 'ct'
    if (/^America\/(Denver|Phoenix|Boise|Edmonton)/.test(zone)) return 'mt'
    if (/^America\/(Los_Angeles|Vancouver|Tijuana)/.test(zone)) return 'pt'
    if (/^(America\/(Anchorage|Juneau)|Pacific\/Honolulu)/.test(zone)) return 'akht'
    if (/^Europe\/(London|Dublin)/.test(zone)) return 'uk'
    if (zone.startsWith('Europe/')) return 'cet'
  } catch {
    /* ignore */
  }
  return ''
}

export async function submitInquiry(values: InquiryValues): Promise<void> {
  // Placeholder: simulate a network request.
  await new Promise((resolve) => setTimeout(resolve, 900))
  if (import.meta.env.DEV) console.info('[inquiry] submitted', values)
}
