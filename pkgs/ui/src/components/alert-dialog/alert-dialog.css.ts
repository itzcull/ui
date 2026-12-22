import { keyframes } from '@vanilla-extract/css'
import { recipe } from '@vanilla-extract/recipes'
import { defaultsLayer } from '../../styles/layers.css.ts'
import { themeVars } from '../../styles/theme.css.ts'

const backdropEnter = keyframes({ from: { opacity: 0 }, to: { opacity: 1 } })
const backdropExit = keyframes({ from: { opacity: 1 }, to: { opacity: 0 } })
// Scale independently of positioning so consumer transforms remain effective during animation.
const popupEnter = keyframes({
  from: { opacity: 0, scale: '0.95' },
  to: { opacity: 1, scale: '1' }
})
const popupExit = keyframes({ from: { opacity: 1, scale: '1' }, to: { opacity: 0, scale: '0.95' } })

export const alertDialogBackdrop = recipe({
  base: {
    '@layer': {
      [defaultsLayer]: {
        position: 'fixed',
        inset: 0,
        isolation: 'isolate',
        zIndex: 50,
        background: 'rgb(0 0 0 / 0.8)',
        '@supports': {
          '((-webkit-backdrop-filter: blur(1px)) or (backdrop-filter: blur(1px)))': {
            backdropFilter: 'blur(4px)',
            WebkitBackdropFilter: 'blur(4px)'
          }
        },
        selectors: {
          '&[data-open]': { animation: `${backdropEnter} 100ms ease-out` },
          '&[data-closed]': { animation: `${backdropExit} 100ms ease-in` }
        },
        '@media': {
          '(prefers-reduced-motion: reduce)': {
            selectors: { '&[data-open], &[data-closed]': { animationDuration: '0.01ms' } }
          }
        }
      }
    }
  }
})

export const alertDialogPopup = recipe({
  base: {
    '@layer': {
      [defaultsLayer]: {
        position: 'fixed',
        top: '50%',
        left: '50%',
        zIndex: 50,
        display: 'grid',
        width: '100%',
        gap: '1.5rem',
        boxSizing: 'border-box',
        transform: 'translate(-50%, -50%)',
        borderRadius: themeVars.radius['4xl'],
        background: themeVars.color.popover,
        padding: '1.5rem',
        color: themeVars.color.popoverForeground,
        outline: 'none',
        boxShadow: `0 0 0 1px color-mix(in oklab, ${themeVars.color.foreground} 5%, transparent)`,
        selectors: {
          '&[hidden]': { display: 'none' },
          '&[data-open]': { animation: `${popupEnter} 100ms ease-out` },
          '&[data-closed]': { animation: `${popupExit} 100ms ease-in` }
        },
        '@media': {
          '(prefers-reduced-motion: reduce)': {
            selectors: { '&[data-open], &[data-closed]': { animationDuration: '0.01ms' } }
          }
        }
      }
    }
  },
  variants: {
    size: {
      default: {
        '@layer': {
          [defaultsLayer]: {
            maxWidth: '20rem',
            '@media': { 'screen and (min-width: 40rem)': { maxWidth: '28rem' } }
          }
        }
      },
      sm: { '@layer': { [defaultsLayer]: { maxWidth: '20rem' } } }
    }
  },
  defaultVariants: { size: 'default' }
})

export const alertDialogViewport = recipe({
  base: {
    '@layer': {
      [defaultsLayer]: {
        position: 'fixed',
        inset: 0,
        zIndex: 50,
        overflowY: 'auto',
        display: 'grid',
        placeItems: 'center',
        padding: '1.5rem',
        boxSizing: 'border-box',
        selectors: { '&[hidden]': { display: 'none' } }
      }
    }
  }
})

export const alertDialogTitle = recipe({
  base: {
    '@layer': {
      [defaultsLayer]: {
        fontFamily: themeVars.font.heading,
        fontSize: '1.125rem',
        fontWeight: '500'
      }
    }
  }
})

export const alertDialogDescription = recipe({
  base: {
    '@layer': {
      [defaultsLayer]: {
        fontSize: '0.875rem',
        textWrap: 'balance',
        '@media': { 'screen and (min-width: 48rem)': { textWrap: 'pretty' } },
        color: themeVars.color.mutedForeground
      }
    }
  }
})
