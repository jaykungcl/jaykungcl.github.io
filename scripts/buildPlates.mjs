/**
 * Turns scans of engraved atlas plates into line art the page can tint: each scan is
 * cropped to its main figure, the paper becomes transparent and the ink opaque, and
 * the edges fade out, so CSS can use the result as a mask.
 *
 * Usage: node scripts/buildPlates.mjs <folder of .jpg scans> <output folder>
 */
import { basename, extname, join } from 'node:path'

import sharp from 'sharp'

// NOTE: the part of each scan that holds the constellation's own figure, at the plate's 6:5 shape
const CROPS = {
  'virgo.jpg': { left: 30, top: 30, width: 440, height: 367 },
  'libra.jpg': { left: 110, top: 35, width: 366, height: 305 },
  'scorpius.jpg': { left: 20, top: 80, width: 487, height: 406 },
  'sagittarius.jpg': { left: 70, top: 55, width: 498, height: 415 },
}

const OUTPUT_WIDTH_PX = 720

const OUTPUT_HEIGHT_PX = 600

// NOTE: wide enough to follow the uneven light of a photographed page, not the linework
const PAPER_BLUR_SIGMA = 40

// NOTE: brightness relative to the surrounding paper: above the first is paper, below the second is solid ink
const PAPER_LEVEL = 0.9

const INK_LEVEL = 0.3

// NOTE: how far from the centre, 0 to 1, the fade to nothing starts and ends
const FADE_FROM = 0.84

const FADE_TO = 1

const FADE_ROUNDNESS = 6

const OPAQUE = 255

const [inputDir, outputDir] = process.argv.slice(2)

if (!inputDir || !outputDir) {
  throw new Error('Usage: node scripts/buildPlates.mjs <folder of .jpg scans> <output folder>')
}

const smoothstep = (value) => {
  const clamped = Math.min(1, Math.max(0, value))

  return clamped * clamped * (3 - 2 * clamped)
}

for (const [file, crop] of Object.entries(CROPS)) {
  const figure = sharp(join(inputDir, file))
    .extract(crop)
    .greyscale()
    .resize(OUTPUT_WIDTH_PX, OUTPUT_HEIGHT_PX, { fit: 'fill', kernel: 'lanczos3' })
  const ink = await figure.clone().raw().toBuffer()
  const paper = await sharp(ink, { raw: { width: OUTPUT_WIDTH_PX, height: OUTPUT_HEIGHT_PX, channels: 1 } })
    .blur(PAPER_BLUR_SIGMA)
    .raw()
    .toBuffer()
  const plate = Buffer.alloc(OUTPUT_WIDTH_PX * OUTPUT_HEIGHT_PX * 2)

  for (let pixel = 0; pixel < ink.length; pixel += 1) {
    const across = ((pixel % OUTPUT_WIDTH_PX) / OUTPUT_WIDTH_PX) * 2 - 1
    const down = (Math.floor(pixel / OUTPUT_WIDTH_PX) / OUTPUT_HEIGHT_PX) * 2 - 1
    const fromCentre = (Math.abs(across) ** FADE_ROUNDNESS + Math.abs(down) ** FADE_ROUNDNESS) ** (1 / FADE_ROUNDNESS)
    const fade = 1 - smoothstep((fromCentre - FADE_FROM) / (FADE_TO - FADE_FROM))
    const relative = ink[pixel] / Math.max(paper[pixel], 1)
    const coverage = Math.min(1, Math.max(0, (PAPER_LEVEL - relative) / (PAPER_LEVEL - INK_LEVEL)))

    plate[pixel * 2 + 1] = Math.round(coverage * fade * OPAQUE)
  }

  const output = join(outputDir, `${basename(file, extname(file))}.webp`)

  await sharp(plate, { raw: { width: OUTPUT_WIDTH_PX, height: OUTPUT_HEIGHT_PX, channels: 2 } })
    .webp({ quality: 82, alphaQuality: 92 })
    .toFile(output)
  console.log(output)
}
