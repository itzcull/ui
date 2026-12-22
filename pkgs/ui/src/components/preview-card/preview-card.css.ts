import { recipe } from '@vanilla-extract/recipes'
import { defaultsLayer } from '../../styles/layers.css.ts'
import { themeVars } from '../../styles/theme.css.ts'

export const previewCardPositioner = recipe({
  base: { '@layer': { [defaultsLayer]: { isolation: 'isolate', zIndex: 50 } } }
})

export const previewCardPopup = recipe({
  base: {
    '@layer': {
      [defaultsLayer]: {
        zIndex: 50,
        width: '18rem',
        borderRadius: themeVars.radius['2xl'],
        padding: '1rem',
        fontSize: '0.875rem',
        backgroundColor: themeVars.color.popover,
        color: themeVars.color.popoverForeground,
        boxShadow: `0 0 0 1px color-mix(in oklab, ${themeVars.color.foreground} 5%, transparent), 0 25px 50px -12px rgb(0 0 0 / 0.25)`,
        outline: 'none',
        transformOrigin: 'var(--transform-origin)',
        opacity: 1,
        scale: '1',
        translate: '0 0',
        transition: 'opacity 100ms ease, scale 100ms ease, translate 100ms ease',
        selectors: {
          '&[data-starting-style], &[data-ending-style]': { opacity: 0, scale: '0.95' },
          '&[data-starting-style][data-side="bottom"], &[data-ending-style][data-side="bottom"]': {
            translate: '0 -0.5rem'
          },
          '&[data-starting-style][data-side="top"], &[data-ending-style][data-side="top"]': {
            translate: '0 0.5rem'
          },
          '&[data-starting-style][data-side="left"], &[data-ending-style][data-side="left"]': {
            translate: '0.5rem 0'
          },
          '&[data-starting-style][data-side="right"], &[data-ending-style][data-side="right"]': {
            translate: '-0.5rem 0'
          },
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
