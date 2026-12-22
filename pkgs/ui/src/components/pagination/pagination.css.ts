import { globalStyle, style } from '@vanilla-extract/css'

export const pagination = style({
  display: 'flex',
  width: '100%',
  justifyContent: 'center',
  marginLeft: 'auto',
  marginRight: 'auto'
})

export const paginationContent = style({
  display: 'flex',
  alignItems: 'center',
  gap: '0.25rem'
})

export const paginationItem = style({})

export const paginationLink = style({})

export const paginationPrevious = style({
  paddingLeft: '0.5rem'
})

export const paginationPreviousText = style({
  '@media': {
    'screen and (max-width: 639px)': {
      display: 'none'
    }
  }
})

export const paginationNext = style({
  paddingRight: '0.5rem'
})

export const paginationNextText = style({
  '@media': {
    'screen and (max-width: 639px)': {
      display: 'none'
    }
  }
})

export const paginationEllipsis = style({
  display: 'flex',
  width: '2.25rem',
  height: '2.25rem',
  alignItems: 'center',
  justifyContent: 'center'
})

globalStyle(`${paginationEllipsis} svg:not([class*="size-"])`, {
  width: '1rem',
  height: '1rem'
})
