import { useEffect, useRef, useState, type FormEvent, type ReactNode, type RefObject } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { AlertCircle, AtSign, Check, ChevronDown, Clock, Globe, Mail, MapPin, MessageCircle } from 'lucide-react'
import { Button } from '../components/Button'
import { Eyebrow } from '../components/Eyebrow'
import { RichText } from '../components/RichText'
import { contactLinks, routes, site } from '../data/site'
import { useDocumentTitle } from '../hooks/useDocumentTitle'
import { useLanguage } from '../i18n/LanguageContext'
import {
  emptyInquiry,
  guessTimezone,
  isRequired,
  submitInquiry,
  validateInquiry,
  type InquiryErrors,
  type InquiryField,
  type InquiryValues,
} from '../lib/inquiry'

/** Aligns the two coloured columns' outer edges with the site's max-w-7xl grid. */
const EDGE_LEFT = 'lg:pl-[max(2.5rem,calc((100vw-80rem)/2+2.5rem))] lg:pr-16'
const EDGE_RIGHT = 'lg:pr-[max(2.5rem,calc((100vw-80rem)/2+2.5rem))] lg:pl-16'

type Status = 'idle' | 'submitting' | 'success' | 'error'

const linkClass = 'text-charcoal underline decoration-gold underline-offset-4 transition-colors hover:text-terracotta'

