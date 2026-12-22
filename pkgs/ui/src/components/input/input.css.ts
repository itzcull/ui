import { recipe } from '@vanilla-extract/recipes'
import { defaultsLayer } from '../../styles/layers.css.ts'

import { themeVars } from '../../styles/theme.css.ts'

export const input = recipe({
  base: {
    '@layer': {
      [defaultsLayer]: {
        height: '2.25rem',
        width: '100%',
        minWidth: 0,
        borderRadius: themeVars.radius['4xl'],
        border: `1px solid ${themeVars.color.input}`,
        backgroundColor: `color-mix(in oklab, ${themeVars.color.input} 30%, transparent)`,
        padding: '0.25rem 0.75rem',
        fontSize: '1rem',
        transition: 'background-color 150ms ease, border-color 150ms ease, box-shadow 150ms ease',
        outline: 'none',
        selectors: {
          '&::file-selector-button': {
            display: 'inline-flex',
            height: '1.75rem',
            border: 0,
            background: 'transparent',
            fontSize: '0.875rem',
            fontWeight: 500,
            color: themeVars.color.foreground
          },
          '&::placeholder': {
            color: themeVars.color.mutedForeground
          },
          '&:focus-visible': {
            borderColor: themeVars.color.ring,
            boxShadow: `0 0 0 3px color-mix(in oklab, ${themeVars.color.ring} 50%, transparent)`
          },
          '&:is(:disabled, [data-disabled])': {
            pointerEvents: 'none',
            cursor: 'not-allowed',
            opacity: 0.5
          },
          '&[aria-invalid="true"]': {
            borderColor: themeVars.color.destructive,
            boxShadow: `0 0 0 3px color-mix(in oklab, ${themeVars.color.destructive} 20%, transparent)`
          },
          '.dark &[aria-invalid="true"]': {
            borderColor: `color-mix(in oklab, ${themeVars.color.destructive} 50%, transparent)`,
            boxShadow: `0 0 0 3px color-mix(in oklab, ${themeVars.color.destructive} 40%, transparent)`
          }
        },
        '@media': {
          'screen and (min-width: 768px)': {
            fontSize: '0.875rem'
          }
        }
      }
    }
  }
})
