# Star atlas

A one-page personal site. Dark is the night sky, light is an ink-on-paper star chart, and each
section is a constellation that draws itself as you scroll.

Built with Astro. The sections are React components that Astro renders to static HTML at build
time; JavaScript ships only for the parts a visitor can play with.

## Run it

Astro 7 needs Node 22.23.4 or newer. `.nvmrc` pins Node 24.

```sh
nvm use
npm install
npm run dev
```

| Command           | What it does                              |
| ----------------- | ----------------------------------------- |
| `npm run dev`     | Dev server at `http://localhost:4321`     |
| `npm run check`   | Type-check the Astro and TypeScript files |
| `npm run build`   | Build the static site into `dist/`        |
| `npm run preview` | Serve `dist/` locally                     |

## Change the content

Every word on the page lives in `src/modules/landing/locales.ts`: the name and intro, the About
text and facts, the experience timeline, the skill groups, the contact greeting, links and clock, and the footer.
Edit that file and nothing else.

- **Experience**: add an entry to `EXPERIENCES`, newest first. Set `isCurrent: true` on the role
  held today.
- **Skills**: each entry in `SKILL_GROUPS` is one capability: a `title`, a one-line `summary` of
  what it has delivered, and its `skills`, strongest first. Add a string to a group, or add a
  group; the grid makes room.
- **Sections**: the menu, the hero constellation and the section headings all read
  `SECTION_LINKS`.

## What is hidden in it

Almost nothing on the page points at these; a visitor finds them or does not.

