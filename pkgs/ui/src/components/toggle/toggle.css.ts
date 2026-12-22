import { globalStyle, style } from '@vanilla-extract/css'
import { recipe } from '@vanilla-extract/recipes'
import { defaultsLayer, recipeLayer } from '../../styles/layers.css.ts'
import { themeVars } from '../../styles/theme.css.ts'

const alpha = (color: string, value: number) =>
  `color-mix(in oklab, ${color} ${value}%, transparent)`
const base = style({
  '@layer': {
    [defaultsLayer]: {
      boxSizing: 'border-box',
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: '0.25rem',
      appearance: 'none',
      border: '0 solid transparent',
      borderRadius: themeVars.radius['4xl'],
      backgroundColor: 'transparent',
      color: themeVars.color.foreground,
      fontFamily: 'inherit',
      fontSize: '0.875rem',
      fontWeight: 500,
      whiteSpace: 'nowrap',
      outline: 'none',
      transition:
        'background-color 150ms ease, color 150ms ease, box-shadow 150ms ease, border-color 150ms ease',
      '@media': { '(prefers-reduced-motion: reduce)': { transition: 'none' } },
      selectors: { '&[hidden]': { display: 'none' } }
    },
    [recipeLayer]: {
      selectors: {
        '&:hover': {
          backgroundColor: themeVars.color.muted,
          color: themeVars.color.foreground
        },
        '&[aria-pressed="true"]': { backgroundColor: themeVars.color.muted },
        '&:focus-visible': {
          borderColor: themeVars.color.ring,
          boxShadow: `0 0 0 3px ${alpha(themeVars.color.ring, 50)}`
        },
        '&:is(:disabled, [aria-disabled="true"])': { pointerEvents: 'none', opacity: 0.5 },
        '&[aria-invalid="true"]': {
          borderColor: themeVars.color.destructive,
          boxShadow: `0 0 0 3px ${alpha(themeVars.color.destructive, 20)}`
        },
        '.dark &[aria-invalid="true"]': {
          boxShadow: `0 0 0 3px ${alpha(themeVars.color.destructive, 40)}`
        }
      }
    }
  }
})

export const toggle = recipe({
  base,
  variants: {
    variant: {
      default: { '@layer': { [recipeLayer]: { backgroundColor: 'transparent' } } },
      outline: {
        '@layer': {
          [recipeLayer]: {
            borderWidth: '1px',
            borderColor: themeVars.color.input,
            backgroundColor: 'transparent'
          }
        }
      }
    },
    size: {
      default: {
        '@layer': {
          [recipeLayer]: {
            height: '2.25rem',
            minWidth: '2.25rem',
            paddingInline: '0.75rem',
            selectors: {
              '&:has([data-icon="inline-start"])': { paddingInlineStart: '0.625rem' },
              '&:has([data-icon="inline-end"])': { paddingInlineEnd: '0.625rem' }
            }
          }
        }
      },
      sm: {
        '@layer': {
          [recipeLayer]: {
            height: '2rem',
            minWidth: '2rem',
            paddingInline: '0.75rem',
            selectors: {
              '&:has([data-icon="inline-start"])': { paddingInlineStart: '0.5rem' },
              '&:has([data-icon="inline-end"])': { paddingInlineEnd: '0.5rem' }
            }
          }
        }
      },
      lg: {
        '@layer': {
          [recipeLayer]: {
            height: '2.5rem',
            minWidth: '2.5rem',
            paddingInline: '1rem',
            selectors: {
              '&:has([data-icon="inline-start"])': { paddingInlineStart: '0.75rem' },
              '&:has([data-icon="inline-end"])': { paddingInlineEnd: '0.75rem' }
            }
          }
        }
      }
    }
  },
  defaultVariants: { variant: 'default', size: 'default' }
})

// Target one stable base class, not the recipe's space-separated selection of classes.
globalStyle(`${base} :where(svg)`, {
  '@layer': {
    [defaultsLayer]: { pointerEvents: 'none', flexShrink: 0, width: '1rem', height: '1rem' }
  }
})
