import { recipe } from '@vanilla-extract/recipes'
import { defaultsLayer } from '../../styles/layers.css.ts'
import { themeVars } from '../../styles/theme.css.ts'

export const scrollAreaRoot = recipe({
  base: { '@layer': { [defaultsLayer]: { position: 'relative' } } }
})

export const scrollAreaViewport = recipe({
  base: {
    '@layer': {
      [defaultsLayer]: {
        width: '100%',
        height: '100%',
        borderRadius: 'inherit',
        outline: 'none',
        transition: 'color 150ms ease, box-shadow 150ms ease',
        selectors: {
          '&:focus-visible': {
            outline: `1px solid ${themeVars.color.ring}`,
            boxShadow: `0 0 0 3px color-mix(in oklab, ${themeVars.color.ring} 50%, transparent)`
          }
        },
        '@media': { '(prefers-reduced-motion: reduce)': { transition: 'none' } }
      }
    }
  }
})

export const scrollAreaScrollbar = recipe({
  base: {
    '@layer': {
      [defaultsLayer]: {
        display: 'flex',
        padding: '1px',
        touchAction: 'none',
        userSelect: 'none',
        transition: 'background-color 150ms ease, color 150ms ease',
        selectors: {
          '&[data-orientation="vertical"]': {
            width: '0.625rem',
            borderLeft: '1px solid transparent'
          },
          '&[data-orientation="horizontal"]': {
            height: '0.625rem',
            flexDirection: 'column',
            borderTop: '1px solid transparent'
          },
          '&[hidden]': { display: 'none' }
        },
        '@media': { '(prefers-reduced-motion: reduce)': { transition: 'none' } }
      }
    }
  }
})

export const scrollAreaThumb = recipe({
  base: {
    '@layer': {
      [defaultsLayer]: {
        position: 'relative',
        flex: 1,
        borderRadius: '9999px',
        backgroundColor: themeVars.color.border
      }
    }
  }
})
