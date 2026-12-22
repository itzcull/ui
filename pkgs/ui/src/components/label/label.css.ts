import { style } from '@vanilla-extract/css'

export const label = style({
  display: 'flex',
  alignItems: 'center',
  gap: '0.5rem',
  fontSize: '0.875rem',
  lineHeight: 1,
  fontWeight: 500,
  userSelect: 'none',
  selectors: {
    '.group[data-disabled="true"] &': {
      pointerEvents: 'none',
      opacity: 0.5
    },
    '.peer:disabled ~ &': {
      cursor: 'not-allowed',
      opacity: 0.5
    }
  }
})
