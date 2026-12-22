import { globalStyle, keyframes, style } from '@vanilla-extract/css'

import { themeVars } from '../../styles/theme.css.ts'

globalStyle('.toaster', {
  vars: {
    '--normal-bg': themeVars.color.popover,
    '--normal-text': themeVars.color.popoverForeground,
    '--normal-border': themeVars.color.border,
    '--border-radius': themeVars.radius.base
  }
})

export const toast = style({})

const spin = keyframes({
  from: {
    transform: 'rotate(0deg)'
  },
  to: {
    transform: 'rotate(360deg)'
  }
})

export const icon = style({
  width: '1rem',
  height: '1rem'
})

export const loadingIcon = style({
  width: '1rem',
  height: '1rem',
  animation: `${spin} 1s linear infinite`
})
