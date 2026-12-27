import { SkyObjectKind } from 'modules/landing/constants'

import { MoonPhaseName } from './constants'
import type { SkyObjectCopy } from './types'

export const SKY_OBJECT_COPY: Record<SkyObjectKind, SkyObjectCopy> = {
  [SkyObjectKind.Pulsar]: {
    name: 'PSR B1919+21',
    fact: 'The first pulsar ever found. It blinks here at its true pace: once every 1.337 s.',
  },
  [SkyObjectKind.Saturn]: {
    name: 'Saturn',
    fact: 'Its rings are 280,000 km wide and, in most places, about 10 m thick.',
  },
  [SkyObjectKind.Comet]: {
    name: '1P/Halley',
    fact: 'Last here in 1986. Due back in the summer of 2061.',
  },
  [SkyObjectKind.Galaxy]: {
    name: 'M31, Andromeda',
    fact: '2.5 million light-years away: the farthest thing a bare eye can see.',
  },
  [SkyObjectKind.Moon]: {
    name: 'The Moon, tonight',
    fact: 'Look up.',
  },
}

export const MOON_PHASE_NAMES: Record<MoonPhaseName, string> = {
  [MoonPhaseName.New]: 'New moon',
  [MoonPhaseName.WaxingCrescent]: 'Waxing crescent',
  [MoonPhaseName.FirstQuarter]: 'First quarter',
  [MoonPhaseName.WaxingGibbous]: 'Waxing gibbous',
  [MoonPhaseName.Full]: 'Full moon',
  [MoonPhaseName.WaningGibbous]: 'Waning gibbous',
  [MoonPhaseName.LastQuarter]: 'Last quarter',
  [MoonPhaseName.WaningCrescent]: 'Waning crescent',
}

export const MOON_LIT_SUFFIX = '% lit.'

export const PROGRESS_SEPARATOR = ' of '

export const PROGRESS_SUFFIX = ' found'
