import { LandingSection } from 'modules/landing/constants'

import { NameSide, Zodiac } from './constants'
import type { ConstellationFigure } from './types'

/**
 * NOTE: page order follows the Sun: it crosses these four one after another.
 */
export const SECTION_ZODIAC_MAPPER: Record<LandingSection, Zodiac> = {
  [LandingSection.About]: Zodiac.Virgo,
  [LandingSection.Experience]: Zodiac.Libra,
  [LandingSection.Skills]: Zodiac.Scorpius,
  [LandingSection.Contact]: Zodiac.Sagittarius,
}

/**
 * NOTE: stars are J2000 positions and visual magnitudes, rounded to a hundredth of
 * an hour and of a degree. The art is from Hevelius's Firmamentum Sobiescianum
 * (1690), made by `npm run plates`. Each frame was fitted to the stars engraved on
 * that art, so it holds only for the crop in `scripts/buildPlates.mjs`: measure it
 * again when the crop changes.
 */
export const ZODIAC_FIGURE_MAPPER: Record<Zodiac, ConstellationFigure> = {
  [Zodiac.Virgo]: {
    art: '/plates/virgo.webp',
    frame: {
      lonDeg: 200,
      at: { x: 141.73, y: 112.48 },
      perLonDeg: { x: 4.43, y: 0 },
      perLatDeg: { x: -0.05, y: -4.43 },
      taperPerLatDeg: -0.00576,
    },
    stars: [
      { raHours: 13.42, decDeg: -11.16, magnitude: 0.98, name: 'Spica' },
      { raHours: 12.69, decDeg: -1.45, magnitude: 2.74 },
      { raHours: 12.93, decDeg: 3.4, magnitude: 3.38 },
      { raHours: 13.04, decDeg: 10.96, magnitude: 2.83 },
      { raHours: 11.85, decDeg: 1.76, magnitude: 3.61 },
      { raHours: 12.33, decDeg: -0.67, magnitude: 3.89 },
      { raHours: 13.58, decDeg: -0.6, magnitude: 3.37 },
      { raHours: 13.17, decDeg: -5.54, magnitude: 4.38 },
      { raHours: 14.27, decDeg: -6.0, magnitude: 4.08 },
      { raHours: 14.72, decDeg: -5.66, magnitude: 3.88 },
      { raHours: 14.03, decDeg: 1.54, magnitude: 4.26 },
      { raHours: 14.77, decDeg: 1.89, magnitude: 3.72 },
    ],
    lines: [
      [4, 5, 1, 2, 3],
      [1, 7, 0],
      [2, 6, 10, 11],
      [6, 8, 9],
    ],
  },
  [Zodiac.Libra]: {
    art: '/plates/libra.webp',
    frame: {
      lonDeg: 230,
      at: { x: 121.28, y: 131.94 },
      perLonDeg: { x: 6.38, y: 0.05 },
      perLatDeg: { x: -0.14, y: -6.46 },
      taperPerLatDeg: 0.00452,
    },
    stars: [
      { raHours: 14.85, decDeg: -16.04, magnitude: 2.75, name: 'Zubenelgenubi', nameSide: NameSide.Left },
      { raHours: 15.28, decDeg: -9.38, magnitude: 2.61 },
      { raHours: 15.59, decDeg: -14.79, magnitude: 3.91 },
      { raHours: 15.07, decDeg: -25.28, magnitude: 3.29 },
      { raHours: 15.62, decDeg: -28.14, magnitude: 3.58 },
    ],
    lines: [
      [0, 1, 2, 0, 3],
      [2, 4],
    ],
  },
  [Zodiac.Scorpius]: {
    art: '/plates/scorpius.webp',
    frame: {
      lonDeg: 250,
      at: { x: 131.68, y: 80.55 },
      perLonDeg: { x: 4.96, y: -0.02 },
      perLatDeg: { x: -0.05, y: -4.96 },
      taperPerLatDeg: 0.00089,
    },
    stars: [
      { raHours: 16.09, decDeg: -19.81, magnitude: 2.62 },
      { raHours: 16.01, decDeg: -22.62, magnitude: 2.32 },
      { raHours: 15.98, decDeg: -26.11, magnitude: 2.89 },
      { raHours: 16.35, decDeg: -25.59, magnitude: 2.89 },
      { raHours: 16.49, decDeg: -26.43, magnitude: 1.06, name: 'Antares' },
      { raHours: 16.6, decDeg: -28.22, magnitude: 2.82 },
      { raHours: 16.84, decDeg: -34.29, magnitude: 2.29 },
      { raHours: 16.87, decDeg: -38.05, magnitude: 3.0 },
      { raHours: 16.91, decDeg: -42.36, magnitude: 3.62 },
      { raHours: 17.2, decDeg: -43.24, magnitude: 3.33 },
      { raHours: 17.62, decDeg: -43.0, magnitude: 1.86 },
      { raHours: 17.79, decDeg: -40.13, magnitude: 3.0 },
      { raHours: 17.71, decDeg: -39.03, magnitude: 2.39 },
      { raHours: 17.56, decDeg: -37.1, magnitude: 1.62 },
      { raHours: 17.51, decDeg: -37.3, magnitude: 2.7 },
    ],
    lines: [
      [0, 1, 2],
      [1, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14],
    ],
  },
  [Zodiac.Sagittarius]: {
    art: '/plates/sagittarius.webp',
    frame: {
      lonDeg: 280,
      at: { x: 60.33, y: 49.32 },
      perLonDeg: { x: 4.95, y: -0.01 },
      perLatDeg: { x: -0.06, y: -5.01 },
      taperPerLatDeg: 0.00172,
    },
    stars: [
      { raHours: 18.1, decDeg: -30.42, magnitude: 2.98 },
      { raHours: 18.35, decDeg: -29.83, magnitude: 2.72 },
      { raHours: 18.4, decDeg: -34.38, magnitude: 1.79 },
      { raHours: 18.47, decDeg: -25.42, magnitude: 2.82 },
      { raHours: 18.76, decDeg: -26.99, magnitude: 3.17 },
      { raHours: 18.92, decDeg: -26.3, magnitude: 2.05, name: 'Nunki' },
      { raHours: 19.12, decDeg: -27.67, magnitude: 3.32 },
      { raHours: 19.04, decDeg: -29.88, magnitude: 2.6 },
      { raHours: 18.23, decDeg: -21.06, magnitude: 3.86 },
      { raHours: 19.08, decDeg: -21.74, magnitude: 3.77 },
      { raHours: 19.16, decDeg: -21.02, magnitude: 2.89 },
      { raHours: 18.96, decDeg: -21.11, magnitude: 3.51 },
      { raHours: 19.4, decDeg: -40.62, magnitude: 3.97 },
      { raHours: 19.38, decDeg: -44.46, magnitude: 4.01 },
      { raHours: 18.29, decDeg: -36.76, magnitude: 3.11 },
      { raHours: 19.36, decDeg: -17.85, magnitude: 3.93 },
    ],
    lines: [
      [0, 1, 2, 0],
      [1, 3, 4, 1],
      [2, 7, 4, 5, 6, 7],
      [8, 3],
      [5, 11, 9, 10, 15],
      [7, 12, 13],
      [2, 14],
    ],
  },
}
