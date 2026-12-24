import { useEffect, useRef, useState, type FormEvent, type ReactNode, type RefObject } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import { AlertCircle, ChevronDown } from 'lucide-react'
import { Button } from '../components/Button'
import { DualClock } from '../components/DualClock'
import { EASE } from '../components/EditorialMotion'
import { Monogram } from '../components/Monogram'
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

const linkClass = "relative before:absolute before:-inset-x-2 before:-inset-y-3.5 before:content-[''] text-inchiostro underline decoration-vino/50 underline-offset-4 transition-colors hover:text-vino"

export default function InquirePage() {
  const { t } = useLanguage()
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
    <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
      {/* ── Left: invitation ── */}
      <aside className={`bg-calce px-6 pb-16 pt-12 md:px-10 md:pt-16 ${EDGE_LEFT}`}>
        <div className="lg:sticky lg:top-28">
          <nav aria-label={t.ui.breadcrumb} className="animate-rise">
            <ol className="eyebrow flex items-center gap-3 text-tortora-scuro">
              <li>
                <Link to={routes.home} className="relative transition-colors before:absolute before:-inset-x-2 before:-inset-y-4 before:content-[''] hover:text-inchiostro">
                  {t.nav.links.home}
                </Link>
              </li>
              <li aria-hidden className="h-px w-5 bg-vino" />
              <li aria-current="page" className="text-inchiostro">
                {t.nav.links.inquire}
              </li>
            </ol>
          </nav>

          <div className="animate-rise mt-12" style={{ animationDelay: '120ms' }}>
            <Eyebrow className="text-vino" rule>
              {p.intro.eyebrow}
            </Eyebrow>
            <h1 className="display-lg mt-7 text-inchiostro">
              <RichText text={p.intro.title} emClassName="text-vino" />
            </h1>
            <p className="mt-7 max-w-md text-tortora-scuro">{p.intro.text}</p>
          </div>

          <dl className="animate-rise mt-12 border-t border-inchiostro/15" style={{ animationDelay: '240ms' }}>
            <ContactRow label={p.intro.responseLabel}>
              <span className="accent text-lg not-italic text-inchiostro">{p.intro.response}</span>
            </ContactRow>
            <ContactRow label={p.intro.emailLabel}>
              <a href={contactLinks.email} className={linkClass}>
                {site.contact.email}
              </a>
            </ContactRow>
            {contactLinks.whatsapp && (
              <ContactRow label={p.intro.whatsappLabel}>
                <a href={contactLinks.whatsapp} target="_blank" rel="noopener noreferrer" className={linkClass}>
                  {site.contact.whatsapp}
                </a>
              </ContactRow>
            )}
            {contactLinks.instagram && (
              <ContactRow label={p.intro.instagramLabel}>
                <a href={contactLinks.instagram} target="_blank" rel="noopener noreferrer" className={linkClass}>
                  @{site.contact.instagram}
                </a>
              </ContactRow>
            )}
            <ContactRow label={p.intro.locationLabel}>
              <span className="text-inchiostro">{p.intro.location}</span>
            </ContactRow>
            <ContactRow label={p.intro.timezoneLabel}>
              <span className="block text-[14px] text-tortora-scuro">{p.intro.timezone}</span>
              <DualClock tone="dark" className="mt-4 text-inchiostro" />
            </ContactRow>
          </dl>

          <figure className="mt-14 hidden max-w-sm lg:block">
            <blockquote className="lead italic text-inchiostro">
              <span aria-hidden className="mb-5 block h-px w-12 bg-vino" />
              “{p.intro.quote}”
            </blockquote>
            <figcaption className="eyebrow mt-5 text-tortora-scuro">{p.intro.quoteAuthor}</figcaption>
          </figure>
        </div>
      </aside>

      {/* ── Right: form ── */}
      <section className={`scroll-mt-[68px] border-t border-hairline bg-tortora px-6 py-16 md:px-10 md:py-20 lg:border-l lg:border-t-0 ${EDGE_RIGHT}`}>
        {status === 'success' ? (
          <Success values={values} headingRef={successRef} onReset={reset} />
        ) : (
          <form ref={formRef} noValidate onSubmit={onSubmit} className="animate-rise mx-auto max-w-2xl lg:mx-0" style={{ animationDelay: '200ms' }}>
            <h2 className="display-md text-inchiostro">
              <RichText text={p.form.title} emClassName="text-vino" />
            </h2>
            <p className="meta mt-4 text-tortora-scuro">{p.form.requiredNote}</p>

            {attempted && errorCount > 0 && (
              <p role="alert" className="mt-8 flex items-center gap-3 border-l-2 border-allerta py-1 pl-4 text-[14px] font-medium text-allerta">
                <AlertCircle aria-hidden strokeWidth={1.5} className="size-4 shrink-0" />
                {p.form.errors.summary}
              </p>
            )}

            <div className="mt-12 grid gap-x-10 gap-y-10 sm:grid-cols-2">
              <TextField field="coupleNames" type="text" autoComplete="name" className="sm:col-span-2" {...{ values, errors, update, onBlur }} />
              <TextField field="email" type="email" autoComplete="email" {...{ values, errors, update, onBlur }} />
              <TextField field="phone" type="tel" autoComplete="tel" {...{ values, errors, update, onBlur }} />
              <TextField field="date" type="text" className="sm:col-span-2" {...{ values, errors, update, onBlur }} />
              <SelectField field="region" {...{ values, errors, update, onBlur }} />
              <SelectField field="guests" {...{ values, errors, update, onBlur }} />
              <SelectField field="service" {...{ values, errors, update, onBlur }} />
              <TextField field="budget" type="text" {...{ values, errors, update, onBlur }} />
              <SelectField field="timezone" className="sm:col-span-2" {...{ values, errors, update, onBlur }} />
              <TextField field="vision" multiline className="sm:col-span-2" {...{ values, errors, update, onBlur }} />
            </div>

            {status === 'error' && (
              <p role="alert" className="mt-8 flex items-center gap-3 text-[14px] font-medium text-allerta">
                <AlertCircle aria-hidden strokeWidth={1.5} className="size-4 shrink-0" />
                {p.form.errors.failed}
              </p>
            )}

            <div className="mt-14 flex flex-col gap-6 border-t border-inchiostro/15 pt-8 sm:flex-row sm:items-center sm:justify-between">
              <p className="max-w-xs text-[12px] leading-relaxed text-tortora-scuro">{p.form.privacy}</p>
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

function ContactRow({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="grid gap-1.5 border-b border-hairline py-5 sm:grid-cols-[9rem_1fr] sm:gap-6">
      <dt className="eyebrow pt-1 text-tortora-scuro">{label}</dt>
      <dd>{children}</dd>
    </div>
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

/** Stationery fields: no box, a single ruled line that a vino (or alert crimson) stroke draws across on focus. */
const filledType = 'font-serif text-[1.05rem]'

const inputBase =
  'peer block w-full rounded-none border-0 border-b bg-transparent px-0 py-3 text-inchiostro placeholder:font-sans placeholder:text-base placeholder:text-tortora-scuro transition-colors duration-300 focus:outline-none focus:ring-0'

function inputState(invalid: boolean) {
  return invalid ? 'border-allerta' : 'border-inchiostro/65 hover:border-inchiostro/80'
}

function FocusLine({ invalid }: { invalid: boolean }) {
  return (
    <span
      aria-hidden
      className={`pointer-events-none absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] peer-focus:scale-x-100 ${
        invalid ? 'bg-allerta' : 'bg-vino'
      }`}
    />
  )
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
      <label htmlFor={`inq-${field}`} className={`eyebrow block transition-colors duration-300 ${error ? 'text-allerta' : 'text-tortora-scuro'}`}>
        {def.label}
        {isRequired(field) && (
          <span aria-hidden className="ml-1 text-vino">
            *
          </span>
        )}
      </label>
      <div className="relative mt-1">{children}</div>
      {hint && !error && (
        <p id={`inq-${field}-hint`} className="mt-2 text-[12px] leading-relaxed text-tortora-scuro">
          {hint}
        </p>
      )}
      {error && (
        <p id={`inq-${field}-error`} className="mt-2 flex items-center gap-1.5 text-[12px] font-medium tracking-wide text-allerta">
          <AlertCircle aria-hidden strokeWidth={1.5} className="size-3.5 shrink-0" />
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
    className: `${inputBase} ${filledType} ${inputState(invalid)}`,
  }

  return (
    <FieldShell field={field} errors={errors} className={className}>
      {multiline ? (
        <textarea {...shared} rows={5} onChange={(e) => update(field, e.target.value)} className={`${shared.className} resize-y leading-relaxed`} />
      ) : (
        <input {...shared} type={type} autoComplete={autoComplete} onChange={(e) => update(field, e.target.value)} />
      )}
      <FocusLine invalid={invalid} />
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
          className={`${inputBase} ${inputState(invalid)} cursor-pointer appearance-none pr-9 ${values[field] ? filledType : 'text-base text-tortora-scuro'}`}
        >
          <option value="">{'placeholder' in def ? def.placeholder : ''}</option>
          {options.map((o) => (
            <option key={o.value} value={o.value} className="text-inchiostro">
              {o.label}
            </option>
          ))}
        </select>
        <FocusLine invalid={invalid} />
        <ChevronDown aria-hidden strokeWidth={1.25} className="pointer-events-none absolute right-0 top-1/2 size-4 -translate-y-1/2 text-tortora-scuro" />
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

  const optionLabel = (field: 'region' | 'guests' | 'service' | 'timezone') =>
    f[field].options.find((o) => o.value === values[field])?.label ?? '—'

  const summary = [
    { label: f.email.label, value: values.email },
    { label: f.date.label, value: values.date },
    { label: f.region.label, value: optionLabel('region') },
    { label: f.guests.label, value: optionLabel('guests') },
    { label: f.service.label, value: optionLabel('service') },
    { label: f.budget.label, value: values.budget.trim() || '—' },
  ]

  return (
    <div className="animate-rise mx-auto max-w-2xl lg:mx-0" role="status">
      <div className="flex items-center gap-5 text-inchiostro">
        <Monogram className="text-4xl" />
        <motion.span
          aria-hidden
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 1.4, ease: EASE, delay: 0.2 }}
          className="h-px flex-1 origin-left bg-vino/60"
        />
      </div>
      <Eyebrow className="mt-12 text-vino" rule>
        {s.eyebrow}
      </Eyebrow>
      <h2 ref={headingRef} tabIndex={-1} className="display-lg mt-6 text-inchiostro outline-none">
        {s.title.split('{names}')[0]}
        <em className="font-serif italic text-vino">{values.coupleNames.trim()}</em>
        {s.title.split('{names}')[1]}
      </h2>
      <p className="mt-6 max-w-xl text-tortora-scuro">{s.text}</p>
      <p className="meta mt-3 max-w-xl text-tortora-scuro">{s.note}</p>

      <div className="mt-14 grid gap-12 border-t border-inchiostro/15 pt-10 md:grid-cols-2">
        <div>
          <p className="eyebrow text-inchiostro">{s.summaryTitle}</p>
          <dl className="mt-4">
            {summary.map((row) => (
              <div key={row.label} className="border-b border-hairline py-3">
                <dt className="eyebrow text-tortora-scuro">{row.label}</dt>
                <dd className="mt-0.5 font-serif text-[1.05rem] text-inchiostro">{row.value}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div>
          <p className="eyebrow text-inchiostro">{s.nextTitle}</p>
          <ol className="mt-4">
            {s.steps.map((step, i) => (
              <li key={step} className="flex gap-4 border-b border-hairline py-4">
                <span className="numeral text-xl text-tortora-scuro">{String(i + 1).padStart(2, '0')}</span>
                <span className="text-inchiostro">{step}</span>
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
