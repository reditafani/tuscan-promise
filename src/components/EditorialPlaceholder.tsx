import { Camera } from 'lucide-react'
import { useState } from 'react'
import { imageSrc, images, type ImageSlot } from '../data/images'
import { useLanguage } from '../i18n/LanguageContext'

type Tone = 'light' | 'dark'

interface EditorialPlaceholderProps {
  /** Intended photo ratio, e.g. "16:9" or "4:5". Shown as a badge and used for sizing. */
  ratio: string
  /** What photograph belongs in this frame. */
  label: string
  /** `light` for light bands, `dark` for dark bands. */
  tone?: Tone
  /** Fill the parent instead of sizing by `ratio` (e.g. hero backdrop). */
  fill?: boolean
  /** Where to place the icon + description. */
  labelPosition?: 'center' | 'bottom'
  /** Photo slot from src/data/images.ts. Shows the photo when its file exists. */
  slot?: ImageSlot
  /** Above-the-fold photo: load eagerly with high fetch priority. */
  priority?: boolean
  /** Darken the photo with a Verde Bosco Notte gradient so light text on top stays legible. */
  scrim?: boolean
  /** `contain` shows the whole photo inside the frame (used by the gallery stepper). */
  fit?: 'cover' | 'contain'
  className?: string
}

const tones: Record<Tone, { surface: string; frame: string; tick: string; ink: string; badge: string; texture: string }> = {
  light: {
    surface: 'bg-velo',
    frame: 'border-tortora-scuro/30',
    tick: 'border-vino/50',
    ink: 'text-tortora-scuro',
    badge: 'border-tortora-scuro/30 text-tortora-scuro bg-velo/80',
    texture:
      'radial-gradient(120% 90% at 30% 20%, rgba(249,248,248,0.55) 0%, rgba(249,248,248,0) 60%), repeating-linear-gradient(135deg, rgba(93,85,84,0.05) 0 1px, transparent 1px 14px)',
  },
  dark: {
    surface: 'bg-bosco-velo',
    frame: 'border-perla/15',
    tick: 'border-cipria/70',
    ink: 'text-perla/75',
    badge: 'border-perla/20 text-perla/75 bg-bosco-velo/70',
    texture:
      'radial-gradient(110% 80% at 70% 30%, rgba(206,181,167,0.10) 0%, rgba(206,181,167,0) 60%), repeating-linear-gradient(135deg, rgba(247,245,244,0.035) 0 1px, transparent 1px 16px)',
  },
}

export function EditorialPlaceholder({
  ratio,
  label,
  tone = 'light',
  fill = false,
  labelPosition = 'center',
  slot,
  priority = false,
  scrim = false,
  fit = 'cover',
  className = '',
}: EditorialPlaceholderProps) {
  const { t, lang } = useLanguage()
  const s = tones[tone]
  const [w, h] = ratio.split(':').map(Number)
  const src = slot ? imageSrc(slot) : undefined
  const [loaded, setLoaded] = useState(false)

  if (slot && src) {
    const def = images[slot]
    return (
      <figure
        className={`relative m-0 overflow-hidden rounded-none ${s.surface} ${fill ? 'h-full w-full' : 'w-full'} ${className}`}
        style={fill ? undefined : { aspectRatio: `${w} / ${h}` }}
      >
        <img
          src={src}
          alt={def.alt[lang]}
          loading={priority ? 'eager' : 'lazy'}
          fetchPriority={priority ? 'high' : 'auto'}
          decoding="async"
          onLoad={() => setLoaded(true)}
          ref={(el) => {
            if (el?.complete && el.naturalWidth > 0) setLoaded(true)
          }}
          className={`absolute inset-0 h-full w-full ${fit === 'contain' ? 'object-contain' : 'object-cover'} transition-opacity duration-700 ease-out ${loaded ? 'opacity-100' : 'opacity-0'}`}
          style={{ objectPosition: def.objectPosition ?? 'center' }}
        />
        {scrim && (
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(24,38,31,0.66)_0%,rgba(24,38,31,0.4)_40%,rgba(24,38,31,0.42)_62%,rgba(24,38,31,0.8)_100%)]"
          />
        )}
      </figure>
    )
  }

  return (
    <figure
      role="img"
      aria-label={`${t.common.photoTag} ${ratio}: ${label}`}
      className={`relative m-0 overflow-hidden rounded-none ${s.surface} ${fill ? 'h-full w-full' : 'w-full'} ${className}`}
      style={fill ? undefined : { aspectRatio: `${w} / ${h}` }}
    >
      {/* Texture */}
      <div aria-hidden className="absolute inset-0" style={{ backgroundImage: s.texture }} />

      {/* Inner frame + corner ticks */}
      <div aria-hidden className={`absolute inset-3 border sm:inset-4 ${s.frame}`}>
        {(['-left-px -top-px border-l border-t', '-right-px -top-px border-r border-t', '-bottom-px -left-px border-b border-l', '-bottom-px -right-px border-b border-r'] as const).map(
          (pos) => (
            <span key={pos} className={`absolute size-3 ${s.tick} ${pos}`} />
          ),
        )}
      </div>

      {/* Ratio badge + tag — top for framed images, bottom-right when the frame sits under an overlay bar */}
      <div
        aria-hidden
        className={`absolute flex gap-4 ${
          labelPosition === 'bottom'
            ? 'bottom-6 right-6 items-center sm:bottom-8 sm:right-8'
            : 'inset-x-6 top-6 items-start justify-between sm:inset-x-8 sm:top-8'
        }`}
      >
        <span className={`border px-2 py-1 text-[10px] font-medium tracking-[0.18em] ${s.badge}`}>{ratio}</span>
        <span className={`text-[10px] font-medium uppercase tracking-[0.18em] ${s.ink}`}>{t.common.photoTag}</span>
      </div>

      {/* Icon + description */}
      <figcaption
        aria-hidden
        className={
          labelPosition === 'center'
            ? `absolute inset-0 flex flex-col items-center justify-center gap-4 px-10 text-center ${s.ink}`
            : `absolute bottom-6 left-6 right-32 flex items-center gap-3 sm:bottom-8 sm:left-8 sm:right-40 ${s.ink}`
        }
      >
        <Camera strokeWidth={1} className={labelPosition === 'center' ? 'size-7' : 'size-4 shrink-0'} />
        <span
          className={
            labelPosition === 'center'
              ? 'max-w-[26ch] font-serif text-base italic leading-snug sm:text-lg'
              : 'font-serif text-sm italic leading-snug'
          }
        >
          {label}
        </span>
      </figcaption>
    </figure>
  )
}
