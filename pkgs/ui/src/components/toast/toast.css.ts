import { recipe } from '@vanilla-extract/recipes'
import { defaultsLayer, recipeLayer } from '../../styles/layers.css.ts'
import { themeVars } from '../../styles/theme.css.ts'
import { buttonVariants } from '../button/button.css.ts'

export const toastViewport = recipe({
  base: {
    '@layer': {
      [defaultsLayer]: {
        pointerEvents: 'none',
        position: 'fixed',
        left: '1rem',
        right: '1rem',
        bottom: '1rem',
        zIndex: 50,
        marginInline: 'auto',
        width: 'auto',
        maxWidth: '24rem',
        outline: 'none',
        selectors: { '&[hidden]': { display: 'none' } },
        '@media': {
          '(min-width: 640px)': { left: 'auto', right: '1rem', marginInline: 0, width: '100%' }
        }
      }
    }
  }
})

// Keep anchored cards in flow so Base UI can measure and position the content.
// Presentation variables reach Root/Content without adding DOM or changing props.
export const toastPositioner = recipe({
  base: {
    '@layer': {
      [defaultsLayer]: {
        width: 'max-content',
        maxWidth: 'min(24rem, var(--available-width))',
        vars: {
          '--cullen-toast-position': 'relative',
          '--cullen-toast-layout-height': 'auto',
          '--cullen-toast-transform': 'none',
          '--cullen-toast-content-opacity': '1'
        }
      }
    }
  }
})

// Only private presentation variables are prefixed; all --toast-* geometry belongs to Base UI.
export const toastRoot = recipe({
  base: {
    '@layer': {
      [defaultsLayer]: {
        vars: {
          '--cullen-toast-gap': '0.75rem',
          '--cullen-toast-height': 'var(--toast-frontmost-height, var(--toast-height))',
          '--cullen-toast-offset-y':
            'calc(var(--toast-offset-y) * -1 + var(--toast-index) * var(--cullen-toast-gap) * -1 + var(--toast-swipe-movement-y))',
          '--cullen-toast-peek': '0.75rem',
          '--cullen-toast-scale': 'max(0, calc(1 - var(--toast-index) * 0.1))',
          '--cullen-toast-shrink': 'calc(1 - var(--cullen-toast-scale))'
        },
        boxSizing: 'border-box',
        position: 'var(--cullen-toast-position, absolute)',
        right: 0,
        bottom: 0,
        width: '100%',
        zIndex: 'calc(1000 - var(--toast-index))',
        transformOrigin: 'bottom',
        borderRadius: themeVars.radius['2xl'],
        border: `1px solid ${themeVars.color.border}`,
        backgroundColor: themeVars.color.popover,
        color: themeVars.color.popoverForeground,
        boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1)',
        pointerEvents: 'auto',
        userSelect: 'none',
        outline: 'none',
        willChange: 'transform',
        fontFamily: 'inherit',
        height: 'var(--cullen-toast-layout-height, var(--cullen-toast-height))',
        transform:
          'var(--cullen-toast-transform, translateX(var(--toast-swipe-movement-x)) translateY(calc(var(--toast-swipe-movement-y) - var(--toast-index) * var(--cullen-toast-peek) - var(--cullen-toast-shrink) * var(--cullen-toast-height))) scale(var(--cullen-toast-scale)))',
        transition: 'transform 500ms cubic-bezier(0.22, 1, 0.36, 1), opacity 500ms, height 150ms',
        selectors: {
          '&::after': {
            content: '""',
            position: 'absolute',
            top: '100%',
            left: 0,
            height: 'calc(var(--cullen-toast-gap) + 1px)',
            width: '100%'
          },
          '&:focus-visible': {
            borderColor: themeVars.color.ring,
            boxShadow: `0 0 0 3px color-mix(in oklab, ${themeVars.color.ring} 50%, transparent)`
          },
          '&[data-expanded]': {
            height: 'var(--cullen-toast-layout-height, var(--toast-height))',
            transform:
              'var(--cullen-toast-transform, translateX(var(--toast-swipe-movement-x)) translateY(var(--cullen-toast-offset-y)))'
          },
          '&[data-limited]': { opacity: 0 },
          '&[data-starting-style]': {
            transform: 'var(--cullen-toast-transform, translateY(150%))'
          },
          '&[data-ending-style]:not([data-limited]):not([data-swipe-direction])': {
            transform: 'var(--cullen-toast-transform, translateY(150%))'
          },
          '&[data-ending-style][data-swipe-direction="down"]': {
            transform:
              'var(--cullen-toast-transform, translateY(calc(var(--toast-swipe-movement-y) + 150%)))'
          },
          '&[data-ending-style][data-swipe-direction="up"]': {
            transform:
              'var(--cullen-toast-transform, translateY(calc(var(--toast-swipe-movement-y) - 150%)))'
          },
          '&[data-ending-style][data-swipe-direction="left"]': {
            transform:
              'var(--cullen-toast-transform, translateX(calc(var(--toast-swipe-movement-x) - 150%)) translateY(var(--cullen-toast-offset-y)))'
          },
          '&[data-ending-style][data-swipe-direction="right"]': {
            transform:
              'var(--cullen-toast-transform, translateX(calc(var(--toast-swipe-movement-x) + 150%)) translateY(var(--cullen-toast-offset-y)))'
          },
          '&[hidden]': { display: 'none' }
        },
        '@media': { '(prefers-reduced-motion: reduce)': { transition: 'none' } }
      }
    }
  }
})

