import { createVar } from '@vanilla-extract/css'
import { recipe } from '@vanilla-extract/recipes'
import { defaultsLayer } from '../../styles/layers.css.ts'
import { themeVars } from '../../styles/theme.css.ts'

const thumbSize = createVar()
const alpha = (color: string, value: number) =>
  `color-mix(in oklab, ${color} ${value}%, transparent)`

export const switchRoot = recipe({
  base: {
    '@layer': {
      [defaultsLayer]: {
        position: 'relative',
        boxSizing: 'border-box',
        display: 'inline-flex',
        flexShrink: 0,
        alignItems: 'center',
        padding: 0,
        borderRadius: '9999px',
        border: '1px solid transparent',
        outline: 'none',
        backgroundColor: themeVars.color.input,
        transition: 'box-shadow 150ms ease, border-color 150ms ease, background-color 150ms ease',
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
          '&[aria-invalid="true"]': {
            borderColor: themeVars.color.destructive,
            boxShadow: `0 0 0 3px ${alpha(themeVars.color.destructive, 20)}`
          },
          '.dark &[aria-invalid="true"]': {
            borderColor: alpha(themeVars.color.destructive, 50),
            boxShadow: `0 0 0 3px ${alpha(themeVars.color.destructive, 40)}`
          },
          '&[data-checked]': { backgroundColor: themeVars.color.primary },
          '&[data-unchecked]': { backgroundColor: themeVars.color.input },
          '.dark &[data-unchecked]': { backgroundColor: alpha(themeVars.color.input, 80) },
          '&[data-disabled]': { cursor: 'not-allowed', opacity: 0.5 }
        }
      }
    }
  },
  variants: {
    size: {
      // Every Root resets the inherited thumb geometry, including an omitted size.
      default: {
        '@layer': {
          [defaultsLayer]: { width: '32px', height: '18.4px', vars: { [thumbSize]: '16px' } }
        }
      },
      sm: {
        '@layer': {
          [defaultsLayer]: { width: '24px', height: '14px', vars: { [thumbSize]: '12px' } }
        }
      }
    }
  },
  defaultVariants: { size: 'default' }
})

export const switchThumb = recipe({
  base: {
    '@layer': {
      [defaultsLayer]: {
        pointerEvents: 'none',
        position: 'relative',
        display: 'block',
        flexShrink: 0,
        width: thumbSize,
        height: thumbSize,
        borderRadius: '9999px',
        backgroundColor: themeVars.color.background,
        transition: 'inset-inline-start 150ms ease, background-color 150ms ease',
        '@media': { '(prefers-reduced-motion: reduce)': { transition: 'none' } },
        selectors: {
          '&[hidden]': { display: 'none' },
          // Logical positioning follows direction without build-time :dir-to-:lang lowering.
          '&[data-checked]': { insetInlineStart: `calc(${thumbSize} - 2px)` },
          '&[data-unchecked]': { insetInlineStart: 0 },
          '.dark &[data-checked]': { backgroundColor: themeVars.color.primaryForeground },
          '.dark &[data-unchecked]': { backgroundColor: themeVars.color.foreground }
        }
      }
    }
  }
})
