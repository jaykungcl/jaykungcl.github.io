import type { ExperienceKind, LandingSection } from './constants'

/**
 * A position on a chart, in the units of whatever box it is drawn in.
 */
export interface Point {
  x: number
  y: number
}

/**
 * A place on the celestial sphere, in equatorial coordinates.
 */
export interface SkyPosition {
  /** Right ascension in hours, 0 to 24. */
  raHours: number
  /** Declination in degrees, 90 at the north pole to -90 at the south. */
  decDeg: number
}

/**
 * The card a social site or chat app shows when the site's address is shared.
 */
export interface ShareImage {
  /** Where the image is served, from the site's root. */
  path: string
  /** MIME type, such as `image/png`. */
  type: string
  width: number
  height: number
  /** What the card shows, for readers who cannot see it. */
  alt: string
}

/**
 * Who the page is about: the facts the hero shows.
 */
export interface Profile {
  firstName: string
  lastName: string
  /** The short name people use, printed small beside the first name. */
  nickname: string
  /** Short mark shown in the header, linking back to the top. */
  monogram: string
  /** What the person does, as the line under the name. */
  role: string
  /** A short note printed beside the role, such as a former profession. */
  roleNote: string
  /** Where the site is "charted from", as printed above the name. */
  coordinates: string
  /** A short introduction under the role; a line break in it is kept on the page. */
  intro: string
}

/**
 * One section of the page, as the menu and the section heading name it.
 */
export interface SectionLink {
  /** The section's anchor id. */
  section: LandingSection
  /** Two-digit order shown beside the title, such as `01`. */
  index: string
  title: string
}

/**
 * A short label and value pair under the About text.
 */
export interface Fact {
  label: string
  value: string
}

/**
 * Everything the About section prints.
 */
export interface AboutContent {
  /** The large opening line. */
  statement: string
  /** Body paragraphs, in reading order. */
  paragraphs: string[]
  facts: Fact[]
}

/**
 * One stop on the Experience timeline.
 */
export interface ExperienceEntry {
  /** Date range as printed, such as `Apr 2025 – Present`. */
  period: string
  /** Employer or school, or a name for the chapter where no single one fits. */
  organization: string
  /** Job title, degree or courses. */
  title: string
  summary: string
  /** Education is drawn as a hollow star, work as a filled one. */
  kind: ExperienceKind
  /** Marks a role held today, drawn as the brightest star. More than one entry can be current. */
  isCurrent?: boolean
  /** Links out that back the entry up, such as certificates, printed under the summary. */
  links?: LabelledLink[]
}

/**
 * One capability in the Skills section.
 */
export interface SkillGroup {
  title: string
  /** What the capability has been used to deliver, as one line under the title. */
  summary: string
  /** The tools, standards and methods behind it, strongest first. */
  skills: string[]
}

/**
 * A link out of the site and the words it is printed as.
 */
export interface LabelledLink {
  label: string
  href: string
}

/**
 * The clock in the Contact section: where it is read and how it is labelled.
 */
export interface ContactClock {
  /** The label above the clock. */
  label: string
  /** The city, as printed beside the time. */
  place: string
  /** IANA name of the city's time zone, such as `Asia/Bangkok`. */
  timeZone: string
  /** The zone's offset as printed, such as `UTC+7`. Keep it in step with `timeZone`. */
  zoneLabel: string
}

/**
 * Everything the Contact section prints.
 */
export interface ContactContent {
  /** The greeting above the address, a few words long. */
  invitation: string
  email: string
  /** The name of the icon button that copies the address: read out, and shown on hover. */
  copyLabel: string
  /** What a screen reader hears once the address is copied. */
  copiedLabel: string
  links: LabelledLink[]
  clock: ContactClock
}

/**
 * The two lines of the footer.
 */
export interface FooterContent {
  copyright: string
  note: string
}
