// ==============================================================
//  BUILD A PORTFOLIO
//  This is the only file you need to edit to make the site yours.
//
//  HOW IT WORKS
//  - Change the text inside the quotes. Keep the quotes and commas.
//  - Save the file. If the site is running (pnpm dev), the page in
//    your browser updates right away.
//  - On GitHub, click "Commit changes" and your live site updates
//    on its own within a minute or so.
//  - Anything after // is a note to you. The code ignores it.
//
//  HIDING A SECTION
//  Every list below can be emptied, like  export const TESTIMONIALS: Testimonial[] = []
//  An empty section disappears from the page and from the menu.
//
//  PRIVACY: this site is public. Do not include your phone number,
//  home address, or student number here or in your resume file.
// ==============================================================

import type {
  About,
  Certification,
  Contact,
  Job,
  Project,
  Site,
  SkillGroup,
  SocialLink,
  Testimonial,
  Theme,
  Writing,
} from './types.ts'

// --------------------------------------------------------------
// 1. THE BASICS
// This fills in the top of the page (the "hero"), the browser
// tab, and the preview card people see when you share your link.
// --------------------------------------------------------------
export const SITE: Site = {
  name: 'Prabhjot Singh Chahal',
  headline: 'IT Engineering Intern and Computer Science Graduate', // what you do, in a few words
  pitch:
    'I am a forever learner who loves solving complex problems and building innovative solutions.', // 1 or 2 sentences
  location: 'Toronto, ON',
  availability: 'Open to new grad positions and full time roles', // or "" to hide the badge
  photo: 'New_Headshot.jpg', // a headshot in the public/ folder, or "" to hide it
  resume: 'resume.pdf', // your resume as a PDF in public/ (powers the "Resume" button)
  email: 'prabhjot.c100@gmail.com', // used by the "Get in touch" and "Email me" buttons

  // For search engines and link previews (LinkedIn, Slack, iMessage, ...)
  url: 'https://prabhjotchahal.vercel.app', // your live site address once it's online, e.g. "https://yourname.dev"
  description: 'Portfolio of Prabhjot Singh Chahal: projects, experience, and how to get in touch.',
  socialImage: 'og-image.png', // a 1200 x 630 picture in public/ shown in link previews
  favicon: 'favicon.svg', // the little icon in the browser tab: an emoji, a file in public/ like "favicon.png", or "" for none
}

// --------------------------------------------------------------
// 2. YOUR LOOK
// Colours are hex codes. Pick ones you like at https://coolors.co
// --------------------------------------------------------------
export const THEME: Theme = {
  bricks: ['#FFD02E', '#2F6FE0', '#1FA35B', '#D62B22'], // one colour per step, in order. The text on them turns black or white by itself
  mode: 'system', // "system" follows the visitor's device, or force "light" / "dark"
}

// --------------------------------------------------------------
// 3. YOUR LINKS
// Shown in the hero and the contact section.
// icon can be: "github", "linkedin", "x", "instagram", "youtube",
// "bluesky", "mail", or "website". Only keep what you want public.
// --------------------------------------------------------------
export const SOCIALS: SocialLink[] = [
  { label: 'GitHub', url: 'https://github.com/Prabhjot-Chahal', icon: 'github' },
  { label: 'LinkedIn', url: 'https://www.linkedin.com/in/prabhjot-chahal/', icon: 'linkedin' },
  { label: 'Email', url: 'mailto:prabhjot.c100@gmail.com', icon: 'mail' },
]

// --------------------------------------------------------------
// 4. ABOUT YOU (AND YOUR EDUCATION)
// 2 or 3 short paragraphs in your own voice: who you are, what you
// study or do, what you're aiming for, and one strength.
// "facts" are quick details shown next to it. Use [] to hide them.
// "education" shows under your paragraphs, one {...} block per school.
//   "courses" is optional: each one is printed on a brick.
//   "details" is optional: extra lines such as GPA or awards.
//   Use [] to hide it.
// --------------------------------------------------------------
export const ABOUT: About = {
  paragraphs: [
    "Outside of work I'm building personal projects such as my Homelab, playing sports, and exploring nature. I also enjoy learning new skills and technologies, and sharing my knowledge with others.",
  ],
  facts: [],
  education: [
    {
      school: 'Wilfrid Laurier University',
      degree: 'Bachelor of Science Honours Computer Science with a Minor in UX Design',
      location: 'Waterloo, ON',
      dates: '2021 to 2026',
      courses: ['Data Structures & Algorithms', 'AI', 'Operating Systems', 'Databases'],
    },
  ],
}

