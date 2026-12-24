import { CERTIFICATIONS } from '../data.ts'
import { Section } from '../components/Section.tsx'
import { asset } from '../lib/assets.ts'

export function Certifications() {
  return (
    <Section id="certifications" title="Certifications">
      <ul className="certs">
        {CERTIFICATIONS.map((cert) => (
          <li key={cert.name}>
            {cert.badge ? (
              <img src={asset(cert.badge)} alt="" width={128} height={128} loading="lazy" />
            ) : (
              <span className="cert-empty" aria-hidden="true" />
            )}
            <h3>
              {cert.link ? (
                <a href={cert.link} target="_blank" rel="noopener noreferrer">
                  {cert.name}
                </a>
              ) : (
                cert.name
              )}
            </h3>
            <p className="meta">
              {cert.issuer}, {cert.year}
            </p>
          </li>
        ))}
      </ul>
    </Section>
  )
}
