import { recipe } from '@vanilla-extract/recipes'
import { defaultsLayer } from '../../styles/layers.css.ts'
import { themeVars } from '../../styles/theme.css.ts'

const alpha = (color: string, value: number) =>
  `color-mix(in oklab, ${color} ${value}%, transparent)`

export const radioRoot = recipe({
  base: {
    '@layer': {
      [defaultsLayer]: {
        position: 'relative',
        display: 'flex',
        width: '1rem',
        height: '1rem',
        aspectRatio: '1 / 1',
        flexShrink: 0,
        borderRadius: '9999px',
        border: `1px solid ${themeVars.color.input}`,
        outline: 'none',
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
          '&[data-disabled]': { cursor: 'not-allowed', opacity: 0.5 },
          '&[aria-invalid="true"]': {
            borderColor: themeVars.color.destructive,
            boxShadow: `0 0 0 3px ${alpha(themeVars.color.destructive, 20)}`
          },
          '.dark &:not([data-checked])': {
            backgroundColor: alpha(themeVars.color.input, 30)
          },
          '.dark &[aria-invalid="true"]': {
            borderColor: alpha(themeVars.color.destructive, 50),
            boxShadow: `0 0 0 3px ${alpha(themeVars.color.destructive, 40)}`
          },
          '&[aria-invalid="true"][data-checked]': { borderColor: themeVars.color.primary },
          '&[data-checked]': {
            borderColor: themeVars.color.primary,
            backgroundColor: themeVars.color.primary,
            color: themeVars.color.primaryForeground
          }
        }
      }
    }
  }
})

export const radioIndicator = recipe({
  base: {
    '@layer': {
      [defaultsLayer]: {
        // Keep caller pointer handlers above Root's enlarged pseudo hit area.
        position: 'relative',
        zIndex: 1,
        display: 'flex',
        width: '1rem',
        height: '1rem',
        alignItems: 'center',
        justifyContent: 'center',
        selectors: { '&[hidden], &[data-unchecked]': { display: 'none' } }
      }
    }
  }
})