| Trick | Where it lives |
| --- | --- |
| The sky drifts on its own, and a few stars blink out of step | `SkyBackdrop/components/StarLayer` |
| The grid is a real polar chart: declination circles, hour lines, and the celestial equator, ecliptic and galactic equator each worked out from its pole. Its hours and degrees are lettered in Italianno, a calligraphic script. It turns about the pole as the page scrolls | `SkyBackdrop/components/SkyGrid` (projection in its `constants.ts`, the great circles in its `mappers.ts`) |
| A shooting star crosses about every 12 seconds; a satellite passes every 97, along a dotted track | `SkyBackdrop/components/Meteors`, `SkyBackdrop/styled.ts` |
| Brighter stars in the hero can be joined into a constellation, named and kept. They are scattered at random on every visit, more of them on a bigger screen; a kept drawing brings its own stars back | `JoinableStars` (count and spacing in `hooks/useJoinedStars/utils/scatterStars/constants.ts`) |
| Each section carries a real zodiac constellation, Virgo to Sagittarius in the order the Sun crosses them, drawn from its stars' true positions in the orientation of Hevelius's 1690 atlas; hover or click one, or hold a finger on it, and the stars travel onto the stars he engraved while his figure inks in around them, with the Sun's dates | `SectionShell/components/ConstellationPlate` (stars in `SectionShell/mappers.ts`, copy in `SectionShell/locales.ts`), `src/common/utils/enablePressToggle` |
| Five objects hide at the foot of the sections: a pulsar blinking at its true 1.337 s, Saturn, Halley's comet, Andromeda, and the Moon at tonight's real phase | `SkyObject` (copy in its `locales.ts`, places and drawings in its `mappers.ts`) |
| The Contact section tells the time in Bangkok right now, and how many hours that is ahead of or behind the visitor's own clock | `LocalTime` (place and zone in `CONTACT.clock` in `locales.ts`) |
| Each find is counted in the footer; the fifth sets off a meteor shower | `SkyLog`, `hooks/useSkyLog`, `utils/startMeteorShower` |
| A line under the introduction names the next real meteor shower and its peak night, and offers to call it early; each call falls from the other side of the sky | `ShowerCall` (the year's showers in `hooks/useNextShower/utils/getNextMeteorShower/constants.ts`) |
| A lens follows the mouse, or a pressing finger, over the letters of the name and shows them iridescent, in a spectrum that slides and turns through every hue, with a soft red and blue split that widens toward the lens's edge and slowly drifts, as light parts in a cheap telescope; it is the page's only colour | `HeroSection` (`Name*` in its `styled.ts`), `src/common/utils/enablePointerLens`, the `lens-*` utilities and `fringe-*` keyframes in `global.css` |
| Pointing at a star of the index constellation, or holding a finger on it, makes it flare inside a turning orbit, spreads its name, brightens the lines and dims the other sections | `HeroSection/components/IndexConstellation/components/IndexLabel`, `src/common/utils/enableTouchPress` |
| The theme switch is one icon that morphs between sun and moon, and the new theme spreads from it as a crisp circle | `ThemeToggle/components/ThemeIcon`, `ThemeToggle/utils/toggleTheme`, `theme-reveal` in `global.css` |
| The cursor is a star with a trailing reticle that opens over anything pressable | `SkyCursor` |
| Turning a phone or tablet fades the page into its new layout instead of snapping | `src/common/utils/enableTurnEase` (on the element marked `data-turn-ease`) |
| Turning a phone, opening a folding one or resizing a window keeps the section being read in view | `src/common/utils/enableResizeAnchor` (the children of the element marked `data-resize-anchor`) |
| A small icon beside the email address copies it: its two sheets part under the pointer, the name's spectrum washes across the whole address, and the icon flares into a checkmark that stays for two seconds. It shows only where the browser can copy | `src/common/utils/enableCopyButtons` (buttons marked `data-copy`), `ContactSection/components/CopyButton`, `text-glint` in `src/styles/global.css` |
| Menu links glide to their section instead of jumping | `src/common/utils/enableEasedAnchorScroll` |

Component folders are under `src/modules/landing/components/`. All of it stands still, and the
browser's own cursor and instant jumps come back, for a visitor whose system asks for reduced
motion.

## Change the look

- Colours, fonts, type sizes and every scroll effect: `src/styles/global.css`.
- The star field's density and depth: `SkyBackdrop/constants.ts`.
- The stars a visitor can join: `JoinableStars/constants.ts`.

Both component folders are under `src/modules/landing/components/`.

### Keep scrolling smooth

A scroll effect here changes only `opacity`, `transform`, `translate` or `scale`, and only on a plain
HTML box. The browser moves such a box as a finished picture, without drawing it again. Two effects
do redraw, each a small area for a short stretch of the scroll: the constellation lines that draw
themselves, and the chart's labels as they fade.

Keep to that when adding one. An effect on a group inside an SVG, or on a colour or a blur, is
redrawn on every scrolled frame; when the star chart turned that way, the menu and the section
headings dropped out of some frames. So the chart turns as a whole box (`GridFrame`), and the menu
bar fades one pane behind its links (`HeaderGlass`).

## Deploy to GitHub Pages

`.github/workflows/deploy.yml` builds and deploys on every push to `main`.

1. Push this project to the `jaykungcl.github.io` repository.
2. In the repository, open Settings → Pages and set Source to **GitHub Actions**.

`astro.config.mjs` sets `site` to `https://jaykungcl.github.io`. A user site is served from the
root, so no `base` is needed. If the site moves to a project repository, add
`base: '/<repository-name>'` there.

## Share card

`public/og.png` is the card social sites and chat apps show for a link to the site. It is a screenshot of
`scripts/share-card/card.html`, taken by headless Chrome. After changing that page, or the name or role it
prints, render it again:

```sh
npm run og
```

Its address, size and description live in `SHARE_IMAGE` in `src/modules/landing/locales.ts`, and
`src/layouts/BaseLayout.astro` prints the tags. Sites cache the card, so a change can take a while to show.

## Constellation art

The four figures in `public/plates/` are cut from Johannes Hevelius, *Firmamentum Sobiescianum, sive
Uranographia* (1690), plates GG (Virgo), HH (Libra), II (Scorpius) and KK (Sagittarius). The scans are from
Wikimedia Commons (source there: atlascoelestis.com), each marked public domain with no attribution required;
the credit under each plate is a courtesy. The scans are kept in `scripts/plates/`, and

```
npm run plates
```

rebuilds the art from them: crop to the figure, paper to transparent, ink to opaque, edges faded. The crop of
each plate is in `scripts/buildPlates.mjs`.

The plates are drawn on the ecliptic grid as seen from outside the celestial sphere, so the star figures are
drawn the same way. Each plate's `frame` in `SectionShell/mappers.ts` says where that crop puts ecliptic
longitude and latitude; it was fitted to the stars engraved on the plate (to about 2 px of the scan), and has
to be measured again if the crop changes.
