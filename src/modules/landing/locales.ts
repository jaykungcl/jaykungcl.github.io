import { ExperienceKind, LandingSection } from './constants'
import type {
  AboutContent,
  ContactContent,
  ExperienceEntry,
  FooterContent,
  Profile,
  SectionLink,
  ShareImage,
  SkillGroup,
} from './types'

export const SITE_TITLE = 'JDev · Chaiyasit Lertkultanon'

export const SITE_NAME = 'Chaiyasit Lertkultanon'

/**
 * NOTE: rendered by `npm run og` from `scripts/share-card/card.html`; the size is the
 * one that script renders at.
 */
export const SHARE_IMAGE: ShareImage = {
  path: '/og.png',
  type: 'image/png',
  width: 1200,
  height: 630,
  alt: 'Chaiyasit Lertkultanon, Software Engineer, on a star chart with a small constellation and the coordinates of Bangkok',
}

export const SITE_DESCRIPTION =
  'Chaiyasit Lertkultanon is a software engineer in Bangkok and a former doctor, building across the whole stack: interfaces, APIs, data, cloud and the architecture that holds them together.'

export const PROFILE: Profile = {
  firstName: 'Chaiyasit',
  lastName: 'Lertkultanon',
  nickname: 'Jay',
  monogram: '<CL />',
  role: 'Software Engineer',
  roleNote: 'Ex-MD',
  coordinates: '13.7563° N  100.5018° E  /  BANGKOK',
  intro:
    'Full-stack, from the pixel to the packet, grounded in fundamentals.\nI believe software should be built around the people who use it, and made to last.',
}

export const SECTION_LINKS: SectionLink[] = [
  { section: LandingSection.About, index: '01', title: 'About' },
  { section: LandingSection.Experience, index: '02', title: 'Experience' },
  { section: LandingSection.Skills, index: '03', title: 'Skills' },
  { section: LandingSection.Contact, index: '04', title: 'Contact' },
]

export const ABOUT: AboutContent = {
  statement: 'Doctor turned software engineer.',
  paragraphs: [
    "After years of studying medicine at Siriraj and working as a doctor, I came to realise that treating people's illnesses is just one of many ways to contribute to society. What matters is living fully and doing what you love, in a way that leaves the world a little better. Harvard's CS50x was my ticket into computer science. It left me intrigued, and I set out to become a software engineer. I'm drawn to problems that demand intense critical thinking, and to challenging work that keeps teaching me something new.",
    "Since 2022 I've built learning platforms, hospital systems and payment flows, from the interface down to the data, cloud and network underneath. The domains keep changing; the part I enjoy stays the same: working out what happens under the hood, and how the whole system fits together.",
  ],
  facts: [
    { label: 'Based in', value: 'Bangkok, Thailand' },
    { label: 'Languages', value: 'Thai, English' },
    { label: 'Off duty', value: 'Running, coffee, music, travel, photography, stargazing' },
  ],
}

export const EXPERIENCES: ExperienceEntry[] = [
  {
    period: 'May 2026 – Present',
    organization: 'Health Intelligent Lab, BDMS',
    title: 'AI Solution Engineer',
    summary:
      "Lead software engineer for a hospital group's AI transformation office: technical direction, platform architecture and PDPA-aligned advice on clinical AI. Designed and prototyped a central LLM privacy gateway that masks Thai and English patient data, with per-project access, budgets and audit logs that hold no patient data. Evaluation and air-gapped deployment workflows for clinical text de-identification.",
    kind: ExperienceKind.Work,
    isCurrent: true,
  },
  {
    period: 'Apr 2025 – Present',
    organization: 'LINE Pay Thailand',
    title: 'Senior Software Engineer, Frontend',
    summary:
      "High-quality, performant interfaces for the LINE Pay wallet inside LINE and LINE MAN, planned and delivered with product, design and mobile teams. Secure, maintainable frontend architecture behind reliable releases, controlled rollouts and A/B experiments. AI tooling and the frontend team's move to agentic workflows, with verification built in to keep code quality high.",
    kind: ExperienceKind.Work,
    isCurrent: true,
  },
  {
    period: 'Jun 2024 – Mar 2025',
    organization: 'H Lab',
    title: 'Full-stack Software Engineer',
    summary:
      'EMR and hospital management systems in React and NestJS, built to make clinical workflows more efficient. Clinical data models that keep clinical integrity and follow international interoperability standards. Led a cross-functional squad on delivery and prioritization, working with business stakeholders and product.',
    kind: ExperienceKind.Work,
  },
  {
    period: 'Mar 2022 – Jun 2024',
    organization: 'Skooldio / Skooldio Tech',
    title: 'Software Engineer',
    summary:
      "Learning platforms for businesses and learners, designed and built with Skooldio's partners in React and Next.js alongside design and product teams. Scalable GraphQL APIs with NestJS and Apollo. CI/CD pipelines set up and cloud resources managed on Google Cloud and AWS.",
    kind: ExperienceKind.Work,
  },
  {
    period: '2021 – 2022',
    organization: 'Changing course',
    title: 'Harvard CS50 and Codecamp Thailand #10',
    summary:
      "CS50's Introduction to Computer Science (CS50x) and CS50's Web Programming with Python and JavaScript, taken online from Harvard, and Codecamp Thailand #10.",
    kind: ExperienceKind.Education,
    links: [
      {
        label: 'CS50x certificate',
        href: 'https://certificates.cs50.io/3e4914e7-f933-4e6d-b5ec-0ebf371e7a19.pdf?size=letter',
      },
      {
        label: 'CS50 Web certificate',
        href: 'https://certificates.cs50.io/a80aea28-905b-4dcc-a871-85ce1252ded6.pdf?size=letter',
      },
    ],
  },
  {
    period: '2019 – 2021',
    organization: 'Prince of Songkla University Hospital',
    title: 'Medical Doctor, Orthopedic Resident',
    summary: 'Clinical work as a doctor and residency training in orthopedics, in Hatyai, Thailand.',
    kind: ExperienceKind.Work,
  },
  {
    period: '2014 – 2019',
    organization: 'Mahidol University',
    title: 'Doctor of Medicine, First Class Honors',
    summary: 'Faculty of Medicine Siriraj Hospital in Bangkok.',
    kind: ExperienceKind.Education,
  },
]

