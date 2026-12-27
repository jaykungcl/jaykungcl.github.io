import { createElement } from 'react'
import type { ReactElement } from 'react'

import type { ClassedParams, ClassedProps, ClassedReturn, ClassedTag } from './types'

/**
 * Gives a utility class list one named owner: a component that renders `tag` with
 * `classes`, so JSX reads as named elements and a `styled.ts` holds every class list.
 *
 * @remarks
 * - A `className` the caller passes is appended last, so a parent can place the element.
 * - Call it at module level only; a component made during render remounts every time.
 *
 * @typeParam Tag - The tag name, which decides the props the component accepts
 * @returns A component taking the element's own props
 *
 * @example
 * ```tsx
 * const PriceRow = classed({ tag: 'div', classes: 'flex items-center justify-between' })
 *
 * <PriceRow className="mt-4">…</PriceRow>
 * ```
 */
export default function classed<Tag extends ClassedTag>({ tag, classes }: ClassedParams<Tag>): ClassedReturn<Tag> {
  const Classed = (props: ClassedProps<Tag>): ReactElement => {
    const { className } = props as { className?: string }

    return createElement(tag, { ...props, className: className ? `${classes} ${className}` : classes })
  }

  Classed.displayName = `classed.${tag}`

  return Classed
}
