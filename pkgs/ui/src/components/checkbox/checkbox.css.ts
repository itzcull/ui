import { recipe } from '@vanilla-extract/recipes'
import { defaultsLayer } from '../../styles/layers.css.ts'

import { themeVars } from '../../styles/theme.css.ts'

const alpha = (color: string, value: number) =>
  `color-mix(in oklab, ${color} ${value}%, transparent)`

export const checkboxRoot = recipe({
  base: {
    '@layer': {
      [defaultsLayer]: {
        position: 'relative',
        display: 'flex',
        width: '1rem',
        height: '1rem',
        flexShrink: 0,
        alignItems: 'center',
        justifyContent: 'center',
        borderRadius: '6px',
        border: `1px solid ${themeVars.color.input}`,
        outline: 'none',
        transition:
          'box-shadow 150ms ease, border-color 150ms ease, background-color 150ms ease, color 150ms ease',
        '@media': { '(prefers-reduced-motion: reduce)': { transition: 'none' } },
        selectors: {
          '&[hidden]': { display: 'none' },
          '&::after': {
            content: '',
            position: 'absolute',
            insetInline: '-0.75rem',
            insetBlock: '-0.5rem'
          },
          '&:focus-visible': {
            borderColor: themeVars.color.ring,
            boxShadow: `0 0 0 3px ${alpha(themeVars.color.ring, 50)}`
          },
          '&:is(:disabled, [data-disabled])': {
            cursor: 'not-allowed',
            opacity: 0.5
          },
          '&[aria-invalid="true"]': {
            borderColor: themeVars.color.destructive,
            boxShadow: `0 0 0 3px ${alpha(themeVars.color.destructive, 20)}`
          },
          '.dark &[aria-invalid="true"]': {
            borderColor: alpha(themeVars.color.destructive, 50),
            boxShadow: `0 0 0 3px ${alpha(themeVars.color.destructive, 40)}`
          },
          '&[aria-invalid="true"][data-checked]': {
            borderColor: themeVars.color.primary
          },
          '.dark &': {
            background: alpha(themeVars.color.input, 30)
          },
          '&:is([data-checked], [data-indeterminate])': {
            borderColor: themeVars.color.primary,
            background: themeVars.color.primary,
            color: themeVars.color.primaryForeground
          },
          '.dark &:is([data-checked], [data-indeterminate])': {
            background: themeVars.color.primary
          }
        }
      }
    }
  }
})

export const checkboxIndicator = recipe({
  base: {
    '@layer': {
      [defaultsLayer]: {
        // Keep caller pointer handlers above Root's enlarged pseudo hit area.
        position: 'relative',
        zIndex: 1,
        display: 'grid',
        placeContent: 'center',
        transition: 'none',
        // keepMounted preserves DOM; the installed unchecked state controls presentation.
        selectors: { '&[data-unchecked], &[hidden]': { display: 'none' } }
      }
    }
  }
})
