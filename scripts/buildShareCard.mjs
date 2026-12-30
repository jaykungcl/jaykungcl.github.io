/**
 * Renders the card that social sites show when the site's address is shared: opens
 * `scripts/share-card/card.html` in headless Chrome and saves a screenshot of it.
 *
 * Usage: node scripts/buildShareCard.mjs <output .png>
 *
 * Set CHROME_PATH where Chrome is not at its usual macOS place.
 */
import { spawn } from 'node:child_process'
import { once } from 'node:events'
import { existsSync, mkdtempSync, rmSync, statSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join, resolve } from 'node:path'
import { setTimeout as wait } from 'node:timers/promises'
import { pathToFileURL } from 'node:url'

const DEFAULT_CHROME_PATH = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'

// NOTE: the size social sites ask for; a larger card is scaled down, a smaller one is shown as a thumbnail
const CARD_WIDTH_PX = 1200

const CARD_HEIGHT_PX = 630

// NOTE: virtual time for the fonts to load before the screenshot
const FONT_LOAD_BUDGET_MS = 3000

const POLL_MS = 250

const GIVE_UP_MS = 30_000

const CLEANUP_RETRIES = 8

const [outputArgument] = process.argv.slice(2)

if (!outputArgument) {
  throw new Error('Usage: node scripts/buildShareCard.mjs <output .png>')
}

const outputPath = resolve(outputArgument)
const cardUrl = pathToFileURL(resolve(import.meta.dirname, 'share-card/card.html')).href
const profileDir = mkdtempSync(join(tmpdir(), 'share-card-'))

rmSync(outputPath, { force: true })

const chrome = spawn(
  process.env.CHROME_PATH ?? DEFAULT_CHROME_PATH,
  [
    '--headless=new',
    '--hide-scrollbars',
    '--allow-file-access-from-files',
    '--force-device-scale-factor=1',
    '--no-first-run',
    `--user-data-dir=${profileDir}`,
    `--window-size=${CARD_WIDTH_PX},${CARD_HEIGHT_PX}`,
    `--virtual-time-budget=${FONT_LOAD_BUDGET_MS}`,
    `--screenshot=${outputPath}`,
    cardUrl,
  ],
  { stdio: 'ignore' },
)

/**
 * NOTE: headless Chrome writes the screenshot and then may never exit, so the file
 * is the signal: once it has stopped growing, Chrome is stopped from here.
 */
let lastSize = -1
let isWritten = false

for (let waited = 0; waited < GIVE_UP_MS && !isWritten; waited += POLL_MS) {
  await wait(POLL_MS)

  const size = existsSync(outputPath) ? statSync(outputPath).size : -1

  isWritten = size > 0 && size === lastSize
  lastSize = size
}

chrome.kill()
await once(chrome, 'exit')
// NOTE: Chrome's helpers can still be writing to the profile for a moment after it exits
rmSync(profileDir, { recursive: true, force: true, maxRetries: CLEANUP_RETRIES, retryDelay: POLL_MS })

if (!isWritten) {
  throw new Error(`Chrome wrote no screenshot within ${GIVE_UP_MS / 1000}s`)
}

console.log(`share card → ${outputArgument}`)
