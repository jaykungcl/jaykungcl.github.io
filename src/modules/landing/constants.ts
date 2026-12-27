import { DAY_MS, MS } from 'common/constants'

export enum LandingSection {
  About = 'about',
  Experience = 'experience',
  Skills = 'skills',
  Contact = 'contact',
}

export enum Theme {
  Light = 'light',
  Dark = 'dark',
}

export enum ExperienceKind {
  Work = 'work',
  Education = 'education',
}

export const HERO_ANCHOR_ID = 'top'

export const THEME_EXPIRE_IN_MS = 365 * DAY_MS

export enum SkyObjectKind {
  Pulsar = 'pulsar',
  Saturn = 'saturn',
  Comet = 'comet',
  Galaxy = 'galaxy',
  Moon = 'moon',
}

/**
 * NOTE: in page order, top to bottom; the sky log is stored and counted in this order.
 */
export const SKY_OBJECT_KINDS: SkyObjectKind[] = Object.values(SkyObjectKind)

export const SKY_LOG_EXPIRE_IN_MS = 30 * DAY_MS

/**
 * NOTE: the values are what `<html data-sky>` carries while a shower falls; the
 * `shower` variant and the mirror rule in `global.css` match on them.
 */
export enum SkyShower {
  FromRight = 'shower',
  FromLeft = 'shower-left',
}

/**
 * NOTE: longer than the last streak's delay plus its flight, so none is cut short.
 */
export const SHOWER_DURATION_MS = 6 * MS
