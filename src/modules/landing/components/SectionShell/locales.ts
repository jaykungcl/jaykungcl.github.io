import { Zodiac } from './constants'
import type { ConstellationCopy } from './types'

/**
 * NOTE: the dates are when the Sun is inside each constellation's IAU border, which
 * is not the astrological calendar, and they move by a day from year to year.
 */
export const ZODIAC_COPY: Record<Zodiac, ConstellationCopy> = {
  [Zodiac.Virgo]: { name: 'Virgo', epithet: 'the Maiden', sunDates: '16 Sep – 30 Oct' },
  [Zodiac.Libra]: { name: 'Libra', epithet: 'the Scales', sunDates: '31 Oct – 22 Nov' },
  [Zodiac.Scorpius]: { name: 'Scorpius', epithet: 'the Scorpion', sunDates: '23 – 29 Nov' },
  [Zodiac.Sagittarius]: { name: 'Sagittarius', epithet: 'the Archer', sunDates: '18 Dec – 19 Jan' },
}
