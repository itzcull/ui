import { recipe } from '@vanilla-extract/recipes'
import { defaultsLayer } from '../../styles/layers.css.ts'
import { themeVars } from '../../styles/theme.css.ts'

const motion = '350ms cubic-bezier(0.22, 1, 0.36, 1)'
const reducedMotion = { '(prefers-reduced-motion: reduce)': { transition: 'none' } }
const focus = {
  outline: `1px solid ${themeVars.color.ring}`,
  boxShadow: `0 0 0 3px color-mix(in srgb, ${themeVars.color.ring} 50%, transparent)`
}

export const navigationMenuRoot = recipe({
  base: {
    '@layer': {
      [defaultsLayer]: {
        position: 'relative',
        display: 'flex',
        maxWidth: 'max-content',
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        selectors: { '&[hidden]': { display: 'none' } }
      }
    }
  }
})
export const navigationMenuList = recipe({
  base: {
    '@layer': {
      [defaultsLayer]: {
        display: 'flex',
        flex: 1,
        listStyle: 'none',
        margin: 0,
        padding: 0,
        alignItems: 'center',
        justifyContent: 'center',
        gap: 0,
        selectors: { '&[hidden]': { display: 'none' } }
      }
    }
  }
})
export const navigationMenuItem = recipe({
  base: { '@layer': { [defaultsLayer]: { position: 'relative' } } }
})
export const navigationMenuTrigger = recipe({
  base: {
    '@layer': {
      [defaultsLayer]: {
        boxSizing: 'border-box',
        display: 'inline-flex',
        width: 'max-content',
        height: '2.25rem',
        alignItems: 'center',
        justifyContent: 'center',
        border: 0,
        background: 'transparent',
        color: 'inherit',
        fontFamily: 'inherit',
        lineHeight: 1,
        borderRadius: themeVars.radius['2xl'],
        padding: '0.625rem 1.125rem',
        fontSize: '0.875rem',
        fontWeight: 500,
        transition: 'background-color 150ms, color 150ms, box-shadow 150ms',
        selectors: {
          '&:hover, &:focus': { backgroundColor: themeVars.color.muted },
          '&:focus-visible': focus,
          '&[aria-disabled="true"], &:disabled': { pointerEvents: 'none', opacity: 0.5 },
          '&[data-popup-open]': {
            backgroundColor: `color-mix(in srgb, ${themeVars.color.muted} 50%, transparent)`
          },
          '&[data-popup-open]:hover': { backgroundColor: themeVars.color.muted },
          '&[hidden]': { display: 'none' }
        },
        '@media': reducedMotion
      }
    }
  }
})
export const navigationMenuIcon = recipe({
  base: {
    '@layer': {
      [defaultsLayer]: {
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        position: 'relative',
        top: '1px',
        marginInlineStart: '0.25rem',
        width: '0.75rem',
        height: '0.75rem',
        fontSize: '0.75rem',
        flexShrink: 0,
        transition: 'transform 300ms',
        selectors: {
          '&[data-popup-open]': { transform: 'rotate(180deg)' },
          '&[hidden]': { display: 'none' }
        },
        '@media': reducedMotion
      }
    }
  }
})
export const navigationMenuContent = recipe({
  base: {
    '@layer': {
      [defaultsLayer]: {
        boxSizing: 'border-box',
        isolation: 'isolate',
        width: 'auto',
        padding: '0.625rem 0.75rem 0.625rem 0.625rem',
        transition: `opacity ${motion}, translate ${motion}`,
        selectors: {
          '&[data-ending-style], &[data-starting-style]': { opacity: 0 },
          '&[data-ending-style][data-activation-direction="left"]': { translate: '50%' },
          '&[data-ending-style][data-activation-direction="right"]': { translate: '-50%' },
          '&[data-starting-style][data-activation-direction="left"]': { translate: '-50%' },
          '&[data-starting-style][data-activation-direction="right"]': { translate: '50%' },
          '&[hidden]': { display: 'none' }
        },
        '@media': reducedMotion
      }
    }
  }
})
export const navigationMenuPositioner = recipe({
  base: {
    '@layer': {
      [defaultsLayer]: {
        isolation: 'isolate',
        zIndex: 50,
        width: 'var(--positioner-width, auto)',
        height: 'var(--positioner-height, auto)',
        maxWidth: 'var(--available-width)',
        transition: `top ${motion}, left ${motion}, right ${motion}, bottom ${motion}`,
        selectors: { '&[data-instant]': { transition: 'none' }, '&[hidden]': { display: 'none' } },
        '@media': reducedMotion
      }
    }
  }
})
export const navigationMenuPopup = recipe({
  base: {
    '@layer': {
      [defaultsLayer]: {
        boxSizing: 'border-box',
        position: 'relative',
        width: 'var(--popup-width, auto)',
        height: 'var(--popup-height, auto)',
        maxWidth: 'var(--available-width)',
        maxHeight: 'var(--available-height)',
        transformOrigin: 'var(--transform-origin)',
        borderRadius: themeVars.radius['2xl'],
        backgroundColor: themeVars.color.popover,
        color: themeVars.color.popoverForeground,
        boxShadow: `0 1px 2px rgb(0 0 0 / 0.1), 0 0 0 1px color-mix(in srgb, ${themeVars.color.foreground} 5%, transparent)`,
        transition: `opacity ${motion}, transform ${motion}, width ${motion}, height ${motion}`,
        selectors: {
          '&[data-starting-style]': { opacity: 0, transform: 'scale(0.9)' },
          '&[data-ending-style]': {
            opacity: 0,
            transform: 'scale(0.9)',
            transitionDuration: '150ms'
          },
          '&[hidden]': { display: 'none' }
        },
        '@media': reducedMotion
      }
    }
  }
})
export const navigationMenuViewport = recipe({
  base: {
    '@layer': {
      [defaultsLayer]: {
        position: 'relative',
        width: '100%',
        height: '100%',
        maxHeight: 'var(--available-height)',
        overflow: 'auto',
        overscrollBehavior: 'contain',
        borderRadius: 'inherit',
        selectors: { '&[hidden]': { display: 'none' } }
      }
    }
  }
})
export const navigationMenuLink = recipe({
  base: {
    '@layer': {
      [defaultsLayer]: {
        display: 'flex',
        alignItems: 'center',
        gap: '0.375rem',
        borderRadius: themeVars.radius['2xl'],
        padding: '0.75rem',
        fontSize: '0.875rem',
        color: 'inherit',
        textDecoration: 'none',
        transition: 'background-color 150ms, color 150ms, box-shadow 150ms',
        selectors: {
          '&:hover, &:focus': { backgroundColor: themeVars.color.muted },
          '&:focus-visible': focus,
          '&[data-active]': {
            backgroundColor: `color-mix(in srgb, ${themeVars.color.muted} 50%, transparent)`
          },
          '&[data-active]:hover, &[data-active]:focus': {
            backgroundColor: themeVars.color.muted
          },
          '&[hidden]': { display: 'none' }
        },
        '@media': reducedMotion
      }
    }
  }
})
