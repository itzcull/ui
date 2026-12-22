import { keyframes, style } from '@vanilla-extract/css'

import { themeVars } from '../../styles/theme.css.ts'

const pulse = keyframes({
  '0%, 100%': { opacity: 1 },
  '50%': { opacity: 0.5 }
})

export const skeleton = style({
  borderRadius: themeVars.radius.xl,
  backgroundColor: themeVars.color.muted,
  animation: `${pulse} 2s cubic-bezier(0.4, 0, 0.6, 1) infinite`,
  '@media': {
    '(prefers-reduced-motion: reduce)': {
      animation: 'none'
    }
  }
})
