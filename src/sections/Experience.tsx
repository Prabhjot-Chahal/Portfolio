import { EXPERIENCE } from '../data.ts'
import { BrickStack } from '../components/Bricks.tsx'
import { Icon } from '../components/Icon.tsx'
import { Parts } from '../components/Parts.tsx'
import { Points } from '../components/Points.tsx'
import { Section } from '../components/Section.tsx'
import { useActiveSection } from '../lib/scroll.ts'
import { STEPS, jobStep } from '../lib/steps.ts'

const IDS = EXPERIENCE.map((_, i) => `step-${jobStep(i)}`)

export function Experience() {
  // The brick for the job you're reading lights up in the big stack
  const active = Number((useActiveSection(IDS) || IDS[0]).replace('step-', ''))

  return (
    <Section id="experience" title="Where I've worked">
      <div className="jobs">
        <div className="jobs-stack">
          <BrickStack count={STEPS.length} active={active} />
        </div>
        <ol className="jobs-list" reversed start={STEPS.length}>
          {EXPERIENCE.map((job, i) => {
            const step = jobStep(i)
            return (
              <li key={step} id={`step-${step}`} className="job">
                <header>
                  <span className="numeral" aria-hidden="true">
                    {step}
                  </span>
                  <div>
                    <h3>{job.role}</h3>
                    <p className="job-org">
                      {job.link ? (
                        <a href={job.link} target="_blank" rel="noopener noreferrer">
                          {job.organization} <Icon name="external" size={16} />
                        </a>
                      ) : (
                        job.organization
                      )}
                    </p>
                    <p className="meta">{[job.dates, job.location].filter(Boolean).join(', ')}</p>
                  </div>
                  <BrickStack className="job-stack" count={step} active={step} />
                </header>
                <Points items={job.points} highlights={job.highlights} step={step} />
                {job.tech && <Parts items={job.tech} label="Tools used" step={step} />}
              </li>
            )
          })}
        </ol>
      </div>
    </Section>
  )
}
