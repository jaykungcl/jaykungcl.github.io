/**
 * The reader's place in the page: the block under the line where section tops rest,
 * and how far down that block the line is.
 */
export interface ReadingPlace {
  /** The block the line crosses. */
  block: Element
  /** How far down the block the line is, from 0 at its top to 1 at its foot. */
  ratio: number
}
