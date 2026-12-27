import type { MeteorShower } from 'modules/landing/components/ShowerCall/types'

/**
 * NOTE: the major annual showers in calendar order, each on its usual peak night.
 * The true peak moves by a day or so from year to year.
 */
export const METEOR_SHOWERS: MeteorShower[] = [
  { name: 'Quadrantids', month: 0, day: 3 },
  { name: 'Lyrids', month: 3, day: 22 },
  { name: 'Eta Aquariids', month: 4, day: 6 },
  { name: 'Perseids', month: 7, day: 12 },
  { name: 'Orionids', month: 9, day: 21 },
  { name: 'Leonids', month: 10, day: 17 },
  { name: 'Geminids', month: 11, day: 14 },
  { name: 'Ursids', month: 11, day: 22 },
]
