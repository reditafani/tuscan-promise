import { Fragment } from 'react'

interface RichTextProps {
  text: string
  /** Extra classes for the *emphasised* words. */
  emClassName?: string
}

/** Renders `*word*` segments from the translation file as italic serif. */
export function RichText({ text, emClassName = '' }: RichTextProps) {
  const parts = text.split(/(\*[^*]+\*)/g).filter(Boolean)
  return (
    <>
      {parts.map((part, i) =>
        part.startsWith('*') && part.endsWith('*') ? (
          <em key={i} className={`font-serif font-normal italic ${emClassName}`}>
            {part.slice(1, -1)}
          </em>
        ) : (
          <Fragment key={i}>{part}</Fragment>
        ),
      )}
    </>
  )
}
