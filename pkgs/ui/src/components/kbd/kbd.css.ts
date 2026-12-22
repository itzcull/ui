import { globalStyle, style } from '@vanilla-extract/css'
import { themeVars } from '../../styles/theme.css.ts'

export const kbd = style({
  pointerEvents: 'none',
  display: 'inline-flex',
  width: 'fit-content',
  minWidth: '1.25rem',
  height: '1.25rem',
  alignItems: 'center',
  justifyContent: 'center',
  gap: '0.25rem',
  borderRadius: themeVars.radius.sm,
  backgroundColor: themeVars.color.muted,
  padding: '0 0.25rem',
  fontFamily: themeVars.font.sans,
  fontSize: '0.75rem',
  fontWeight: 500,
  color: themeVars.color.mutedForeground,
  userSelect: 'none'
})

export const kbdGroup = style({
  display: 'inline-flex',
  alignItems: 'center',
  gap: '0.25rem'
})

globalStyle(`${kbd} svg:not([class*="size-"])`, {
  width: '0.75rem',
  height: '0.75rem'
})