export const toastContent = recipe({
  base: {
    '@layer': {
      [defaultsLayer]: {
        boxSizing: 'border-box',
        display: 'flex',
        // Base UI observes this part to measure Root's natural height. A percentage
        // height follows Root's animated stack height back into that measurement.
        height: 'auto',
        alignItems: 'center',
        gap: '0.75rem',
        overflow: 'hidden',
        padding: '1rem',
        transition: 'opacity 250ms cubic-bezier(0.22, 1, 0.36, 1)',
        selectors: {
          '&[data-behind]': { opacity: 'var(--cullen-toast-content-opacity, 0)' },
          '&[data-expanded]': { opacity: 1 },
          '&[hidden]': { display: 'none' }
        },
        '@media': { '(prefers-reduced-motion: reduce)': { transition: 'none' } }
      }
    }
  }
})
export const toastTitle = recipe({
  base: {
    '@layer': {
      [defaultsLayer]: {
        margin: 0,
        fontFamily: 'inherit',
        fontSize: '0.875rem',
        lineHeight: '1.25rem',
        fontWeight: 500,
        selectors: { '&[hidden]': { display: 'none' } }
      }
    }
  }
})
export const toastDescription = recipe({
  base: {
    '@layer': {
      [defaultsLayer]: {
        margin: 0,
        fontFamily: 'inherit',
        fontSize: '0.875rem',
        lineHeight: '1.25rem',
        color: themeVars.color.mutedForeground,
        selectors: { '&[hidden]': { display: 'none' } }
      }
    }
  }
})
export const toastAction = recipe({
  base: [
    buttonVariants({ variant: 'outline', size: 'sm' }),
    {
      '@layer': {
        [defaultsLayer]: { flexShrink: 0, selectors: { '&[hidden]': { display: 'none' } } },
        [recipeLayer]: { '@media': { '(prefers-reduced-motion: reduce)': { transition: 'none' } } }
      }
    }
  ]
})
export const toastClose = recipe({
  base: [
    buttonVariants({ variant: 'ghost', size: 'icon-sm' }),
    {
      '@layer': {
        [defaultsLayer]: {
          position: 'relative',
          flexShrink: 0,
          selectors: {
            '&::after': { content: '""', position: 'absolute', inset: '-0.5rem' },
            '&[hidden]': { display: 'none' }
          }
        },
        [recipeLayer]: {
          color: themeVars.color.mutedForeground,
          selectors: { '&:hover': { color: themeVars.color.foreground } },
          '@media': { '(prefers-reduced-motion: reduce)': { transition: 'none' } }
        }
      }
    }
  ]
})
