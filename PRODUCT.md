# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Primary: recruiters and HR staff screening candidates for new-grad and full-time cloud and cyber security roles. They often arrive from a resume or LinkedIn, and need to decide quickly whether Prabhjot is worth contacting.

## Product Purpose

The personal portfolio of Prabhjot Singh Chahal, an IT Engineering Intern and Computer Science graduate in Toronto. It shows experience, projects, skills, education and certifications. Success is a recruiter downloading the resume or getting in touch by email or LinkedIn.

## Positioning

A new grad with real enterprise experience: identity and access management in Entra ID, device management with Intune and Jamf, a Microsoft tenant migration, and an AI platform rollout to 100+ employees at Terrestrial Energy, not only coursework.

## Operating Context

- Live at https://prabhjotchahal.vercel.app. Vercel deploys automatically from `main` on GitHub.
- Viewed alongside the resume PDF and LinkedIn profile, so facts must agree across all three.
- Shared as a link, with a preview image at `public/og-image.png`.

## Capabilities and Constraints

- Single-page React and Vite site. Package commands use pnpm.
- All site content lives in `src/data.ts`, not in `src/App.tsx`.
- An empty list in `src/data.ts` hides that section. Testimonials and Writing are currently hidden.
- Hosting must stay free (Vercel Hobby plan).
- The site is public: no phone number, home address or student number.
- Undecided: whether the current blue accent (`#0077B6`), headshot prominence, and light and dark modes must survive a redesign. They were offered as things to keep and not selected.

## Brand Commitments

- Name: Prabhjot Singh Chahal.
- Keep all existing wording and facts as written unless Prabhjot approves a change.

## Evidence on Hand

- Experience, projects, skills and certifications: `src/data.ts`
- Resume: `public/resume.pdf`
- Headshot: `public/New_Headshot.jpg`
- Real screenshot of the Substreamer app used with the HomeLab server: `public/projects/homelab-substreamer.jpg`
- Laurier logo: `public/laurier-logo.png`
- Badges for AZ-900, AI-900 and Jamf Certified Associate: `public/badges/`
- CompTIA Security+ is in progress, not earned. Do not show its "CERTIFIED" badge.
- `public/projects/hospital-discharge.jpg` is a stand-in stock photo, not a screenshot of the project.
- No testimonials, project demos or public source links exist yet. Do not invent them.

## Product Principles

1. A recruiter should grasp the role, fit and next step within a quick scan.
2. Lead with real enterprise experience.
3. Every claim must be true and match the resume.
4. The resume and contact options are always easy to reach.