export default function InquirePage() {
  const { t, lang } = useLanguage()
  const p = t.inquirePage
  useDocumentTitle(p.meta)

  const [searchParams] = useSearchParams()
  const [values, setValues] = useState<InquiryValues>(() => ({
    ...emptyInquiry(),
    service: p.form.fields.service.options.some((o) => o.value === searchParams.get('service'))
      ? (searchParams.get('service') as string)
      : '',
    timezone: guessTimezone(),
  }))
  const [errors, setErrors] = useState<InquiryErrors>({})
  const [attempted, setAttempted] = useState(false)
  const [status, setStatus] = useState<Status>('idle')
  const formRef = useRef<HTMLFormElement>(null)
  const successRef = useRef<HTMLHeadingElement>(null)

  const update = (field: InquiryField, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }))
  }

  // Once the user has tried to submit, re-validate live so errors clear as they type.
  useEffect(() => {
    if (attempted) setErrors(validateInquiry(values))
  }, [values, attempted])

  const onBlur = (field: InquiryField) => {
    if (!values[field] && !attempted) return
    const fieldError = validateInquiry(values)[field]
    setErrors((prev) => {
      const next = { ...prev }
      if (fieldError) next[field] = fieldError
      else delete next[field]
      return next
    })
  }

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault()
    setAttempted(true)
    const found = validateInquiry(values)
    setErrors(found)
    if (Object.keys(found).length > 0) {
      requestAnimationFrame(() => formRef.current?.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus())
      return
    }
    setStatus('submitting')
    try {
      await submitInquiry(values)
      setStatus('success')
    } catch {
      setStatus('error')
    }
  }

  const reset = () => {
    setValues({ ...emptyInquiry(), timezone: guessTimezone() })
    setErrors({})
    setAttempted(false)
    setStatus('idle')
  }

  useEffect(() => {
    if (status !== 'success') return
    successRef.current?.focus()
    successRef.current?.closest('section')?.scrollIntoView({ block: 'start' })
  }, [status])

  const errorCount = Object.values(errors).filter(Boolean).length

  return (
    <div className="grid lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
      {/* ── Left: invitation ── */}
      <aside className={`bg-alabaster px-6 pb-16 pt-14 md:px-10 md:pt-20 ${EDGE_LEFT}`}>
        <div className="lg:sticky lg:top-32">
          <nav aria-label="Breadcrumb" className="animate-rise">
            <ol className="eyebrow flex items-center gap-3 text-taupe">
              <li>
                <Link to={routes.home} className="transition-colors hover:text-charcoal">
                  {t.nav.links.home}
                </Link>
              </li>
              <li aria-hidden className="h-px w-5 bg-gold" />
              <li aria-current="page" className="text-charcoal">
                {t.nav.links.inquire}
              </li>
            </ol>
          </nav>

          <div className="animate-rise mt-12" style={{ animationDelay: '120ms' }}>
            <Eyebrow className="text-terracotta" rule>
              {p.intro.eyebrow}
            </Eyebrow>
            <h1 className="mt-6 text-[2.75rem] leading-[1.04] text-charcoal sm:text-6xl">
              <RichText text={p.intro.title} emClassName="text-terracotta" />
            </h1>
            <p className="mt-7 max-w-md text-taupe">{p.intro.text}</p>
          </div>

          <dl className="animate-rise mt-12 space-y-6 border-t border-hairline pt-10" style={{ animationDelay: '240ms' }}>
            <ContactRow icon={<Clock strokeWidth={1.25} className="size-4" />} label={p.intro.responseLabel}>
              <span className="font-serif text-xl text-charcoal">{p.intro.response}</span>
            </ContactRow>
            <ContactRow icon={<Mail strokeWidth={1.25} className="size-4" />} label={p.intro.emailLabel}>
              <a href={contactLinks.email} className={linkClass}>
                {site.contact.email}
              </a>
            </ContactRow>
            {contactLinks.whatsapp && (
              <ContactRow icon={<MessageCircle strokeWidth={1.25} className="size-4" />} label={p.intro.whatsappLabel}>
                <a href={contactLinks.whatsapp} target="_blank" rel="noreferrer" className={linkClass}>
                  {site.contact.whatsapp}
                </a>
              </ContactRow>
            )}
            {contactLinks.instagram && (
              <ContactRow icon={<AtSign strokeWidth={1.25} className="size-4" />} label={p.intro.instagramLabel}>
                <a href={contactLinks.instagram} target="_blank" rel="noreferrer" className={linkClass}>
                  @{site.contact.instagram}
                </a>
              </ContactRow>
            )}
            <ContactRow icon={<MapPin strokeWidth={1.25} className="size-4" />} label={p.intro.locationLabel}>
              <span className="text-charcoal">{p.intro.location}</span>
            </ContactRow>
            <ContactRow icon={<Globe strokeWidth={1.25} className="size-4" />} label={p.intro.timezoneLabel}>
              <span className="block text-[14px] text-taupe">{p.intro.timezone}</span>
              <FlorenceClock label={p.intro.florenceTime} locale={lang === 'it' ? 'it-IT' : 'en-US'} />
            </ContactRow>
          </dl>

          <blockquote className="mt-12 hidden border-l border-gold pl-6 font-serif text-2xl italic leading-snug text-charcoal lg:block">
            “{p.intro.quote}”
          </blockquote>
        </div>
      </aside>

      {/* ── Right: form ── */}
      <section className={`border-t border-hairline bg-sand px-6 py-16 md:px-10 md:py-20 lg:border-l lg:border-t-0 ${EDGE_RIGHT}`}>
        {status === 'success' ? (
          <Success values={values} headingRef={successRef} onReset={reset} />
        ) : (
          <form ref={formRef} noValidate onSubmit={onSubmit} className="animate-rise mx-auto max-w-2xl lg:mx-0" style={{ animationDelay: '200ms' }}>
            <h2 className="text-4xl leading-[1.08] text-charcoal md:text-5xl">
              <RichText text={p.form.title} emClassName="text-terracotta" />
            </h2>
            <p className="mt-4 text-[13px] text-taupe">{p.form.requiredNote}</p>

            {attempted && errorCount > 0 && (
              <p role="alert" className="mt-8 flex items-center gap-3 border border-terracotta/50 bg-terracotta/[0.06] px-4 py-3 text-[14px] text-terracotta-dark">
                <AlertCircle aria-hidden strokeWidth={1.25} className="size-4 shrink-0" />
                {p.form.errors.summary}
              </p>
            )}

            <div className="mt-10 grid gap-x-6 gap-y-7 sm:grid-cols-2">
              <TextField field="coupleNames" type="text" autoComplete="name" className="sm:col-span-2" {...{ values, errors, update, onBlur }} />
              <TextField field="email" type="email" autoComplete="email" {...{ values, errors, update, onBlur }} />
              <TextField field="phone" type="tel" autoComplete="tel" {...{ values, errors, update, onBlur }} />
              <TextField field="date" type="text" className="sm:col-span-2" {...{ values, errors, update, onBlur }} />
              <SelectField field="region" {...{ values, errors, update, onBlur }} />
              <SelectField field="guests" {...{ values, errors, update, onBlur }} />
              <SelectField field="service" {...{ values, errors, update, onBlur }} />
              <SelectField field="budget" {...{ values, errors, update, onBlur }} />
              <SelectField field="timezone" className="sm:col-span-2" {...{ values, errors, update, onBlur }} />
              <TextField field="vision" multiline className="sm:col-span-2" {...{ values, errors, update, onBlur }} />
            </div>

            {status === 'error' && (
              <p role="alert" className="mt-8 flex items-center gap-3 text-[14px] text-terracotta-dark">
                <AlertCircle aria-hidden strokeWidth={1.25} className="size-4 shrink-0" />
                {p.form.errors.failed}
              </p>
            )}

            <div className="mt-10 flex flex-col gap-6 border-t border-hairline pt-8 sm:flex-row sm:items-center sm:justify-between">
              <p className="max-w-xs text-[12px] leading-relaxed text-taupe">{p.form.privacy}</p>
              <Button type="submit" disabled={status === 'submitting'}>
                {status === 'submitting' ? p.form.submitting : p.form.submit}
              </Button>
            </div>
          </form>
        )}
      </section>
    </div>
  )
}

