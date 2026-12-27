import { NameSide } from 'modules/landing/components/SectionShell/constants'

export const NAME_DIRECTION_MAPPER: Record<NameSide, number> = {
  [NameSide.Left]: -1,
  [NameSide.Right]: 1,
}
