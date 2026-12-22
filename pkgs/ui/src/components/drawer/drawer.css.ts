import { fallbackVar, style } from '@vanilla-extract/css'
import { recipe } from '@vanilla-extract/recipes'
import { baseUiVars } from '../../styles/base-ui.css.ts'
import { defaultsLayer } from '../../styles/layers.css.ts'
import { themeVars } from '../../styles/theme.css.ts'

export const drawerBackdrop = recipe({
  base: {
    '@layer': {
      [defaultsLayer]: {
        position: 'fixed',
        inset: 0,
        zIndex: 50,
        background: 'rgb(0 0 0 / 0.8)',
        opacity: `calc(1 - ${fallbackVar(baseUiVars.drawer.swipeProgress, '0')})`,
        transition: 'opacity 450ms cubic-bezier(0.32, 0.72, 0, 1)',
        '@supports': {
          '((-webkit-backdrop-filter: blur(1px)) or (backdrop-filter: blur(1px)))': {
            backdropFilter: 'blur(4px)',
            WebkitBackdropFilter: 'blur(4px)'
          }
        },
        selectors: {
          '&[hidden]': { display: 'none' },
          '&[data-starting-style], &[data-ending-style]': { opacity: 0 },
          // The installed Viewport sets this native attribute during a gesture.
          '&[data-swiping]': { transitionDuration: '0ms' }
        },
        '@media': { '(prefers-reduced-motion: reduce)': { transitionDuration: '0.01ms' } }
      }
    }
  }
})

export const drawerViewport = recipe({
  base: {
    '@layer': {
      [defaultsLayer]: {
        position: 'fixed',
        inset: 0,
        zIndex: 50,
        // Empty space must remain interactive in nonmodal compositions. Base UI's
        // modal backdrop (and any caller Backdrop) owns outside dismissal.
        pointerEvents: 'none',
        selectors: { '&[hidden]': { display: 'none' } }
      }
    }
  }
})

export const drawerPopup = recipe({
  base: {
    '@layer': {
      [defaultsLayer]: {
        position: 'fixed',
        zIndex: 50,
        pointerEvents: 'auto',
        display: 'flex',
        flexDirection: 'column',
        gap: '1rem',
        minHeight: 0,
        maxHeight: 'calc(100dvh - 6rem)',
        boxSizing: 'border-box',
        overflowY: 'auto',
        padding: '1rem',
        borderRadius: themeVars.radius['4xl'],
        border: `1px solid ${themeVars.color.border}`,
        background: themeVars.color.popover,
        color: themeVars.color.popoverForeground,
        fontSize: '0.875rem',
        outline: 'none',
        transform: `translate3d(${fallbackVar(baseUiVars.drawer.swipeMovementX, '0px')}, calc(${fallbackVar(baseUiVars.drawer.snapPointOffset, '0px')} + ${fallbackVar(baseUiVars.drawer.swipeMovementY, '0px')}), 0)`,
        transition: 'transform 450ms cubic-bezier(0.22, 1, 0.36, 1)',
        selectors: {
          '&[hidden]': { display: 'none' },
          '&[data-swipe-direction="down"]': { bottom: '0.5rem', left: '0.5rem', right: '0.5rem' },
          '&[data-swipe-direction="up"]': { top: '0.5rem', left: '0.5rem', right: '0.5rem' },
          '&[data-swipe-direction="left"]': {
            left: '0.5rem',
            top: '0.5rem',
            bottom: '0.5rem',
            width: 'min(75%, 24rem)',
            maxHeight: 'calc(100dvh - 1rem)'
          },
          '&[data-swipe-direction="right"]': {
            right: '0.5rem',
            top: '0.5rem',
            bottom: '0.5rem',
            width: 'min(75%, 24rem)',
            maxHeight: 'calc(100dvh - 1rem)'
          },
          '&[data-swiping]': { transitionDuration: '0ms' },
          '&[data-ending-style]': {
            transitionDuration: `calc(${fallbackVar(baseUiVars.drawer.swipeStrength, '1')} * 400ms)`
          },
          '&[data-swipe-direction="down"][data-starting-style], &[data-swipe-direction="down"][data-ending-style]':
            { transform: 'translate3d(0, calc(100% + 1rem), 0)' },
          '&[data-swipe-direction="up"][data-starting-style], &[data-swipe-direction="up"][data-ending-style]':
            { transform: 'translate3d(0, calc(-100% - 1rem), 0)' },
          '&[data-swipe-direction="left"][data-starting-style], &[data-swipe-direction="left"][data-ending-style]':
            { transform: 'translate3d(calc(-100% - 1rem), 0, 0)' },
          '&[data-swipe-direction="right"][data-starting-style], &[data-swipe-direction="right"][data-ending-style]':
            { transform: 'translate3d(calc(100% + 1rem), 0, 0)' },
          '&[data-nested-drawer-open]': { filter: 'brightness(0.95)' }
        },
        '@media': {
          '(prefers-reduced-motion: reduce)': {
            transitionDuration: '0.01ms',
            selectors: { '&[data-ending-style]': { transitionDuration: '0.01ms' } }
          }
        }
      }
    }
  }
})

