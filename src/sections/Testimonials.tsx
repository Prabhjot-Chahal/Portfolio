import { TESTIMONIALS } from '../data.ts'
import { Section } from '../components/Section.tsx'

export function Testimonials() {
  return (
    <Section id="testimonials" title="What people say">
      <div className="quotes">
        {TESTIMONIALS.map((t) => (
          <figure key={t.quote} className="quote">
            <blockquote>
              <p>{t.quote}</p>
            </blockquote>
            <figcaption>
              <strong>{t.name}</strong>
              <span>{t.role}</span>
            </figcaption>
          </figure>
        ))}
      </div>
    </Section>
  )
}
