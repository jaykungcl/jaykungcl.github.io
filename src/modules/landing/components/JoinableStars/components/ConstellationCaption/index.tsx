import type { ChangeEvent } from 'react'

import { CONSTELLATION_NAME_MAX_LENGTH } from 'modules/landing/components/JoinableStars/constants'

import { MIN_NAMEABLE_STAR_COUNT, SINGLE_STAR_COUNT } from './constants'
import { CLEAR_LABEL, MANY_STARS_JOINED, NAME_LABEL, NAME_PLACEHOLDER, ONE_STAR_JOINED } from './locales'
import { CaptionRoot, ClearButton, NameInput } from './styled'
import type { ConstellationCaptionProps } from './types'

/**
 * The small line that appears once a visitor starts drawing: how many stars are
 * joined, a field to name the shape, and a way to start over.
 * Props: {@link ConstellationCaptionProps}.
 *
 * @remarks
 * - The count is a live region, so each join is announced.
 * - The name field is controlled: the parent owns the name.
 *
 * @example States
 * ```tsx
 * // one star — a count and Clear; nothing to name yet
 * <ConstellationCaption count={1} name="" onRename={handleRename} onClear={handleClear} />
 *
 * // two or more — the name field joins in
 * <ConstellationCaption count={3} name="Kite" onRename={handleRename} onClear={handleClear} />
 * ```
 */
const ConstellationCaption = ({ count, name, onRename, onClear, className }: ConstellationCaptionProps) => {
  const joinedText = count === SINGLE_STAR_COUNT ? ONE_STAR_JOINED : MANY_STARS_JOINED
  const isNameable = count >= MIN_NAMEABLE_STAR_COUNT

  const handleNameChange = (event: ChangeEvent<HTMLInputElement>) => {
    onRename(event.target.value)
  }

  return (
    <CaptionRoot className={className}>
      <span role="status">{`${count} ${joinedText}`}</span>
      {isNameable && (
        <NameInput
          type="text"
          value={name}
          maxLength={CONSTELLATION_NAME_MAX_LENGTH}
          placeholder={NAME_PLACEHOLDER}
          aria-label={NAME_LABEL}
          onChange={handleNameChange}
        />
      )}
      <ClearButton type="button" onClick={onClear}>
        {CLEAR_LABEL}
      </ClearButton>
    </CaptionRoot>
  )
}

export default ConstellationCaption