/* ───────────────────────── Pieces ───────────────────────── */

function ContactRow({ icon, label, children }: { icon: ReactNode; label: string; children: ReactNode }) {
  return (
    <div className="flex gap-4">
      <span aria-hidden className="mt-0.5 flex size-8 shrink-0 items-center justify-center border border-hairline text-terracotta">
        {icon}
      </span>
      <div>
        <dt className="eyebrow text-taupe">{label}</dt>
        <dd className="mt-1.5">{children}</dd>
      </div>
    </div>
  )
}

function FlorenceClock({ label, locale }: { label: string; locale: string }) {
  const format = () =>
    new Intl.DateTimeFormat(locale, { hour: 'numeric', minute: '2-digit', timeZone: site.timeZone }).format(new Date())
  const [time, setTime] = useState(format)

  useEffect(() => {
    setTime(format())
    const id = window.setInterval(() => setTime(format()), 30_000)
    return () => window.clearInterval(id)
  }, [locale])

  return (
    <span className="mt-3 inline-flex items-center gap-2 border border-hairline bg-sand/60 px-3 py-1.5 text-[12px] text-charcoal">
      <span aria-hidden className="size-1.5 rounded-full bg-terracotta" />
      {label}: <span className="font-semibold tabular-nums">{time}</span>
    </span>
  )
}

interface FieldProps {
  field: InquiryField
  values: InquiryValues
  errors: InquiryErrors
  update: (field: InquiryField, value: string) => void
  onBlur: (field: InquiryField) => void
  className?: string
}

const inputBase =
  'block w-full rounded-none border bg-alabaster px-4 py-3.5 text-[15px] text-charcoal placeholder:text-taupe/55 transition-colors duration-300 focus:outline-none focus:ring-0'

function inputState(invalid: boolean) {
  return invalid ? 'border-terracotta focus:border-terracotta-dark' : 'border-hairline hover:border-taupe/40 focus:border-charcoal'
}

function FieldShell({
  field,
  errors,
  className = '',
  children,
}: {
  field: InquiryField
  errors: InquiryErrors
  className?: string
  children: ReactNode
}) {
  const { t } = useLanguage()
  const def = t.inquirePage.form.fields[field]
  const error = errors[field]
  const hint = def.hint
  return (
    <div className={className}>
      <label htmlFor={`inq-${field}`} className="eyebrow block text-charcoal">
        {def.label}
        {isRequired(field) && (
          <span aria-hidden className="ml-1 text-terracotta">
            *
          </span>
        )}
      </label>
      <div className="mt-2.5">{children}</div>
      {hint && !error && (
        <p id={`inq-${field}-hint`} className="mt-2 text-[12px] leading-relaxed text-taupe">
          {hint}
        </p>
      )}
      {error && (
        <p id={`inq-${field}-error`} className="mt-2 flex items-center gap-1.5 text-[12px] text-terracotta-dark">
          <AlertCircle aria-hidden strokeWidth={1.25} className="size-3.5" />
          {t.inquirePage.form.errors[error]}
        </p>
      )}
    </div>
  )
}

function TextField({
  field,
  values,
  errors,
  update,
  onBlur,
  className,
  type = 'text',
  autoComplete,
  multiline = false,
}: FieldProps & { type?: string; autoComplete?: string; multiline?: boolean }) {
  const { t } = useLanguage()
  const def = t.inquirePage.form.fields[field]
  const invalid = Boolean(errors[field])
  const shared = {
    id: `inq-${field}`,
    name: field,
    value: values[field],
    placeholder: 'placeholder' in def ? def.placeholder : undefined,
    required: isRequired(field),
    'aria-invalid': invalid,
    'aria-describedby': invalid ? `inq-${field}-error` : def.hint ? `inq-${field}-hint` : undefined,
    onBlur: () => onBlur(field),
    className: `${inputBase} ${inputState(invalid)}`,
  }

  return (
    <FieldShell field={field} errors={errors} className={className}>
      {multiline ? (
        <textarea {...shared} rows={6} onChange={(e) => update(field, e.target.value)} className={`${shared.className} resize-y leading-relaxed`} />
      ) : (
        <input {...shared} type={type} autoComplete={autoComplete} onChange={(e) => update(field, e.target.value)} />
      )}
    </FieldShell>
  )
}

