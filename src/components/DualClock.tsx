import { useNow } from '../hooks/useNow'
import { useLanguage } from '../i18n/LanguageContext'

const ZONES = [
  { key: 'florence', tz: 'Europe/Rome', abbrLocale: 'en-GB' },
  { key: 'newYork', tz: 'America/New_York', abbrLocale: 'en-US' },
] as const

function formatTime(date: Date, tz: string, locale: string) {
  return new Intl.DateTimeFormat(locale, { hour: '2-digit', minute: '2-digit', hour12: locale === 'en-US', timeZone: tz }).format(date)
}

function zoneAbbr(date: Date, tz: string, locale: string) {
  return (
    new Intl.DateTimeFormat(locale, { timeZone: tz, timeZoneName: 'short' })
      .formatToParts(date)
      .find((part) => part.type === 'timeZoneName')?.value ?? ''
  )
}

interface DualClockProps {
  tone?: 'light' | 'dark'
  className?: string
}

/** Florence and New York, side by side. Tabular figures keep the width steady. */
export function DualClock({ tone = 'light', className = '' }: DualClockProps) {
  const { t, lang } = useLanguage()
  const now = useNow()
  const muted = tone === 'light' ? 'text-perla/75' : 'text-tortora-scuro'
  const rule = tone === 'light' ? 'bg-perla/15' : 'bg-hairline'

  return (
    <dl className={`flex items-stretch gap-4 min-[360px]:gap-6 ${className}`}>
      {ZONES.map((zone, i) => (
        <div key={zone.key} className="flex items-stretch gap-4 min-[360px]:gap-6">
          {i > 0 && <span aria-hidden className={`w-px ${rule}`} />}
          <div>
            <dt className={`eyebrow whitespace-nowrap ${muted}`}>
              {t.ui.clocks[zone.key]} <span className="opacity-70">· {zoneAbbr(now, zone.tz, zone.abbrLocale)}</span>
            </dt>
            <dd className="mt-1.5 whitespace-nowrap font-sans text-xl font-normal lining-nums tabular-nums leading-none">
              <time dateTime={now.toISOString()}>
                {formatTime(now, zone.tz, lang === 'it' ? 'it-IT' : zone.tz === 'Europe/Rome' ? 'en-GB' : 'en-US')}
              </time>
            </dd>
          </div>
        </div>
      ))}
    </dl>
  )
}
