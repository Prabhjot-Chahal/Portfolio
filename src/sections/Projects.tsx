import { useState } from 'react'
import { PROJECTS } from '../data.ts'
import type { Project, WorkflowStep } from '../types.ts'
import { Icon } from '../components/Icon.tsx'
import { Parts } from '../components/Parts.tsx'
import { Points } from '../components/Points.tsx'
import { Section } from '../components/Section.tsx'
import { asset } from '../lib/assets.ts'

export function Projects() {
  return (
    <Section id="projects" title="Things I've built" ground="sky">
      {PROJECTS.map((project, i) => (
        <ProjectSpread key={project.title} project={project} colour={i + 2} />
      ))}
    </Section>
  )
}

function ProjectSpread({ project, colour }: { project: Project; colour: number }) {
  const [imageOk, setImageOk] = useState(Boolean(project.image))
  const hasImage = imageOk && project.image

  return (
    <article className={`project ${hasImage ? 'has-image' : ''}`}>
      <div className="project-head">
        <h3>{project.title}</h3>
        <p className="meta">{project.year}</p>
      </div>
      {project.workflow && <Workflow steps={project.workflow} title={project.title} />}
      {hasImage && (
        <img
          className="project-image"
          src={asset(project.image!)}
          alt={project.imageAlt ?? `Screenshot of ${project.title}`}
          loading="lazy"
          width={1600}
          height={900}
          onError={() => setImageOk(false)}
        />
      )}
      <div className="project-text">
        <p className="lead">{project.summary}</p>
        {project.points && <Points items={project.points} step={colour} />}
      </div>
      <div className="project-parts">
        <Parts items={project.tags} label="Built with" step={colour} />
        {(project.live || project.source) && (
          <p className="project-links">
            {project.live && (
              <a href={project.live} target="_blank" rel="noopener noreferrer">
                <Icon name="external" size={18} /> Live demo<span className="sr-only"> of {project.title}</span>
              </a>
            )}
            {project.source && (
              <a href={project.source} target="_blank" rel="noopener noreferrer">
                <Icon name="github" size={18} /> Source code<span className="sr-only"> for {project.title}</span>
              </a>
            )}
          </p>
        )}
      </div>
    </article>
  )
}

/** How the project works, one brick per step, read left to right (top to bottom on phones). */
function Workflow({ steps, title }: { steps: WorkflowStep[]; title: string }) {
  return (
    <ol className="workflow" aria-label={`How ${title} works`}>
      {steps.map(({ label, loop }, i) => (
        <li
          key={label}
          style={{ ['--brick' as string]: `var(--brick-${(i % 4) + 1})`, ['--on-brick' as string]: `var(--on-brick-${(i % 4) + 1})` }}
        >
          <span className="workflow-brick part">
            {label}
            {i < steps.length - 1 && <Icon name="arrowRight" size={24} strokeWidth={3} />}
          </span>
          {loop && (
            <span className="workflow-loop">
              <Icon name="arrowRight" size={22} strokeWidth={3} />
              {loop}
            </span>
          )}
        </li>
      ))}
    </ol>
  )
}
