import type { StarLayerConfig } from './types'

export enum StarDepth {
  Far = 'far',
  Mid = 'mid',
  Near = 'near',
}

/**
 * NOTE: farthest first, so nearer stars paint over farther ones. A larger drift
 * and a shorter period both read as nearer: the layer moves further and faster.
 */
export const STAR_LAYERS: StarLayerConfig[] = [
  {
    depth: StarDepth.Far,
    seed: 11,
    count: 60,
    wideCount: 90,
    blinkCount: 6,
    minOpacityPercent: 28,
    maxOpacityPercent: 60,
    maxSpreadPx: 0,
    driftLvh: 6,
    driftPeriodS: 640,
  },
  {
    depth: StarDepth.Mid,
    seed: 23,
    count: 28,
    wideCount: 46,
    blinkCount: 5,
    minOpacityPercent: 45,
    maxOpacityPercent: 82,
    maxSpreadPx: 0.5,
    driftLvh: 18,
    driftPeriodS: 440,
  },
  {
    depth: StarDepth.Near,
    seed: 37,
    count: 9,
    wideCount: 17,
    blinkCount: 4,
    minOpacityPercent: 70,
    maxOpacityPercent: 100,
    maxSpreadPx: 1,
    driftLvh: 42,
    driftPeriodS: 300,
  },
]

export const TRACK_VIEW_BOX = '0 0 100 100'

/**
 * NOTE: the satellite's pass, in percentages of the sky's width and height. The
 * same two points are the ends of the `satellite` keyframes in `global.css`.
 */
export const SATELLITE_TRACK = { from: { x: -4, y: 64 }, to: { x: 104, y: 12 } }