function SelectField({ field, values, errors, update, onBlur, className }: FieldProps) {
  const { t } = useLanguage()
  const def = t.inquirePage.form.fields[field]
  const invalid = Boolean(errors[field])
  const options = 'options' in def ? def.options : []

  return (
    <FieldShell field={field} errors={errors} className={className}>
      <div className="relative">
        <select
          id={`inq-${field}`}
          name={field}
          value={values[field]}
          required={isRequired(field)}
          aria-invalid={invalid}
          aria-describedby={invalid ? `inq-${field}-error` : def.hint ? `inq-${field}-hint` : undefined}
          onChange={(e) => update(field, e.target.value)}
          onBlur={() => onBlur(field)}
          className={`${inputBase} ${inputState(invalid)} cursor-pointer appearance-none pr-11 ${values[field] ? '' : 'text-taupe/70'}`}
        >
          <option value="">{'placeholder' in def ? def.placeholder : ''}</option>
          {options.map((o) => (
            <option key={o.value} value={o.value} className="text-charcoal">
              {o.label}
            </option>
          ))}
        </select>
        <ChevronDown aria-hidden strokeWidth={1.25} className="pointer-events-none absolute right-4 top-1/2 size-4 -translate-y-1/2 text-taupe" />
      </div>
    </FieldShell>
  )
}

function Success({
  values,
  headingRef,
  onReset,
}: {
  values: InquiryValues
  headingRef: RefObject<HTMLHeadingElement | null>
  onReset: () => void
}) {
  const { t } = useLanguage()
  const s = t.inquirePage.success
  const f = t.inquirePage.form.fields

  const optionLabel = (field: 'region' | 'guests' | 'service' | 'budget' | 'timezone') =>
    f[field].options.find((o) => o.value === values[field])?.label ?? '—'

  const summary = [
    { label: f.email.label, value: values.email },
    { label: f.date.label, value: values.date },
    { label: f.region.label, value: optionLabel('region') },
    { label: f.guests.label, value: optionLabel('guests') },
    { label: f.service.label, value: optionLabel('service') },
    { label: f.budget.label, value: optionLabel('budget') },
  ]

  return (
    <div className="animate-rise mx-auto max-w-2xl lg:mx-0" role="status">
      <span className="flex size-14 items-center justify-center border border-terracotta text-terracotta">
        <Check aria-hidden strokeWidth={1} className="size-7" />
      </span>
      <Eyebrow className="mt-10 text-terracotta" rule>
        {s.eyebrow}
      </Eyebrow>
      <h2 ref={headingRef} tabIndex={-1} className="mt-6 text-5xl leading-[1.04] text-charcoal outline-none md:text-6xl">
        {s.title.split('{names}')[0]}
        <em className="font-serif italic text-terracotta">{values.coupleNames.trim()}</em>
        {s.title.split('{names}')[1]}
      </h2>
      <p className="mt-6 max-w-xl text-taupe">{s.text}</p>
      <p className="mt-3 max-w-xl text-[13px] text-taupe/80">{s.note}</p>

      <div className="mt-12 grid gap-10 border-t border-hairline pt-10 md:grid-cols-2">
        <div>
          <p className="eyebrow text-charcoal">{s.summaryTitle}</p>
          <dl className="mt-5 space-y-4">
            {summary.map((row) => (
              <div key={row.label}>
                <dt className="text-[11px] uppercase tracking-[0.16em] text-taupe">{row.label}</dt>
                <dd className="mt-0.5 font-serif text-lg text-charcoal">{row.value}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div>
          <p className="eyebrow text-charcoal">{s.nextTitle}</p>
          <ol className="mt-5 space-y-5">
            {s.steps.map((step, i) => (
              <li key={step} className="flex gap-4">
                <span className="font-serif text-2xl leading-none text-gold">{String(i + 1).padStart(2, '0')}</span>
                <span className="text-charcoal">{step}</span>
              </li>
            ))}
          </ol>
        </div>
      </div>

      <div className="mt-12 flex flex-col gap-4 sm:flex-row">
        <Button to={routes.portfolio}>{s.primary}</Button>
        <Button variant="ghost-dark" onClick={onReset} arrow={false}>
          {s.secondary}
        </Button>
      </div>
    </div>
  )
}
