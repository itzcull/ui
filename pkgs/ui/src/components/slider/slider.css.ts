import { recipe } from '@vanilla-extract/recipes'
import { defaultsLayer } from '../../styles/layers.css.ts'
import { themeVars } from '../../styles/theme.css.ts'

const ring50 = `color-mix(in oklab, ${themeVars.color.ring} 50%, transparent)`

export const sliderRoot = recipe({
  base: {
    '@layer': {
      [defaultsLayer]: {
        selectors: {
          '&[data-orientation="horizontal"]': { width: '100%' },
          '&[data-orientation="vertical"]': { height: '100%' },
          '&[hidden]': { display: 'none' }
        }
      }
    }
  }
})

export const sliderControl = recipe({
  base: {
    '@layer': {
      [defaultsLayer]: {
        position: 'relative',
        display: 'flex',
        width: '100%',
        touchAction: 'none',
        alignItems: 'center',
        userSelect: 'none',
        selectors: {
          '&[data-disabled]': { opacity: 0.5 },
          '&[data-orientation="vertical"]': {
            width: 'auto',
            height: '100%',
            minHeight: '10rem',
            flexDirection: 'column'
          },
          '&[hidden]': { display: 'none' }
        }
      }
    }
  }
})

export const sliderTrack = recipe({
  base: {
    '@layer': {
      [defaultsLayer]: {
        position: 'relative',
        flexGrow: 1,
        overflow: 'hidden',
        borderRadius: themeVars.radius['4xl'],
        backgroundColor: themeVars.color.muted,
        userSelect: 'none',
        selectors: {
          '&[data-orientation="horizontal"]': { width: '100%', height: '0.75rem' },
          '&[data-orientation="vertical"]': { width: '0.75rem', height: '100%' },
          '&[hidden]': { display: 'none' }
        }
      }
    }
  }
})

export const sliderIndicator = recipe({
  base: {
    '@layer': {
      [defaultsLayer]: {
        backgroundColor: themeVars.color.primary,
        userSelect: 'none',
        selectors: {
          '&[data-orientation="horizontal"]': { height: '100%' },
          '&[data-orientation="vertical"]': { width: '100%' },
          '&[hidden]': { display: 'none' }
        }
      }
    }
  }
})

export const sliderThumb = recipe({
  base: {
    '@layer': {
      [defaultsLayer]: {
        boxSizing: 'border-box',
        display: 'block',
        width: '1rem',
        height: '1rem',
        flexShrink: 0,
        borderRadius: themeVars.radius['4xl'],
        border: `1px solid ${themeVars.color.primary}`,
        backgroundColor: '#fff',
        boxShadow: '0 1px 2px 0 rgb(0 0 0 / 0.05)',
        userSelect: 'none',
        transition: 'background-color 150ms ease, box-shadow 150ms ease',
        '@media': { '(prefers-reduced-motion: reduce)': { transition: 'none' } },
        selectors: {
          '&:hover': { boxShadow: `0 0 0 4px ${ring50}` },
          // Keyboard focus belongs to the native input nested inside the visible thumb.
          '&:has(input:focus-visible)': { outline: 'none', boxShadow: `0 0 0 4px ${ring50}` },
          '&[data-disabled], &:has(input:disabled)': { pointerEvents: 'none', opacity: 0.5 },
          '&[hidden]': { display: 'none' }
        }
      }
    }
  }
})
