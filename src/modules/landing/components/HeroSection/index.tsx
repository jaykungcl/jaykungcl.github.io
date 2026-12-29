import { HERO_ANCHOR_ID } from 'modules/landing/constants'

import IndexConstellation from './components/IndexConstellation'
import { LENS_OFF } from './constants'
import {
  AlmanacLine,
  Coordinates,
  DiscoverySlot,
  HeroRoot,
  HeroScreen,
  HeroText,
  Intro,
  Name,
  NameFill,
  NameFringeCool,
  NameFringeWarm,
  NameGhost,
  NameIridescence,
  NameLensRim,
  NameLine,
  Nickname,
  NicknameRow,
  OpenSky,
  Role,
  RoleNote,
  RoleRow,
} from './styled'
import type { HeroSectionProps } from './types'

/**
 * The first screen: open sky above, then the name, role and one line of introduction,
 * with the page's sections drawn as a constellation.
 * Props: {@link HeroSectionProps}.
 *
 * @remarks
 * - Four layouts, each fitted to the screen's height. Wide, or a tablet on its side:
 *   the constellation sits beside the text. An upright tablet: it sits centred under
 *   the text. A phone on its side: the sky, the line under the introduction and the
 *   hidden object are left out, and the text and the constellation share the screen. In those three
 *   all of it fills one screen. An upright phone: the sky and the text fill the first
 *   screen and the constellation follows, centred.
 * - The text rises in on load. As the page scrolls, the text falls back and fades,
 *   and so does the constellation where it shares the first screen, at a different
 *   rate; that is the hero's share of the parallax. Both effects are skipped under
 *   reduced motion.
 * - `children` fill the open sky, a box that never overlaps the text at any width.
 * - The name is marked `data-lens`: once the page runs `enablePointerLens`, a lens
 *   opens over its letters, under a mouse that points at them or a finger that presses
 *   them, and shows them iridescent, with a soft red and blue split that widens toward
 *   the lens's edge: the page's one colour, gone when the lens closes.
 *   Without the script the name is simply the name. It cannot be selected.
 * - The nickname is printed small beside the first name, the way an atlas labels a star.
 *
 * @example States
 * ```tsx
 * // default — an empty sky above the name
 * <HeroSection profile={profile} links={links} />
 *
 * // with something to play with in the sky, and a line under the introduction
 * <HeroSection profile={profile} links={links} almanac={<ShowerCall />}>
 *   <JoinableStars />
 * </HeroSection>
 * ```
 */
const HeroSection = ({ profile, links, children, className, discovery, almanac }: HeroSectionProps) => (
  <HeroRoot id={HERO_ANCHOR_ID} className={className}>
    <HeroScreen>
      <OpenSky>{children}</OpenSky>
      <HeroText>
        <Coordinates>{profile.coordinates}</Coordinates>
        <Name data-lens={LENS_OFF}>
          <NameFill>
            <NameLine>{profile.firstName}</NameLine>
            <NameLine>{profile.lastName}</NameLine>
          </NameFill>
          <NameFringeWarm aria-hidden="true">
            <NameLine>{profile.firstName}</NameLine>
            <NameLine>{profile.lastName}</NameLine>
          </NameFringeWarm>
          <NameFringeCool aria-hidden="true">
            <NameLine>{profile.firstName}</NameLine>
            <NameLine>{profile.lastName}</NameLine>
          </NameFringeCool>
          <NameIridescence aria-hidden="true">
            <NameLine data-lens-zone="">{profile.firstName}</NameLine>
            <NameLine data-lens-zone="">{profile.lastName}</NameLine>
          </NameIridescence>
          <NameLensRim aria-hidden="true" />
          <NicknameRow>
            <NameGhost aria-hidden="true">{profile.firstName}</NameGhost>
            <Nickname>({profile.nickname})</Nickname>
          </NicknameRow>
        </Name>
        <RoleRow>
          <Role>{profile.role}</Role>
          <RoleNote>{profile.roleNote}</RoleNote>
        </RoleRow>
        <Intro>{profile.intro}</Intro>
        {almanac ? <AlmanacLine>{almanac}</AlmanacLine> : undefined}
      </HeroText>
    </HeroScreen>
    <IndexConstellation links={links} />
    {discovery ? <DiscoverySlot>{discovery}</DiscoverySlot> : undefined}
  </HeroRoot>
)

export default HeroSection