export const drawerContent = recipe({
  base: {
    '@layer': {
      [defaultsLayer]: {
        flex: '1 1 auto',
        minHeight: 0,
        overflowY: 'auto',
        overscrollBehavior: 'contain',
        selectors: { '&[hidden]': { display: 'none' } }
      }
    }
  }
})

export const drawerTitle = recipe({
  base: {
    '@layer': {
      [defaultsLayer]: {
        fontFamily: themeVars.font.heading,
        fontSize: '1rem',
        fontWeight: 500,
        color: themeVars.color.foreground
      }
    }
  }
})

export const drawerDescription = recipe({
  base: {
    '@layer': {
      [defaultsLayer]: {
        fontSize: '0.875rem',
        color: themeVars.color.mutedForeground
      }
    }
  }
})

export const vaulDrawerOverlay = style({
  position: 'fixed',
  inset: 0,
  zIndex: 50,
  backgroundColor: 'rgb(0 0 0 / 0.8)',
  transition: 'opacity 150ms ease',
  '@supports': {
    '((-webkit-backdrop-filter: blur(1px)) or (backdrop-filter: blur(1px)))': {
      backdropFilter: 'blur(4px)',
      WebkitBackdropFilter: 'blur(4px)'
    }
  },
  selectors: { '&[data-open]': { opacity: 1 }, '&[data-closed]': { opacity: 0 } }
})

export const vaulDrawerContent = style({
  position: 'fixed',
  zIndex: 50,
  display: 'flex',
  height: 'auto',
  flexDirection: 'column',
  background: 'transparent',
  padding: '1rem',
  fontSize: '0.875rem',
  color: themeVars.color.popoverForeground,
  selectors: {
    '&::before': {
      content: '',
      position: 'absolute',
      inset: '0.5rem',
      zIndex: -10,
      borderRadius: themeVars.radius['4xl'],
      border: `1px solid ${themeVars.color.border}`,
      backgroundColor: themeVars.color.popover
    },
    '&[data-vaul-drawer-direction="bottom"]': {
      right: 0,
      bottom: 0,
      left: 0,
      marginTop: '6rem',
      maxHeight: '80vh'
    },
    '&[data-vaul-drawer-direction="left"]': { top: 0, bottom: 0, left: 0, width: '75%' },
    '&[data-vaul-drawer-direction="right"]': { top: 0, right: 0, bottom: 0, width: '75%' },
    '&[data-vaul-drawer-direction="top"]': {
      top: 0,
      right: 0,
      left: 0,
      marginBottom: '6rem',
      maxHeight: '80vh'
    }
  },
  '@media': {
    'screen and (min-width: 640px)': {
      selectors: {
        '&[data-vaul-drawer-direction="left"]': { maxWidth: '24rem' },
        '&[data-vaul-drawer-direction="right"]': { maxWidth: '24rem' }
      }
    }
  }
})

export const vaulDrawerHandle = style({
  marginTop: '1rem',
  marginRight: 'auto',
  marginLeft: 'auto',
  display: 'none',
  height: '0.375rem',
  width: '100px',
  flexShrink: 0,
  borderRadius: '9999px',
  backgroundColor: themeVars.color.muted,
  selectors: {
    [`${vaulDrawerContent}[data-vaul-drawer-direction="bottom"] &`]: { display: 'block' }
  }
})

export const vaulDrawerCloseButton = style({ position: 'absolute', top: '1rem', right: '1rem' })

export const vaulDrawerScreenReaderOnly = style({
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

export const vaulDrawerHeader = style({
  display: 'flex',
  flexDirection: 'column',
  gap: '0.125rem',
  padding: '1rem',
  selectors: {
    [`${vaulDrawerContent}[data-vaul-drawer-direction="bottom"] &`]: { textAlign: 'center' },
    [`${vaulDrawerContent}[data-vaul-drawer-direction="top"] &`]: { textAlign: 'center' }
  },
  '@media': { 'screen and (min-width: 768px)': { gap: '0.375rem', textAlign: 'left' } }
})

export const vaulDrawerFooter = style({
  marginTop: 'auto',
  display: 'flex',
  flexDirection: 'column',
  gap: '0.5rem',
  padding: '1rem'
})

export const vaulDrawerTitle = style({
  fontFamily: themeVars.font.heading,
  fontSize: '1rem',
  fontWeight: 500,
  color: themeVars.color.foreground
})

export const vaulDrawerDescription = style({
  fontSize: '0.875rem',
  color: themeVars.color.mutedForeground
})
