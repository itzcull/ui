import { keyframes, style } from '@vanilla-extract/css'

import { themeVars } from '../../styles/theme.css.ts'

const hoverCardBottomIn = keyframes({
  from: {
    opacity: 0,
    transform: 'translateY(-0.5rem) scale(0.95)'
  },
  to: {
    opacity: 1,
    transform: 'translateY(0) scale(1)'
  }
})

const hoverCardBottomOut = keyframes({
  from: {
    opacity: 1,
    transform: 'translateY(0) scale(1)'
  },
  to: {
    opacity: 0,
    transform: 'translateY(-0.5rem) scale(0.95)'
  }
})

const hoverCardTopIn = keyframes({
  from: {
    opacity: 0,
    transform: 'translateY(0.5rem) scale(0.95)'
  },
  to: {
    opacity: 1,
    transform: 'translateY(0) scale(1)'
  }
})

const hoverCardTopOut = keyframes({
  from: {
    opacity: 1,
    transform: 'translateY(0) scale(1)'
  },
  to: {
    opacity: 0,
    transform: 'translateY(0.5rem) scale(0.95)'
  }
})

const hoverCardLeftIn = keyframes({
  from: {
    opacity: 0,
    transform: 'translateX(0.5rem) scale(0.95)'
  },
  to: {
    opacity: 1,
    transform: 'translateX(0) scale(1)'
  }
})

const hoverCardLeftOut = keyframes({
  from: {
    opacity: 1,
    transform: 'translateX(0) scale(1)'
  },
  to: {
    opacity: 0,
    transform: 'translateX(0.5rem) scale(0.95)'
  }
})

const hoverCardRightIn = keyframes({
  from: {
    opacity: 0,
    transform: 'translateX(-0.5rem) scale(0.95)'
  },
  to: {
    opacity: 1,
    transform: 'translateX(0) scale(1)'
  }
})

const hoverCardRightOut = keyframes({
  from: {
    opacity: 1,
    transform: 'translateX(0) scale(1)'
  },
  to: {
    opacity: 0,
    transform: 'translateX(-0.5rem) scale(0.95)'
  }
})

export const hoverCardPositioner = style({
  isolation: 'isolate',
  zIndex: 50
})

export const hoverCardContent = style({
  zIndex: 50,
  width: '18rem',
  transformOrigin: 'var(--transform-origin)',
  borderRadius: themeVars.radius['2xl'],
  backgroundColor: themeVars.color.popover,
  padding: '1rem',
  fontSize: '0.875rem',
  color: themeVars.color.popoverForeground,
  boxShadow: `0 0 0 1px color-mix(in oklab, ${themeVars.color.foreground} 5%, transparent), 0 25px 50px -12px rgb(0 0 0 / 0.25)`,
  outline: 'none',
  animationDuration: '100ms',
  animationFillMode: 'both',
  selectors: {
    '&[data-open][data-side="bottom"]': {
      animationName: hoverCardBottomIn,
      animationTimingFunction: 'ease-out'
    },
    '&[data-closed][data-side="bottom"]': {
      animationName: hoverCardBottomOut,
      animationTimingFunction: 'ease-in'
    },
    '&[data-open][data-side="top"]': {
      animationName: hoverCardTopIn,
      animationTimingFunction: 'ease-out'
    },
    '&[data-closed][data-side="top"]': {
      animationName: hoverCardTopOut,
      animationTimingFunction: 'ease-in'
    },
    '&[data-open][data-side="left"], &[data-open][data-side="inline-start"]': {
      animationName: hoverCardLeftIn,
      animationTimingFunction: 'ease-out'
    },
    '&[data-closed][data-side="left"], &[data-closed][data-side="inline-start"]': {
      animationName: hoverCardLeftOut,
      animationTimingFunction: 'ease-in'
    },
    '&[data-open][data-side="right"], &[data-open][data-side="inline-end"]': {
      animationName: hoverCardRightIn,
      animationTimingFunction: 'ease-out'
    },
    '&[data-closed][data-side="right"], &[data-closed][data-side="inline-end"]': {
      animationName: hoverCardRightOut,
      animationTimingFunction: 'ease-in'
    }
  }
})
