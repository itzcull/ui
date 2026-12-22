import { recipe } from '@vanilla-extract/recipes'
import { baseUiVars } from '../../styles/base-ui.css.ts'
import { defaultsLayer } from '../../styles/layers.css.ts'
import { themeVars } from '../../styles/theme.css.ts'

export const tooltipPositioner = recipe({
  base: { '@layer': { [defaultsLayer]: { isolation: 'isolate', zIndex: 50 } } }
})

export const tooltipPopup = recipe({
  base: {
    '@layer': {
      [defaultsLayer]: {
        zIndex: 50,
        display: 'inline-flex',
        width: 'fit-content',
        maxWidth: '20rem',
        transformOrigin: baseUiVars.positioner.transformOrigin,
        alignItems: 'center',
        gap: '0.375rem',
        borderRadius: themeVars.radius['2xl'],
        backgroundColor: themeVars.color.foreground,
        paddingInline: '0.75rem',
        paddingBlock: '0.375rem',
        fontSize: '0.75rem',
        color: themeVars.color.background,
        opacity: 1,
        scale: '1',
        transition: 'opacity 150ms ease, scale 150ms ease',
        selectors: {
          '&[data-starting-style], &[data-ending-style]': { opacity: 0, scale: '0.95' },
          '&[data-instant]': { transitionDuration: '0s' },
          '&[hidden]': { display: 'none' }
        },
        '@media': {
          '(prefers-reduced-motion: reduce)': { transitionDuration: '0s' }
        }
      }
    }
  }
})

// Base UI supplies the cross-axis inline offset. Only place the arrow on the
// popup edge here; logical insets follow the caller's inherited direction.
export const tooltipArrow = recipe({
  base: {
    '@layer': {
      [defaultsLayer]: {
        zIndex: 50,
        width: '0.625rem',
        height: '0.625rem',
        borderRadius: '2px',
        backgroundColor: themeVars.color.foreground,
        fill: themeVars.color.foreground,
        transform: 'rotate(45deg)',
        selectors: {
          '&[data-side="top"]': { bottom: '-0.3125rem' },
          '&[data-side="bottom"]': { top: '-0.3125rem' },
          '&[data-side="left"]': { right: '-0.3125rem' },
          '&[data-side="right"]': { left: '-0.3125rem' },
          '&[data-side="inline-start"]': { insetInlineEnd: '-0.3125rem' },
          '&[data-side="inline-end"]': { insetInlineStart: '-0.3125rem' }
        }
      }
    }
  }
})
