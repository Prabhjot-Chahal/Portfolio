import { ABOUT, EXPERIENCE } from '../data.ts'

export type Step = { step: number; title: string; dates: string; href: string }

/** Your path from oldest to newest: education first, then each job. Each one is a brick. */
const schools = [...ABOUT.education].reverse()
const jobs = [...EXPERIENCE].reverse()

export const STEPS: Step[] = [
  ...schools.map((s, i) => ({ step: i + 1, title: s.school, dates: s.dates, href: '#about' })),
  ...jobs.map((j, i) => {
    const step = schools.length + i + 1
    return { step, title: j.organization, dates: j.dates, href: `#step-${step}` }
  }),
]

/** The step number for a job, counted from its place in EXPERIENCE (newest first). */
export const jobStep = (index: number) => STEPS.length - index
export const schoolStep = (index: number) => ABOUT.education.length - index
