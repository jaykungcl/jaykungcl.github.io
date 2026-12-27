/**
 * NOTE: anything the visitor does to move the page themselves ends the glide.
 */
export const INTERRUPT_EVENTS = ['wheel', 'touchstart', 'keydown', 'pointerdown'] as const
