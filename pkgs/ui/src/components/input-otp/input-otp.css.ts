import { globalStyle, keyframes, style } from '@vanilla-extract/css'

import { themeVars } from '../../styles/theme.css.ts'

const caretBlink = keyframes({
  '0%, 70%, 100%': {
    opacity: 1
  },
  '20%, 50%': {
    opacity: 0
  }
})

export const inputOtpContainer = style({
  display: 'flex',
  alignItems: 'center',
  selectors: {
    '&:has(:disabled)': {
      opacity: 0.5
    }
  }
})

export const inputOtpInput = style({
  selectors: {
    '&:disabled': {
      cursor: 'not-allowed'
    }
  }
})

export const inputOtpGroup = style({
  display: 'flex',
  alignItems: 'center',
  borderRadius: themeVars.radius['4xl'],
  selectors: {
    '&:has([aria-invalid="true"])': {
      borderColor: themeVars.color.destructive,
      boxShadow: `0 0 0 3px color-mix(in oklab, ${themeVars.color.destructive} 20%, transparent)`
    },
    '.dark &:has([aria-invalid="true"])': {
      boxShadow: `0 0 0 3px color-mix(in oklab, ${themeVars.color.destructive} 40%, transparent)`
    }
  }
})

export const inputOtpSlot = style({
  position: 'relative',
  display: 'flex',
  width: '2.25rem',
  height: '2.25rem',
  alignItems: 'center',
  justifyContent: 'center',
  borderTop: `1px solid ${themeVars.color.input}`,
  borderRight: `1px solid ${themeVars.color.input}`,
  borderBottom: `1px solid ${themeVars.color.input}`,
  backgroundColor: `color-mix(in oklab, ${themeVars.color.input} 30%, transparent)`,
  fontSize: '0.875rem',
  transition: 'border-color 150ms ease, box-shadow 150ms ease',
  outline: 'none',
  selectors: {
    '&:first-child': {
      borderLeft: `1px solid ${themeVars.color.input}`,
      borderTopLeftRadius: themeVars.radius['4xl'],
      borderBottomLeftRadius: themeVars.radius['4xl']
    },
    '&:last-child': {
      borderTopRightRadius: themeVars.radius['4xl'],
      borderBottomRightRadius: themeVars.radius['4xl']
    },
    '&[aria-invalid="true"]': {
      borderColor: themeVars.color.destructive
    },
    '&[data-active="true"]': {
      zIndex: 10,
      borderColor: themeVars.color.ring,
      boxShadow: `0 0 0 3px color-mix(in oklab, ${themeVars.color.ring} 50%, transparent)`
    },
    '&[data-active="true"][aria-invalid="true"]': {
      borderColor: themeVars.color.destructive,
      boxShadow: `0 0 0 3px color-mix(in oklab, ${themeVars.color.destructive} 20%, transparent)`
    },
    '.dark &[data-active="true"][aria-invalid="true"]': {
      boxShadow: `0 0 0 3px color-mix(in oklab, ${themeVars.color.destructive} 40%, transparent)`
    }
  }
})

export const inputOtpFakeCaretWrapper = style({
  pointerEvents: 'none',
  position: 'absolute',
  inset: 0,
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center'
})

export const inputOtpFakeCaret = style({
  width: '1px',
  height: '1rem',
  animation: `${caretBlink} 1s ease-in-out infinite`,
  backgroundColor: themeVars.color.foreground
})

export const inputOtpSeparator = style({
  display: 'flex',
  alignItems: 'center'
})

globalStyle(`${inputOtpSeparator} svg:not([class*="size-"])`, {
  width: '1rem',
  height: '1rem'
})
