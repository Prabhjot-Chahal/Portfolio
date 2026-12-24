import { SKILLS } from '../data.ts'
import { Parts } from '../components/Parts.tsx'
import { Section } from '../components/Section.tsx'

/** The parts list: every skill is a brick, coloured by group. */
export function Skills() {
  return (
    <Section id="skills" title="What I work with">
      <div className="inventory">
        {SKILLS.map((group, i) => (
          <div key={group.group}>
            <h3>{group.group}</h3>
            <Parts items={group.skills} label={`${group.group} skills`} step={4 - (i % 4)} />
          </div>
        ))}
      </div>
    </Section>
  )
}
