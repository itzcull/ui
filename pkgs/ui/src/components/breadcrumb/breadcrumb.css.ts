import { globalStyle, style } from '@vanilla-extract/css'
import { themeVars } from '../../styles/theme.css.ts'

export const root = style({})

export const list = style({
  display: 'flex',
  flexWrap: 'wrap',
  alignItems: 'center',
  gap: '0.375rem',
  color: themeVars.color.mutedForeground,
  fontSize: '0.875rem',
  overflowWrap: 'break-word',
  '@media': {
    'screen and (min-width: 40rem)': {
      gap: '0.625rem'
    }
  }
})

export const item = style({
  display: 'inline-flex',
  alignItems: 'center',
  gap: '0.375rem'
})

export const link = style({
  transition: 'color 150ms ease',
  selectors: {
    '&:hover': {
      color: themeVars.color.foreground
    }
  }
})

export const page = style({
  color: themeVars.color.foreground,
  fontWeight: 400
})

export const separator = style({})

export const ellipsis = style({
  display: 'flex',
  width: '1.25rem',
  height: '1.25rem',
  alignItems: 'center',
  justifyContent: 'center'
})

export const screenReaderOnly = style({
  position: 'absolute',
  width: '1px',
  height: '1px',
  padding: 0,
  margin: '-1px',
  overflow: 'hidden',
  clip: 'rect(0, 0, 0, 0)',
  whiteSpace: 'nowrap',
  border: 0
})

globalStyle(`${separator} > svg`, {
  width: '0.875rem',
  height: '0.875rem'
})

globalStyle(`${ellipsis} > svg`, {
  width: '1rem',
  height: '1rem'
})
