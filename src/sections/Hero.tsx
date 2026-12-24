import { useState } from 'react'
import { SITE } from '../data.ts'
import { BrickStack } from '../components/Bricks.tsx'
import { asset } from '../lib/assets.ts'
import { STEPS } from '../lib/steps.ts'

/** The top of the page: who you are, and your path so far as numbered building steps. */
export function Hero() {
  const [photoOk, setPhotoOk] = useState(Boolean(SITE.photo))

  return (
    <section id="top" className="hero on-sky" aria-label="Introduction">
      <div className="container">
        <div className="hero-intro">
          {photoOk && (
            <img
              className="hero-photo"
              src={asset(SITE.photo)}
              alt={`Portrait of ${SITE.name}`}
              width={400}
              height={400}
              onError={() => setPhotoOk(false)}
            />
          )}
          <div className="hero-name">
            <h1>{SITE.name}</h1>
            <p>
              {SITE.headline}
              {SITE.location && <span className="hero-location">{SITE.location}</span>}
            </p>
          </div>
          <div className="callout">
            {SITE.availability && <p>{SITE.availability}</p>}
            <a className="button button-ink" href="#contact">
              Get in touch
            </a>
          </div>
        </div>

        <ol className="steps">
          {STEPS.map(({ step, title, dates, href }) => (
            <li key={step}>
              <a href={href}>
                <span className="numeral" aria-hidden="true">
                  {step}
                </span>
                <BrickStack count={step} active={step} next={step === STEPS.length} />
                <span>
                  <span className="step-title">{title}</span>
                  <span className="step-dates">{dates}</span>
                </span>
              </a>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
