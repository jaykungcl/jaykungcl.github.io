import type { ComponentPropsWithRef, JSX, ReactElement } from 'react'

/**
 * Any HTML or SVG tag name React can render.
 */
export type ClassedTag = keyof JSX.IntrinsicElements

/**
 * Input of `classed`.
 */
export interface ClassedParams<Tag extends ClassedTag> {
  /** The element the component renders. */
  tag: Tag
  /** The utility classes the element always carries. */
  classes: string
}

/**
 * Props of a component made by `classed`: exactly those of its element.
 */
export type ClassedProps<Tag extends ClassedTag> = ComponentPropsWithRef<Tag>

/**
 * A component made by `classed`.
 */
export type ClassedReturn<Tag extends ClassedTag> = (props: ClassedProps<Tag>) => ReactElement
