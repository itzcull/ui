import { globalStyle } from '@vanilla-extract/css'
import { recipe } from '@vanilla-extract/recipes'
import { baseUiVars } from '../../styles/base-ui.css.ts'
import { defaultsLayer } from '../../styles/layers.css.ts'
import { themeVars } from '../../styles/theme.css.ts'
import { input } from '../input/input.css.ts'

const alpha = (color: string, amount: number) =>
  `color-mix(in oklab, ${color} ${amount}%, transparent)`

export const autocompleteInputGroup = recipe({
  base: {
    '@layer': {
      [defaultsLayer]: {
        position: 'relative',
        display: 'flex',
        alignItems: 'center',
        height: '2.25rem',
        width: '100%',
        minWidth: 0,
        paddingInlineEnd: '0.375rem',
        gap: '0.25rem',
        borderRadius: themeVars.radius['4xl'],
        border: `1px solid ${themeVars.color.input}`,
        backgroundColor: alpha(themeVars.color.input, 30),
        transition: 'border-color 150ms ease, box-shadow 150ms ease',
        selectors: {
          '&:has(input:focus-visible)': {
            borderColor: themeVars.color.ring,
            boxShadow: `0 0 0 3px ${alpha(themeVars.color.ring, 50)}`
          },
          '&:has([aria-invalid="true"])': {
            borderColor: themeVars.color.destructive,
            boxShadow: `0 0 0 3px ${alpha(themeVars.color.destructive, 20)}`
          },
          '.dark &:has([aria-invalid="true"])': {
            borderColor: alpha(themeVars.color.destructive, 50),
            boxShadow: `0 0 0 3px ${alpha(themeVars.color.destructive, 40)}`
          },
          '&[data-disabled]': { opacity: 0.5, cursor: 'not-allowed' },
          '&[hidden]': { display: 'none' }
        },
        '@media': { '(prefers-reduced-motion: reduce)': { transitionDuration: '0s' } }
      }
    }
  }
})

export const autocompleteInput = recipe({
  base: [
    input(),
    {
      '@layer': {
        [defaultsLayer]: {
          selectors: {
            [`${autocompleteInputGroup.classNames.base} > &`]: {
              flex: 1,
              height: '100%',
              border: 0,
              background: 'transparent',
              boxShadow: 'none'
            },
            [`.dark ${autocompleteInputGroup.classNames.base} > &[aria-invalid="true"]`]: {
              boxShadow: 'none'
            },
            [`${autocompleteInputGroup.classNames.base}[data-disabled] > &`]: { opacity: 1 },
            '&[hidden]': { display: 'none' }
          },
          '@media': { '(prefers-reduced-motion: reduce)': { transitionDuration: '0s' } }
        }
      }
    }
  ]
})

export const autocompleteIcon = recipe({
  base: {
    '@layer': {
      [defaultsLayer]: {
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        flexShrink: 0,
        width: '1rem',
        height: '1rem',
        pointerEvents: 'none',
        color: themeVars.color.mutedForeground,
        selectors: { '&[hidden]': { display: 'none' } }
      }
    }
  }
})

export const autocompletePositioner = recipe({
  base: {
    '@layer': {
      [defaultsLayer]: {
        isolation: 'isolate',
        zIndex: 50,
        selectors: { '&[hidden]': { display: 'none' } }
      }
    }
  }
})

export const autocompletePopup = recipe({
  base: {
    '@layer': {
      [defaultsLayer]: {
        position: 'relative',
        overflow: 'hidden',
        maxHeight: baseUiVars.positioner.availableHeight,
        width: baseUiVars.positioner.anchorWidth,
        maxWidth: baseUiVars.positioner.availableWidth,
        borderRadius: themeVars.radius['2xl'],
        color: themeVars.color.popoverForeground,
        background: alpha(themeVars.color.popover, 70),
        boxShadow: `0 25px 50px -12px rgb(0 0 0 / 0.25), inset 0 0 0 1px ${alpha(themeVars.color.foreground, 5)}`,
        transformOrigin: baseUiVars.positioner.transformOrigin,
        outline: 'none',
        transition: 'opacity 100ms ease, scale 100ms ease',
        selectors: {
          '.dark &': { colorScheme: 'dark' },
          '&[data-starting-style], &[data-ending-style]': { opacity: 0, scale: '0.95' },
          '&[data-instant]': { transitionDuration: '0s' },
          '&[hidden]': { display: 'none' },
          '&::before': {
            content: '""',
            position: 'absolute',
            inset: 0,
            zIndex: -1,
            pointerEvents: 'none',
            borderRadius: 'inherit',
            backdropFilter: 'blur(40px) saturate(1.5)'
          }
        },
        '@media': { '(prefers-reduced-motion: reduce)': { transitionDuration: '0s' } }
      }
    }
  }
})

export const autocompleteList = recipe({
  base: {
    '@layer': {
      [defaultsLayer]: {
        overflowY: 'auto',
        overscrollBehavior: 'contain',
        maxHeight: `min(18rem, ${baseUiVars.positioner.availableHeight})`,
        padding: '0.25rem',
        scrollPaddingBlock: '0.25rem',
        scrollbarWidth: 'none',
        selectors: { '&[data-empty]': { padding: 0 }, '&[hidden]': { display: 'none' } }
      }
    }
  }
})

export const autocompleteItem = recipe({
  base: {
    '@layer': {
      [defaultsLayer]: {
        position: 'relative',
        display: 'flex',
        width: '100%',
        cursor: 'default',
        userSelect: 'none',
        alignItems: 'center',
        gap: '0.625rem',
        borderRadius: themeVars.radius.xl,
        padding: '0.5rem 0.75rem',
        fontSize: '0.875rem',
        fontWeight: 400,
        lineHeight: 1.5,
        outline: 'none',
        selectors: {
          '&[data-highlighted]': {
            background: alpha(themeVars.color.foreground, 10),
            color: themeVars.color.accentForeground
          },
          '&[data-disabled]': { pointerEvents: 'none', opacity: 0.5 },
          '&[hidden]': { display: 'none' }
        }
      }
    }
  }
})

export const autocompleteGroupLabel = recipe({
  base: {
    '@layer': {
      [defaultsLayer]: {
        padding: '0.625rem 0.875rem',
        fontSize: '0.75rem',
        color: themeVars.color.mutedForeground
      }
    }
  }
})

export const autocompleteEmpty = recipe({
  base: {
    '@layer': {
      [defaultsLayer]: {
        fontSize: '0.875rem',
        textAlign: 'center',
        color: themeVars.color.mutedForeground,
        // Upstream keeps the live region mounted and removes only its children.
        selectors: { '&:not(:empty)': { padding: '0.5rem' } }
      }
    }
  }
})

export const autocompleteSeparator = recipe({
  base: {
    '@layer': {
      [defaultsLayer]: {
        height: '1px',
        margin: '0.25rem',
        background: alpha(themeVars.color.border, 50),
        selectors: {
          '&[data-orientation="vertical"]': { height: 'auto', width: '1px', alignSelf: 'stretch' }
        }
      }
    }
  }
})

globalStyle(`${autocompleteIcon.classNames.base} > svg`, {
  '@layer': { [defaultsLayer]: { width: '100%', height: '100%' } }
})
