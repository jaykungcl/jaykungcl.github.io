export const TURN_EASE_SELECTOR = '[data-turn-ease]'

export const TURN_KEYFRAMES: Keyframe[] = [
  { opacity: 0, translate: '0 10px' },
  { opacity: 1, translate: '0 0' },
]

export const TURN_TIMING: KeyframeAnimationOptions = {
  duration: 520,
  easing: 'cubic-bezier(0.2, 0.7, 0.2, 1)',
}
