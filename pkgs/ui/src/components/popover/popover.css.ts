import { recipe } from '@vanilla-extract/recipes'
import { defaultsLayer } from '../../styles/layers.css.ts'
import { themeVars } from '../../styles/theme.css.ts'

export const popoverPositioner = recipe({
  base: { '@layer': { [defaultsLayer]: { isolation: 'isolate', zIndex: 50 } } }
})

export const popoverPopup = recipe({
  base: {
    '@layer': {
      [defaultsLayer]: {
        zIndex: 50,
        display: 'flex',
        width: '18rem',
        flexDirection: 'column',
        gap: '1rem',
        padding: '1rem',
        borderRadius: themeVars.radius['2xl'],
        backgroundColor: themeVars.color.popover,
        color: themeVars.color.popoverForeground,
        fontSize: '0.875rem',
        boxShadow: `0 0 0 1px color-mix(in oklab, ${themeVars.color.foreground} 5%, transparent), 0 25px 50px -12px rgb(0 0 0 / 0.25)`,
        outline: 'none',
        transformOrigin: 'var(--transform-origin)',
        opacity: 1,
        scale: '1',
        translate: '0 0',
        transition: 'opacity 100ms ease, scale 100ms ease, translate 100ms ease',
        selectors: {
          '&[data-starting-style], &[data-ending-style]': { opacity: 0, scale: '0.95' },
          // Movement belongs only to entry/exit; resting geometry is the native anchor placement.
          '&[data-starting-style][data-side="bottom"], &[data-ending-style][data-side="bottom"]': {
            translate: '0 -0.5rem'
          },
          '&[data-starting-style][data-side="top"], &[data-ending-style][data-side="top"]': {
            translate: '0 0.5rem'
          },
          '&[data-starting-style][data-side="left"], &[data-ending-style][data-side="left"], &[data-starting-style][data-side="inline-start"], &[data-ending-style][data-side="inline-start"]':
            { translate: '0.5rem 0' },
          '&[data-starting-style][data-side="right"], &[data-ending-style][data-side="right"], &[data-starting-style][data-side="inline-end"], &[data-ending-style][data-side="inline-end"]':
            { translate: '-0.5rem 0' },
          '&[data-instant]': { transitionDuration: '0s' },
          '&[hidden]': { display: 'none' }
        },
        '@media': { '(prefers-reduced-motion: reduce)': { transitionDuration: '0s' } }
      }
    }
  }
})

export const popoverTitle = recipe({
  base: { '@layer': { [defaultsLayer]: { fontSize: '1rem', fontWeight: 500 } } }
})

export const popoverDescription = recipe({
  base: { '@layer': { [defaultsLayer]: { color: themeVars.color.mutedForeground } } }
})
