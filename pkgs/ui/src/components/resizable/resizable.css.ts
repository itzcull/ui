import { recipe } from '@vanilla-extract/recipes'
import { style } from '@vanilla-extract/css'

import { themeVars } from '../../styles/theme.css.ts'

export const resizablePanelGroup = style({
  display: 'flex',
  width: '100%',
  height: '100%',
  selectors: {
    '&[aria-orientation="vertical"]': {
      flexDirection: 'column'
    }
  }
})

export const resizablePanel = style({})

const ring = themeVars.color.ring

export const resizableHandle = recipe({
  base: {
    position: 'relative',
    display: 'flex',
    width: '1px',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: themeVars.color.border,
    outline: 'none',
    selectors: {
      '&::after': {
        content: '',
        position: 'absolute',
        insetBlock: 0,
        left: '50%',
        width: '0.25rem',
        transform: 'translateX(-50%)'
      },
      '&:focus-visible': {
        boxShadow: `0 0 0 1px ${ring}`
      },
      '&[aria-orientation="horizontal"]': {
        width: '100%',
        height: '1px'
      },
      '&[aria-orientation="horizontal"]::after': {
        left: 0,
        width: '100%',
        height: '0.25rem',
        transform: 'translateY(-50%)'
      }
    }
  },
  variants: {
    orientation: {
      vertical: {},
      horizontal: {}
    }
  },
  defaultVariants: {
    orientation: 'vertical'
  }
})

export const resizableHandleIcon = style({
  zIndex: 10,
  display: 'flex',
  width: '0.25rem',
  height: '1.5rem',
  flexShrink: 0,
  borderRadius: themeVars.radius.lg,
  backgroundColor: themeVars.color.border,
  selectors: {
    '[aria-orientation="horizontal"] > &': {
      transform: 'rotate(90deg)'
    }
  }
})
