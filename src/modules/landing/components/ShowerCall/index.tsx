import { useEffect, useState } from 'react'

import { SHOWER_DURATION_MS, SkyShower } from 'modules/landing/constants'
import startMeteorShower from 'modules/landing/utils/startMeteorShower'

import { RADIANT_PATH, RADIANT_VIEW_BOX, SIDE_COUNT } from './constants'
import useNextShower from './hooks/useNextShower'
import {
  CALL_LABEL,
  EARLY_SUFFIX,
  FALLBACK_SHOWER_NAME,
  MONTH_NAMES,
  NEXT_SHOWER_LABEL,
  SHOWER_DUE_LABEL,
} from './locales'
import { CallButton, CallRoot, RadiantIcon } from './styled'
import type { ShowerCallProps } from './types'

/**
 * A line of almanac with a way to cheat it: it names the next real meteor shower
 * and the night it peaks, and offers to call it early. Pressing sends a shower
 * across the whole sky. Props: {@link ShowerCallProps}.
 *
 * @remarks
 * - The forecast is worked out from the visitor's clock after mount; before that it
 *   only says a shower is on its way.
 * - Each call comes from the other side of the sky than the one before.
 * - While a shower falls the line says so and the button rests, so calls never pile up.
 * - Under reduced motion the streaks stay hidden; the words still change.
 *
 * @example States
 * ```tsx
 * // waiting — "Next shower · Perseids · 12 Aug   Call it early"
 * // falling — "Perseids, a little early. Look up." with the button resting
 * <ShowerCall client:idle />
 * ```
 */
// NOTE: a self-contained widget: the forecast depends only on today's date, the same wherever it is placed
const ShowerCall = ({ className }: ShowerCallProps) => {
  const nextShower = useNextShower()
  const [callCount, setCallCount] = useState(0)
  const [isFalling, setIsFalling] = useState(false)
  const showerName = nextShower?.name ?? FALLBACK_SHOWER_NAME
  const forecast = nextShower
    ? `${NEXT_SHOWER_LABEL} · ${nextShower.name} · ${nextShower.day} ${MONTH_NAMES[nextShower.month]}`
    : SHOWER_DUE_LABEL

  useEffect(() => {
    if (!isFalling) {
      return undefined
    }

    const timeoutId = window.setTimeout(() => {
      setIsFalling(false)
    }, SHOWER_DURATION_MS)

    return (): void => {
      window.clearTimeout(timeoutId)
    }
  }, [isFalling])

  const handleCall = () => {
    startMeteorShower(callCount % SIDE_COUNT === 0 ? SkyShower.FromRight : SkyShower.FromLeft)
    setCallCount(callCount + 1)
    setIsFalling(true)
  }

  return (
    <CallRoot className={className}>
      <RadiantIcon viewBox={RADIANT_VIEW_BOX} aria-hidden="true" data-falling={isFalling}>
        <path d={RADIANT_PATH} />
      </RadiantIcon>
      <span role="status">{isFalling ? `${showerName}${EARLY_SUFFIX}` : forecast}</span>
      <CallButton type="button" disabled={isFalling} onClick={handleCall}>
        {CALL_LABEL}
        <span aria-hidden="true"> ↙</span>
      </CallButton>
    </CallRoot>
  )
}

export default ShowerCall
