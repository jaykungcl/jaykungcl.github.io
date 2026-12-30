import { COPIED, COPIED_HOLD_MS, COPY_SELECTOR, NOT_COPIED, STATUS_SELECTOR } from './constants'

/**
 * Makes every button marked `data-copy` put that attribute's text on the clipboard
 * when pressed, and say so for a moment: `data-copied` turns `true`, and the button's
 * `data-copied-label` is written into the element marked `data-copy-status` inside it.
 *
 * @remarks
 * - The buttons are expected to start `hidden`. One is shown only where the browser
 *   has a clipboard to write to, and hidden again if the browser refuses the write,
 *   so a visitor never sees a button that does nothing.
 * - Give the status element `aria-live`, so a screen reader hears the confirmation;
 *   it can be hidden from sight where the button confirms with a drawing.
 * - What a copied button looks like is up to its styles.
 * - Call it once, after the page's markup is in place.
 *
 * @example In a page script
 * ```ts
 * enableCopyButtons()
 * ```
 */
export default function enableCopyButtons(): void {
  if (!navigator.clipboard) {
    return
  }

  for (const button of document.querySelectorAll<HTMLButtonElement>(COPY_SELECTOR)) {
    const status = button.querySelector<HTMLElement>(STATUS_SELECTOR)
    let resetTimer: number | undefined

    const sayStatus = (text: string): void => {
      if (status) {
        status.textContent = text
      }
    }

    const handleReset = (): void => {
      button.dataset.copied = NOT_COPIED
      sayStatus('')
    }

    const handleCopied = (): void => {
      window.clearTimeout(resetTimer)
      button.dataset.copied = COPIED
      sayStatus(button.dataset.copiedLabel ?? '')
      resetTimer = window.setTimeout(handleReset, COPIED_HOLD_MS)
    }

    const handleRefused = (): void => {
      button.hidden = true
    }

    const handleClick = (): void => {
      navigator.clipboard.writeText(button.dataset.copy ?? '').then(handleCopied, handleRefused)
    }

    button.hidden = false
    button.addEventListener('click', handleClick)
  }
}
