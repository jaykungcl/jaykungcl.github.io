import { useId, useState } from 'react'
import type { CSSProperties } from 'react'

import { LabelFact, LabelName, LabelProgress, MarkerButton, MarkerLabel, MarkerRoot } from './styled'
import type { ObjectMarkerProps } from './types'

/**
 * A hidden thing and its label: a 44px button around a drawing, and a short label
 * that opens beside it. Props: {@link ObjectMarkerProps}.
 *
 * @remarks
 * - The label opens on hover and keyboard focus through CSS, and on press through
 *   state, which is what a touch screen has; pressing again or leaving closes it.
 * - The label describes the button for assistive technology whether or not it shows.
 * - Positions itself along the foot of its positioned parent.
 *
 * @example States
 * ```tsx
 * // not found — faint drawing, label closed
 * <ObjectMarker name="Saturn" fact="…" x={80} wideX={88} labelSide={LabelSide.Left} onReveal={handleReveal}>
 *   <ObjectGlyph shapes={shapes} />
 * </ObjectMarker>
 *
 * // found — brighter, and the label carries progress
 * <ObjectMarker name="Saturn" fact="…" x={80} wideX={88} labelSide={LabelSide.Left} onReveal={handleReveal} progress="2 of 5 found" isFound>
 *   <ObjectGlyph shapes={shapes} />
 * </ObjectMarker>
 * ```
 */
const ObjectMarker = ({
  name,
  fact,
  x,
  wideX,
  labelSide,
  onReveal,
  children,
  className,
  progress,
  isFound = false,
}: ObjectMarkerProps) => {
  const [isOpen, setIsOpen] = useState(false)
  const labelId = useId()

  const handleReveal = () => {
    onReveal()
  }

  const handleClick = () => {
    onReveal()
    setIsOpen(!isOpen)
  }

  const handleLeave = () => {
    setIsOpen(false)
  }

  return (
    <MarkerRoot className={className} style={{ '--x': `${x}%`, '--wide-x': `${wideX}%` } as CSSProperties} data-side={labelSide}>
      <MarkerButton
        type="button"
        aria-label={name}
        aria-describedby={labelId}
        aria-expanded={isOpen}
        data-found={isFound}
        onPointerEnter={handleReveal}
        onFocus={handleReveal}
        onClick={handleClick}
        onPointerLeave={handleLeave}
        onBlur={handleLeave}
      >
        {children}
      </MarkerButton>
      <MarkerLabel id={labelId} role="tooltip" data-open={isOpen}>
        <LabelName>{name}</LabelName>
        <LabelFact>{fact}</LabelFact>
        {progress && <LabelProgress>{progress}</LabelProgress>}
      </MarkerLabel>
    </MarkerRoot>
  )
}

export default ObjectMarker
