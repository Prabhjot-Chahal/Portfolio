import type { ReactNode } from 'react'

type SectionProps = { id: string; title: string; ground?: 'sky' | 'page'; children: ReactNode }

/** One page of the booklet: a heading and its content, on a sky or white ground. */
export function Section({ id, title, ground = 'page', children }: SectionProps) {
  return (
    <section id={id} className={`section on-${ground}`} aria-labelledby={`${id}-title`}>
      <div className="container">
        <h2 id={`${id}-title`}>{title}</h2>
        {children}
      </div>
    </section>
  )
}