export const SKILL_GROUPS: SkillGroup[] = [
  {
    title: 'Interfaces',
    summary:
      'Payment flows, hospital screens and learning platforms, shaped with product and design teams and built to stay fast.',
    skills: [
      'JavaScript / TypeScript',
      'React',
      'Next.js',
      'Vite',
      'Tailwind CSS',
      'styled-components',
      'LINE LIFF and webviews',
      'UX principles',
      'Responsive design',
      'Accessibility',
      'Web performance',
      'A/B testing',
      'Shared libraries',
    ],
  },
  {
    title: 'APIs and data',
    summary: 'Services that scale with the product, and data models that keep patient records sound.',
    skills: [
      'Node.js',
      'NestJS',
      'Go',
      'Python',
      'API design',
      'REST',
      'GraphQL',
      'Apollo',
      'gRPC',
      'WebSockets',
      'PostgreSQL',
      'MySQL',
      'Redis',
      'Kafka',
      'Firebase',
    ],
  },
  {
    title: 'Cloud and delivery',
    summary:
      'Pipelines and cloud infrastructure, with feature flags and A/B experiments so a release can be measured and reversed.',
    skills: [
      'GCP',
      'AWS',
      'Cloudflare',
      'Docker',
      'Kubernetes and Helm',
      'Pulumi',
      'Terraform',
      'GitLab CI',
      'GitHub Actions',
      'CDN and caching',
      'Observability',
      'Networking fundamentals',
    ],
  },
  {
    title: 'Architecture and security',
    summary:
      'Frontend and platform architecture for payment and hospital systems, with security designed in from the start.',
    skills: [
      'Solution architecture',
      'Domain-Driven Design',
      'Event-driven architecture',
      'Design patterns',
      'OOP',
      'Functional patterns',
      'Clean code',
      'Web security',
    ],
  },
  {
    title: 'AI engineering',
    summary:
      'Agentic coding workflows with verification built in, and privacy gateways for using LLMs on sensitive data.',
    skills: [
      'Agentic workflows',
      'Coding-agent tooling',
      'Agent harness design',
      'LLM gateway design',
      'Model evaluation',
      'Transformer fundamentals',
      'Mathematical foundations',
    ],
  },
  {
    title: 'Healthcare',
    summary:
      'Clinical software informed by medical training: record systems, interoperable data models and privacy-aware AI.',
    skills: [
      'EMR systems',
      'Clinical data models',
      'FHIR interoperability',
      'openEHR',
      'OMOP',
      'SNOMED CT',
      'ICD-10',
      'LOINC',
      'De-identification',
      'Health data privacy (PDPA)',
    ],
  },
]

export const CONTACT: ContactContent = {
  invitation: 'Say hello.',
  email: 'chaiyasit.ler@gmail.com',
  copyLabel: 'Copy address',
  copiedLabel: 'Copied',
  links: [
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/chaiyasit-lertkultanon-b92b71211/' },
    { label: 'GitHub', href: 'https://github.com/jaykungcl' },
  ],
  clock: { label: 'Local time', place: 'Bangkok', timeZone: 'Asia/Bangkok', zoneLabel: 'UTC+7' },
}

export const FOOTER: FooterContent = {
  copyright: '© 2027 Chaiyasit Lertkultanon',
  note: 'Charted from Bangkok',
}