// --------------------------------------------------------------
// 5. SKILLS
// Group them however makes sense. Each skill becomes a small tag.
// --------------------------------------------------------------
export const SKILLS: SkillGroup[] = [
  { group: 'Security & Identity', skills: ['IAM', 'Entra ID (SSO)', 'RBAC', 'Least privilege', 'Endpoint compliance', 'SSH key auth', 'VPN'] },
  { group: 'Cloud & Infrastructure', skills: ['Microsoft Azure', 'Microsoft 365', 'Docker', 'Linux (Ubuntu)', 'DHCP', 'NetworkManager'] },
  { group: 'Automation & ITSM', skills: ['Ansible', 'Azure DevOps', 'n8n', 'Microsoft Intune', 'Jamf', 'ServiceNow'] },
  { group: 'Languages & Tools', skills: ['Python', 'PowerShell', 'Java', 'C', 'SQL', 'JavaScript', 'R'] },
]

// --------------------------------------------------------------
// 6. EXPERIENCE
// Newest first. Each {...} block is one entry. To add another, copy
// a whole block (including the comma after it) and paste it below.
//
// Write each point like this:  action verb + what you did + result.
// Example: "Organized a 40-person workshop, with 90% positive feedback"
// Include jobs, internships, volunteering, and leadership roles.
// "link", "tech" and "highlights" are optional. Delete those lines if you don't need them.
// "highlights" are phrases from your points to show in bold. Copy them exactly.
// Steps on the page are numbered from oldest to newest, starting with your education.
// --------------------------------------------------------------
export const EXPERIENCE: Job[] = [
  {
    role: 'IT Engineering Intern',
    organization: 'Terrestrial Energy',
    location: 'Oakville, ON',
    dates: 'Jan 2026 to Present',
    points: [
      'Rolled out Claude, an enterprise AI platform, to 100+ employees with 80-85% adoption at launch by automating access and permission provisioning with Ansible and providing onsite support.',
      'Supported audit and compliance readiness for $1M+ in enterprise IT assets by managing asset lifecycle and inventory in ServiceNow and reviewing NIST guidance ahead of a scheduled audit.',
      'Enforced endpoint security policies and device compliance across 150+ devices by automating deployment, configuration, and software distribution with Microsoft Intune and Jamf.',
      'Maintained zero downtime during a Microsoft tenant migration by validating identity and access management (IAM) controls in Entra ID, including SSO, trusted devices, and license provisioning.',
      'Reduced manual effort by automating repetitive IT tasks with Python and PowerShell, and documented processes in ServiceNow KB articles and user guides.',
    ],
    highlights: ['100+ employees', '80-85% adoption', '$1M+', '150+ devices', 'zero downtime'],
    tech: ['Ansible', 'Entra ID', 'Microsoft Azure', 'Microsoft Intune', 'Jamf', 'Python', 'PowerShell', 'ServiceNow'],
  },
  {
    role: 'Director of Events',
    organization: 'Laurier Computing Society',
    location: 'Waterloo, ON',
    dates: 'Jan 2025 to Dec 2025',
    points: [
      'Delivered ~15 events in a semester despite last-minute room and budget changes by working out solutions with school management and the finance team and keeping attendees informed.',
      'Brought together 200+ attendees across alumni speaker nights, course-prep workshops and group study sessions by helping lead a 6-person events team.',
      'Grew event attendance enough to earn a larger food budget the next semester by meeting with 6 outreach members to build our social media presence.',
    ],
    highlights: ['~15 events', '200+ attendees', '6-person events team', 'larger food budget'],
  },
  {
    role: 'IT Support Specialist',
    organization: 'Cloud Infra Sec Solutions',
    location: 'Brampton, ON',
    dates: 'May 2024 to Aug 2024',
    points: [
      'Resolved 50+ technical support requests while maintaining a 90% customer satisfaction rating.',
      'Accelerated response to a phishing campaign by correlating 5 tickets within 10 minutes, escalating to the security team, and issuing a company-wide advisory within 30 minutes.'
    ],
    highlights: ['50+ technical support requests', '90% customer satisfaction', 'within 10 minutes', 'within 30 minutes'],
    tech: ['Incident Response', 'Troubleshooting', 'ITSM'],
  },
]

