import { style } from '@vanilla-extract/css'

import { themeVars } from '../../styles/theme.css.ts'

const inputMuted = `color-mix(in oklab, ${themeVars.color.input} 30%, transparent)`
const ringSoft = `color-mix(in oklab, ${themeVars.color.ring} 50%, transparent)`
const destructiveSoft = `color-mix(in oklab, ${themeVars.color.destructive} 20%, transparent)`
const destructiveSoftDark = `color-mix(in oklab, ${themeVars.color.destructive} 40%, transparent)`

export const textarea = style({
  display: 'flex',
  fieldSizing: 'content',
  minHeight: '4rem',
  width: '100%',
  resize: 'none',
  borderRadius: themeVars.radius.xl,
  border: `1px solid ${themeVars.color.input}`,
  backgroundColor: inputMuted,
  paddingInline: '0.75rem',
  paddingBlock: '0.75rem',
  fontSize: '1rem',
  outline: 'none',
  transition: 'border-color 150ms ease, box-shadow 150ms ease, background-color 150ms ease',
  '@media': {
    'screen and (min-width: 48rem)': {
      fontSize: '0.875rem'
    }
  },
  selectors: {
    '&::placeholder': {
      color: themeVars.color.mutedForeground
    },
    '&:focus-visible': {
      borderColor: themeVars.color.ring,
      boxShadow: `0 0 0 3px ${ringSoft}`
    },
    '&:disabled': {
      cursor: 'not-allowed',
      opacity: 0.5
    },
    '&[aria-invalid="true"]': {
      borderColor: themeVars.color.destructive,
      boxShadow: `0 0 0 3px ${destructiveSoft}`
    },
    '.dark &[aria-invalid="true"]': {
      borderColor: `color-mix(in oklab, ${themeVars.color.destructive} 50%, transparent)`,
      boxShadow: `0 0 0 3px ${destructiveSoftDark}`
    }
  }
})
