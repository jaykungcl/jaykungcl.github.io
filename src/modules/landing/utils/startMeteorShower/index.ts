import { SHOWER_DURATION_MS, SkyShower } from 'modules/landing/constants'

/**
 * Sets off the meteor shower held back in the sky, then puts the sky back so it
 * can be set off again.
 *
 * @remarks
 * - Only marks `<html>`; the streaks themselves are CSS, and stay hidden under
 *   reduced motion.
 *
 * @param shower - Which side of the sky it falls from
 *
 * @example
 * ```ts
 * startMeteorShower()
 * startMeteorShower(SkyShower.FromLeft)
 * ```
 */
export default function startMeteorShower(shower: SkyShower = SkyShower.FromRight): void {
  const root = document.documentElement

  const handleShowerEnd = (): void => {
    delete root.dataset.sky
  }

  root.dataset.sky = shower
  window.setTimeout(handleShowerEnd, SHOWER_DURATION_MS)
}