// --------------------------------------------------------------
// 7. PROJECTS
// Show your best 3 to 6. For each, say the problem, what you did,
// and the outcome. "tags" are the tools or topics you used.
// - summary:  one sentence on what it is. points: the details, one per line.
// - workflow: optional steps, drawn as a diagram.
// - image:    a picture in public/ (a 16:9 screenshot works best). Optional.
// - imageAlt: a short description of the picture for screen readers.
// - live:     a link to try it. source: a link to the code. Both optional.
// --------------------------------------------------------------
export const PROJECTS: Project[] = [
  {
    title: 'Hospital Discharge & Follow-Up Agent',
    year: '2025',
    summary: 'A multi-agent AI decision-support system that streamlines patient discharge by drafting summaries, simplifying medical instructions, and scheduling follow-ups.',
    points: [
      'Built with privacy and security by design: role-based access controls (MD, RN, Clerk) and audit logging, aligned with PHIPA/HIPAA.',
      'n8n workflows queue automated email and simulated SMS reminders, designed to reduce clinician administrative workload and improve patient communication.',
    ],
    // Drawn as a row of labelled bricks instead of a picture. "loop" adds a "go back" note.
    workflow: [
      { label: 'Simplify the instructions' },
      { label: 'Check the reading grade', loop: 'Too hard to read? Simplify again' },
      { label: 'Clinician approves or rejects' },
      { label: 'Queue email and SMS' },
      { label: 'Save to the audit log' },
    ],
    tags: ['Python', 'JavaScript', 'HTML/CSS', 'MySQL', 'n8n', 'Multi-agent AI'],
    // source: 'https://github.com/Prabhjot-Chahal/REPO-NAME', // add if the repo is public
  },
  {
    title: 'Secure HomeLab Server',
    year: '2026',
    summary: 'A hardened, fully headless Ubuntu server.',
    points: [
      'SSH uses key-based authentication only, with password logins turned off.',
      'A self-hosted Docker service (Navidrome) is reachable from my phone over an encrypted Tailscale (WireGuard) VPN, with no ports exposed to the internet.',
      'Separate admin and standard accounts enforce least privilege.',
      'I also restored lost IPv4 connectivity by fixing a misconfigured NetworkManager profile and removing conflicting netplan profiles, then set a DHCP reservation so the server keeps a stable IP across reboots.',
    ],
    image: 'projects/homelab-substreamer.jpg',
    imageAlt: 'The Substreamer mobile app streaming music from my home server',
    tags: ['Ubuntu Linux', 'SSH', 'Docker', 'Tailscale VPN', 'NetworkManager', 'RBAC'],
    // source: 'https://github.com/Prabhjot-Chahal/REPO-NAME', // add if you have a write-up or repo
  },
]

// --------------------------------------------------------------
// 8. EXTRAS (OPTIONAL)
// Nice to have, but not required. Use [] to hide any of them.
// --------------------------------------------------------------

// Certifications and awards. "link" and "badge" (a picture in public/) are optional.
// Without a badge, a medal icon is shown.
export const CERTIFICATIONS: Certification[] = [
  { name: 'Microsoft Certified: Azure Fundamentals (AZ-900)', issuer: 'Microsoft', year: '2026', badge: 'badges/az-900.png' },
  { name: 'Microsoft Certified: Azure AI Fundamentals (AI-900)', issuer: 'Microsoft', year: '2026', badge: 'badges/ai-900.png' },
  { name: 'Jamf Certified Associate', issuer: 'Jamf', year: '2026', badge: 'badges/jamf-associate.png' },
  // The Security+ badge says "CERTIFIED", so once you pass, add:  badge: 'badges/security-plus.png'
  { name: 'CompTIA Security+', issuer: 'CompTIA', year: 'In progress' },
]

// Quotes from professors, managers, or teammates.
// Always ask permission before quoting someone.
export const TESTIMONIALS: Testimonial[] = [
  // {
  //   quote: 'Your Name picked up our codebase in a week and shipped features our users still talk about.',
  //   name: 'Manager Name',
  //   role: 'Engineering Manager, Company Name',
  // },
  // {
  //   quote: 'One of the clearest communicators in my class. Their final project was a highlight of the term.',
  //   name: 'Professor Name',
  //   role: 'Professor, Your University',
  // },
]

// Articles, talks, research posters, podcasts, or videos. "link" is optional.
export const WRITING: Writing[] = [
  // {
  //   title: 'What I learned shipping my first app to real users',
  //   type: 'Article',
  //   venue: 'Personal blog',
  //   date: 'Mar 2026',
  //   link: 'https://example.com',
  // },
  // { title: 'Intro to React for absolute beginners', type: 'Talk', venue: 'Computing Club workshop', date: 'Oct 2025' },
]

// --------------------------------------------------------------
// 9. CONTACT
// The last section. The big button emails SITE.email.
// --------------------------------------------------------------
export const CONTACT: Contact = {
  heading: "Let's work together",
  message:
    "I'm looking for new-grad & full-time roles in cloud engineering, cyber security, and AI Implementation. The best way to reach me is by email, but you can also connect on LinkedIn.",
}
