import { motion, useReducedMotion, useScroll, useTransform, type Variants } from 'framer-motion'
import { useRef, type ReactNode } from 'react'

/**
 * Editorial motion primitives.
 *
 * Calm, slow and only on first view: every reveal uses `once: true` and
 * `amount: 'some'`, so a tall block on a small screen is never left
 * invisible. <MotionConfig reducedMotion="user"> in main.tsx turns the
 * movement off for visitors who prefer reduced motion. Opacity fades stay.
 */

export const EASE = [0.22, 1, 0.36, 1] as const
export const VIEWPORT = { once: true, amount: 'some', margin: '0px 0px -8% 0px' } as const

const tags = {
  div: motion.div,
  li: motion.li,
  section: motion.section,
  article: motion.article,
  header: motion.header,
  p: motion.p,
  span: motion.span,
  ul: motion.ul,
  ol: motion.ol,
  figure: motion.figure,
}

type Tag = keyof typeof tags

interface RevealProps {
  children: ReactNode
  as?: Tag
  className?: string
  /** Delay in ms, for staggering siblings. */
  delay?: number
  /** Vertical travel in px. */
  y?: number
}

/** Calm upward reveal for type and blocks: y 18 → 0 with an editorial ease. */
export function Reveal({ children, as = 'div', className = '', delay = 0, y = 18 }: RevealProps) {
  const Component = tags[as]
  return (
    <Component
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={VIEWPORT}
      transition={{ duration: 1.05, ease: EASE, delay: delay / 1000 }}
    >
      {children}
    </Component>
  )
}

interface ImageRevealProps {
  children: ReactNode
  className?: string
  delay?: number
  /** Curtain direction. */
  from?: 'bottom' | 'left' | 'right'
}

const curtain: Record<NonNullable<ImageRevealProps['from']>, string> = {
  bottom: 'inset(100% 0% 0% 0%)',
  left: 'inset(0% 100% 0% 0%)',
  right: 'inset(0% 0% 0% 100%)',
}

/** Masked curtain reveal for photographs, with a slow settle from 1.04 → 1. */
export function ImageReveal({ children, className = '', delay = 0, from = 'bottom' }: ImageRevealProps) {
  return (
    <motion.div
      className={`overflow-hidden ${className}`}
      initial={{ clipPath: curtain[from] }}
      whileInView={{ clipPath: 'inset(0% 0% 0% 0%)' }}
      viewport={VIEWPORT}
      transition={{ duration: 1.3, ease: EASE, delay: delay / 1000 }}
    >
      <motion.div
        initial={{ scale: 1.04 }}
        whileInView={{ scale: 1 }}
        viewport={VIEWPORT}
        transition={{ duration: 1.8, ease: EASE, delay: delay / 1000 }}
      >
        {children}
      </motion.div>
    </motion.div>
  )
}

interface ParallaxProps {
  children: ReactNode
  className?: string
  /** Total travel in px across the element's pass through the viewport. */
  distance?: number
}

/** Restrained scroll parallax: a few dozen pixels of depth, never more. */
export function Parallax({ children, className = '', distance = 60 }: ParallaxProps) {
  const ref = useRef<HTMLDivElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : distance])
  return (
    <div ref={ref} className={`overflow-hidden ${className}`}>
      <motion.div style={{ y }} className="h-full w-full will-change-transform">
        {children}
      </motion.div>
    </div>
  )
}

/** Parent/child variants for staggered lists (menus, ledgers). */
export const staggerParent: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.07, delayChildren: 0.12 } },
}

export const staggerChild: Variants = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { duration: 0.9, ease: EASE } },
}

/** Route-level fade for page transitions. */
export const pageVariants: Variants = {
  initial: { opacity: 0, y: 12 },
  enter: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE } },
  exit: { opacity: 0, transition: { duration: 0.25, ease: 'easeOut' } },
}
