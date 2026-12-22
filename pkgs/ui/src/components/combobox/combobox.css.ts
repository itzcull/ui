import { globalStyle } from '@vanilla-extract/css'
import { recipe } from '@vanilla-extract/recipes'
import { baseUiVars } from '../../styles/base-ui.css.ts'
import { defaultsLayer } from '../../styles/layers.css.ts'
import { themeVars } from '../../styles/theme.css.ts'
import { input } from '../input/input.css.ts'

const alpha = (color: string, amount: number) =>
  `color-mix(in oklab, ${color} ${amount}%, transparent)`

export const comboboxInputGroup = recipe({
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

export const comboboxChipRemove = recipe({
  base: {
    '@layer': {
      [defaultsLayer]: {
        marginLeft: '-0.25rem',
        opacity: 0.5,
        selectors: { '&:hover': { opacity: 1 }, '&[hidden]': { display: 'none' } }
      }
    }
  }
})
export const comboboxChip = recipe({
  base: {
    '@layer': {
      [defaultsLayer]: {
        display: 'flex',
        width: 'fit-content',
        height: '1.375rem',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '0.25rem',
        whiteSpace: 'nowrap',
        borderRadius: themeVars.radius['4xl'],
        background: alpha(themeVars.color.mutedForeground, 10),
        padding: '0 0.5rem',
        fontSize: '0.75rem',
        fontWeight: 500,
        lineHeight: 1.5,
        color: themeVars.color.foreground,
        selectors: {
          '&[data-disabled]': { pointerEvents: 'none', cursor: 'not-allowed', opacity: 0.5 },
          [`&:has(> ${comboboxChipRemove.classNames.base})`]: { paddingRight: 0 },
          '&[hidden]': { display: 'none' }
        }
      }
    }
  }
})
export const comboboxChips = recipe({
  base: {
    '@layer': {
      [defaultsLayer]: {
        display: 'flex',
        minHeight: '2.25rem',
        flexWrap: 'wrap',
        alignItems: 'center',
        gap: '0.375rem',
        borderRadius: themeVars.radius['4xl'],
        border: `1px solid ${themeVars.color.input}`,
        background: alpha(themeVars.color.input, 30),
        backgroundClip: 'padding-box',
        padding: '0.375rem 0.625rem',
        fontSize: '0.875rem',
        transition: 'border-color 150ms ease, box-shadow 150ms ease, background-color 150ms ease',
        selectors: {
          '&:focus-within': {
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
          [`&:has(> ${comboboxChip.classNames.base})`]: { paddingInline: '0.375rem' },
          '&:has(> input:disabled)': { cursor: 'not-allowed', opacity: 0.5 },
          '&[hidden]': { display: 'none' }
        },
        '@media': { '(prefers-reduced-motion: reduce)': { transitionDuration: '0s' } }
      }
    }
  }
})

export const comboboxInput = recipe({
  base: [
    input(),
    {
      '@layer': {
        [defaultsLayer]: {
          selectors: {
            [`${comboboxInputGroup.classNames.base} > &`]: {
              flex: 1,
              height: '100%',
              border: 0,
              background: 'transparent',
              boxShadow: 'none'
            },
            [`.dark ${comboboxInputGroup.classNames.base} > &[aria-invalid="true"]`]: {
              boxShadow: 'none'
            },
            [`${comboboxInputGroup.classNames.base}[data-disabled] > &`]: { opacity: 1 },
            [`${comboboxChips.classNames.base} > &`]: {
              flex: 1,
              width: 'auto',
              minWidth: '4rem',
              height: '1.375rem',
              padding: 0,
              border: 0,
              borderRadius: 0,
              background: 'transparent',
              boxShadow: 'none',
              opacity: 1
            },
            [`.dark ${comboboxChips.classNames.base} > &[aria-invalid="true"]`]: {
              boxShadow: 'none'
            },
            '&[hidden]': { display: 'none' }
          },
          '@media': { '(prefers-reduced-motion: reduce)': { transitionDuration: '0s' } }
        }
      }
    }
  ]
})

export const comboboxIcon = recipe({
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

export const comboboxPositioner = recipe({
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

export const comboboxPopup = recipe({
  base: {
    '@layer': {
      [defaultsLayer]: {
        position: 'relative',
        display: 'flex',
        flexDirection: 'column',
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

export const comboboxList = recipe({
  base: {
    '@layer': {
      [defaultsLayer]: {
        overflowY: 'auto',
        overscrollBehavior: 'contain',
        minHeight: 0,
        maxHeight: `min(18rem, ${baseUiVars.positioner.availableHeight})`,
        padding: '0.25rem',
        scrollPaddingBlock: '0.25rem',
        scrollbarWidth: 'none',
        selectors: { '&[data-empty]': { padding: 0 }, '&[hidden]': { display: 'none' } }
      }
    }
  }
})

export const comboboxItem = recipe({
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
        padding: '0.5rem 2rem 0.5rem 0.75rem',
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

export const comboboxGroupLabel = recipe({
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

export const comboboxEmpty = recipe({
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

export const comboboxSeparator = recipe({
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

// Search controls keep their normal size; the list absorbs the constrained popup height.
globalStyle(
  `${comboboxPopup.classNames.base} > ${comboboxInput.classNames.base}, ${comboboxPopup.classNames.base} > ${comboboxInputGroup.classNames.base}`,
  { '@layer': { [defaultsLayer]: { flexShrink: 0 } } }
)

globalStyle(`${comboboxIcon.classNames.base} > svg`, {
  '@layer': { [defaultsLayer]: { width: '100%', height: '100%' } }
})

export const comboboxItemIndicator = recipe({
  base: {
    '@layer': {
      [defaultsLayer]: {
        position: 'absolute',
        right: '0.5rem',
        display: 'flex',
        width: '1rem',
        height: '1rem',
        alignItems: 'center',
        justifyContent: 'center',
        pointerEvents: 'none',
        selectors: { '&[hidden]': { display: 'none' } }
      }
    }
  }
})
