import { globalStyle, style } from '@vanilla-extract/css'

import { themeVars } from '../../styles/theme.css.ts'

const mutedHalf = `color-mix(in oklab, ${themeVars.color.muted} 50%, transparent)`

export const tableContainer = style({
  position: 'relative',
  width: '100%',
  overflowX: 'auto'
})

export const table = style({
  width: '100%',
  captionSide: 'bottom',
  fontSize: '0.875rem'
})

export const tableHeader = style({})

globalStyle(`${tableHeader} tr`, {
  borderBottom: `1px solid ${themeVars.color.border}`
})

export const tableBody = style({})

globalStyle(`${tableBody} tr:last-child`, {
  borderBottom: 0
})

export const tableFooter = style({
  borderTop: `1px solid ${themeVars.color.border}`,
  backgroundColor: mutedHalf,
  fontWeight: 500
})

globalStyle(`${tableFooter} > tr:last-child`, {
  borderBottom: 0
})

export const tableRow = style({
  borderBottom: `1px solid ${themeVars.color.border}`,
  transition: 'background-color 150ms ease',
  selectors: {
    '&:hover': {
      backgroundColor: mutedHalf
    },
    '&:has([aria-expanded="true"])': {
      backgroundColor: mutedHalf
    },
    '&[data-state="selected"]': {
      backgroundColor: themeVars.color.muted
    }
  }
})

export const tableHead = style({
  height: '3rem',
  paddingInline: '0.75rem',
  textAlign: 'left',
  verticalAlign: 'middle',
  fontWeight: 500,
  whiteSpace: 'nowrap',
  color: themeVars.color.foreground
})

globalStyle(`${tableHead}:has([role="checkbox"])`, {
  paddingRight: 0
})

export const tableCell = style({
  padding: '0.75rem',
  verticalAlign: 'middle',
  whiteSpace: 'nowrap'
})

globalStyle(`${tableCell}:has([role="checkbox"])`, {
  paddingRight: 0
})

export const tableCaption = style({
  marginTop: '1rem',
  fontSize: '0.875rem',
  color: themeVars.color.mutedForeground
})
