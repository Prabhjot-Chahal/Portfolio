import { ABOUT, SITE } from '../data.ts'
import { Section } from '../components/Section.tsx'
import { BrickStack } from '../components/Bricks.tsx'
import { asset } from '../lib/assets.ts'
import { schoolStep } from '../lib/steps.ts'

export function About() {
  return (
    <Section id="about" title="A little about me" ground="sky">
      <div className="about">
        <div className="about-text">
          {SITE.pitch && <p className="lead">{SITE.pitch}</p>}
          {ABOUT.paragraphs.map((p) => (
            <p key={p}>{p}</p>
          ))}
          {ABOUT.facts.map((fact) => (
            <p key={fact.label} className="fact">
              {fact.label}: <strong>{fact.value}</strong>
            </p>
          ))}
        </div>
        {ABOUT.education.map((school, i) => (
          <div key={school.school} className="school">
            <div className="school-step">
              <span className="numeral" aria-hidden="true">
                {schoolStep(i)}
              </span>
              <BrickStack count={schoolStep(i)} active={schoolStep(i)} />
            </div>
            {school.logo && <img src={asset(school.logo)} alt="" width={576} height={173} loading="lazy" />}
            <h3>{school.school}</h3>
            <p>{school.degree}</p>
            <p className="meta">{[school.dates, school.location].filter(Boolean).join(', ')}</p>
            {school.details?.map((d) => (
              <p key={d} className="meta">
                {d}
              </p>
            ))}
          </div>
        ))}
      </div>
    </Section>
  )
}
