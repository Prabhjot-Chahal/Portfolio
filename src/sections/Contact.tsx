import { useState } from 'react'
import { CONTACT, SITE, SOCIALS } from '../data.ts'
import { BrickStack } from '../components/Bricks.tsx'
import { Icon } from '../components/Icon.tsx'
import { asset } from '../lib/assets.ts'
import { STEPS } from '../lib/steps.ts'

/** The last page: the next step, with its brick still waiting. */
export function Contact() {
  const [copied, setCopied] = useState(false)
  // Email already has its own button, so only the other links are listed
  const links = SOCIALS.filter((link) => !link.url.startsWith('mailto:'))

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(SITE.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      window.location.href = `mailto:${SITE.email}`
    }
  }

  return (
    <section id="contact" className="section contact" aria-labelledby="contact-title">
      <div className="container">
        <div className="contact-step">
          <span className="numeral" aria-hidden="true">
            {STEPS.length + 1}
          </span>
          <BrickStack count={STEPS.length} active={0} next />
        </div>
        <div>
          <h2 id="contact-title">{CONTACT.heading}</h2>
          <p className="lead">{CONTACT.message}</p>
          <div className="contact-actions">
            {SITE.email && (
              <>
                <a className="button button-ink" href={`mailto:${SITE.email}`}>
                  <Icon name="mail" size={20} />
                  Email me
                </a>
                <button type="button" className="button button-line" onClick={copyEmail}>
                  <Icon name={copied ? 'check' : 'copy'} size={20} />
                  {copied ? 'Copied!' : SITE.email}
                </button>
              </>
            )}
            <span className="sr-only" aria-live="polite">
              {copied ? 'Email address copied' : ''}
            </span>
          </div>
          <p className="contact-links">
            {links.map((link) => (
              <a key={link.url} href={link.url} target="_blank" rel="noopener noreferrer">
                <Icon name={link.icon} size={22} />
                {link.label}
              </a>
            ))}
            {SITE.resume && (
              <a href={asset(SITE.resume)} download>
                <Icon name="download" size={22} />
                Download resume
              </a>
            )}
          </p>
        </div>
      </div>
    </section>
  )
}
