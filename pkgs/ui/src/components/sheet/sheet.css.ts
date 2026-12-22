import { recipe } from '@vanilla-extract/recipes'
import { style } from '@vanilla-extract/css'

import { themeVars } from '../../styles/theme.css.ts'

export const sheet = style({})

export const sheetTrigger = style({})

export const sheetClose = style({})

export const sheetPortal = style({})

export const sheetOverlay = style({
  position: 'fixed',
  inset: 0,
  zIndex: 50,
  backgroundColor: 'rgb(0 0 0 / 0.8)',
  transition: 'opacity 150ms ease',
  selectors: {
    '&[data-starting-style], &[data-ending-style]': {
      opacity: 0
    }
  },
  '@supports': {
    '(backdrop-filter: blur(0))': {
      backdropFilter: 'blur(4px)'
    }
  }
})

export const sheetContent = recipe({
  base: {
    position: 'fixed',
    zIndex: 50,
    display: 'flex',
    flexDirection: 'column',
    backgroundColor: themeVars.color.popover,
    color: themeVars.color.popoverForeground,
    backgroundClip: 'padding-box',
    fontSize: '0.875rem',
    boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1)',
    transition: 'transform 200ms ease-in-out, opacity 200ms ease-in-out',
    selectors: {
      '&[data-starting-style], &[data-ending-style]': {
        opacity: 0
      }
    }
  },
  variants: {
    size: {
      default: {},
      wide: {}
    },
    side: {
      top: {
        top: 0,
        left: 0,
        right: 0,
        height: 'auto',
        borderBottom: `1px solid ${themeVars.color.border}`,
        selectors: {
          '&[data-starting-style], &[data-ending-style]': {
            transform: 'translateY(-2.5rem)'
          }
        }
      },
      right: {
        top: 0,
        right: 0,
        bottom: 0,
        width: '75%',
        height: '100%',
        borderLeft: `1px solid ${themeVars.color.border}`,
        '@media': {
          'screen and (min-width: 640px)': {
            maxWidth: '24rem'
          }
        },
        selectors: {
          '&[data-starting-style], &[data-ending-style]': {
            transform: 'translateX(2.5rem)'
          }
        }
      },
      bottom: {
        right: 0,
        bottom: 0,
        left: 0,
        height: 'auto',
        borderTop: `1px solid ${themeVars.color.border}`,
        selectors: {
          '&[data-starting-style], &[data-ending-style]': {
            transform: 'translateY(2.5rem)'
          }
        }
      },
      left: {
        top: 0,
        bottom: 0,
        left: 0,
        width: '75%',
        height: '100%',
        borderRight: `1px solid ${themeVars.color.border}`,
        '@media': {
          'screen and (min-width: 640px)': {
            maxWidth: '24rem'
          }
        },
        selectors: {
          '&[data-starting-style], &[data-ending-style]': {
            transform: 'translateX(-2.5rem)'
          }
        }
      }
    }
  },
  compoundVariants: [
    {
      variants: { side: 'right', size: 'wide' },
      style: {
        width: '90%',
        '@media': {
          'screen and (min-width: 640px)': {
            maxWidth: '42rem'
          }
        }
      }
    },
    {
      variants: { side: 'left', size: 'wide' },
      style: {
        width: '90%',
        '@media': {
          'screen and (min-width: 640px)': {
            maxWidth: '42rem'
          }
        }
      }
    }
  ],
  defaultVariants: {
    side: 'right',
    size: 'default'
  }
})

export const sheetCloseButton = style({
  position: 'absolute',
  top: '1rem',
  right: '1rem'
})

export const sheetHeader = style({
  display: 'flex',
  flexDirection: 'column',
  gap: '0.375rem',
  padding: '1.5rem'
})

export const sheetFooter = style({
  marginTop: 'auto',
  display: 'flex',
  flexDirection: 'column',
  gap: '0.5rem',
  padding: '1.5rem'
})

export const sheetTitle = style({
  fontFamily: themeVars.font.heading,
  fontSize: '1rem',
  fontWeight: 500,
  color: themeVars.color.foreground
})

export const sheetDescription = style({
  fontSize: '0.875rem',
  color: themeVars.color.mutedForeground
})
