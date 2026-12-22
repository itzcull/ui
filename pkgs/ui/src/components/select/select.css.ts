import { recipe } from '@vanilla-extract/recipes'
import { defaultsLayer, recipeLayer } from '../../styles/layers.css.ts'
import { themeVars } from '../../styles/theme.css.ts'

const alpha = (color: string, amount: number) =>
  `color-mix(in oklab, ${color} ${amount}%, transparent)`

export const selectTrigger = recipe({
  base: {
    '@layer': {
      [defaultsLayer]: {
        boxSizing: 'border-box',
        display: 'flex',
        width: 'fit-content',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: '0.375rem',
        whiteSpace: 'nowrap',
        borderRadius: themeVars.radius['4xl'],
        border: `1px solid ${themeVars.color.input}`,
        background: alpha(themeVars.color.input, 30),
        color: 'inherit',
        padding: '0.5rem 0.75rem',
        fontFamily: 'inherit',
        fontSize: '0.875rem',
        fontWeight: 400,
        lineHeight: 1.5,
        outline: 'none',
        transition:
          'background-color 150ms ease, border-color 150ms ease, color 150ms ease, box-shadow 150ms ease',
        selectors: {
          '&:focus-visible': {
            borderColor: themeVars.color.ring,
            boxShadow: `0 0 0 3px ${alpha(themeVars.color.ring, 50)}`
          },
          '&[data-disabled]': { cursor: 'not-allowed', opacity: 0.5 },
          '&[aria-invalid="true"]': {
            borderColor: themeVars.color.destructive,
            boxShadow: `0 0 0 3px ${alpha(themeVars.color.destructive, 20)}`
          },
          '.dark &:hover': { background: alpha(themeVars.color.input, 50) },
          '.dark &[aria-invalid="true"]': {
            borderColor: alpha(themeVars.color.destructive, 50),
            boxShadow: `0 0 0 3px ${alpha(themeVars.color.destructive, 40)}`
          },
          '&[data-placeholder]': { color: themeVars.color.mutedForeground },
          '&[hidden]': { display: 'none' }
        },
        '@media': { '(prefers-reduced-motion: reduce)': { transitionDuration: '0s' } }
      }
    }
  },
  variants: {
    size: {
      default: { '@layer': { [recipeLayer]: { height: '2.25rem' } } },
      sm: { '@layer': { [recipeLayer]: { height: '2rem' } } }
    }
  },
  defaultVariants: { size: 'default' }
})

export const selectValue = recipe({
  base: {
    '@layer': {
      [defaultsLayer]: {
        display: 'flex',
        flex: 1,
        textAlign: 'start',
        alignItems: 'center',
        gap: '0.375rem',
        overflow: 'hidden',
        textOverflow: 'ellipsis',
        whiteSpace: 'nowrap',
        selectors: { '&[hidden]': { display: 'none' } }
      }
    }
  }
})
export const selectIcon = recipe({
  base: {
    '@layer': {
      [defaultsLayer]: {
        pointerEvents: 'none',
        flexShrink: 0,
        width: '1rem',
        height: '1rem',
        color: themeVars.color.mutedForeground,
        selectors: { '&[hidden]': { display: 'none' } }
      }
    }
  }
})
export const selectPositioner = recipe({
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
export const selectPopup = recipe({
  base: {
    '@layer': {
      [defaultsLayer]: {
        position: 'relative',
        isolation: 'isolate',
        zIndex: 50,
        minWidth: '9rem',
        width: 'var(--anchor-width)',
        maxWidth: 'var(--available-width)',
        maxHeight: 'var(--available-height)',
        overflowX: 'hidden',
        overflowY: 'auto',
        transformOrigin: 'var(--transform-origin)',
        borderRadius: themeVars.radius['2xl'],
        background: alpha(themeVars.color.popover, 70),
        color: themeVars.color.popoverForeground,
        boxShadow: `0 0 0 1px ${alpha(themeVars.color.foreground, 5)}, 0 25px 50px -12px rgb(0 0 0 / 0.25)`,
        outline: 'none',
        transition: 'opacity 100ms ease, scale 100ms ease, translate 100ms ease',
        selectors: {
          '.dark &': { colorScheme: 'dark' },
          '&::before': {
            content: '""',
            position: 'absolute',
            inset: 0,
            zIndex: -1,
            borderRadius: 'inherit',
            backdropFilter: 'blur(24px) saturate(1.5)',
            pointerEvents: 'none'
          },
          '&[data-starting-style]:not([data-side="none"]), &[data-ending-style]:not([data-side="none"])':
            { opacity: 0, scale: '0.95' },
          '&[data-starting-style][data-side="bottom"]': { translate: '0 -0.5rem' },
          '&[data-starting-style][data-side="top"]': { translate: '0 0.5rem' },
          '&[data-starting-style][data-side="left"], &[data-starting-style][data-side="inline-start"]':
            { translate: '0.5rem 0' },
          '&[data-starting-style][data-side="right"], &[data-starting-style][data-side="inline-end"]':
            { translate: '-0.5rem 0' },
          // Installed Positioner emits side=none only while item/trigger alignment is active.
          '&[data-side="none"]': { transitionDuration: '0s' },
          '&[hidden]': { display: 'none' }
        },
        '@media': { '(prefers-reduced-motion: reduce)': { transitionDuration: '0s' } }
      }
    }
  }
})
export const selectGroup = recipe({
  base: {
    '@layer': {
      [defaultsLayer]: {
        scrollMarginBlock: '0.25rem',
        padding: '0.25rem',
        selectors: { '&[hidden]': { display: 'none' } }
      }
    }
  }
})
export const selectGroupLabel = recipe({
  base: {
    '@layer': {
      [defaultsLayer]: {
        padding: '0.625rem 0.75rem',
        fontSize: '0.75rem',
        color: themeVars.color.mutedForeground,
        selectors: { '&[hidden]': { display: 'none' } }
      }
    }
  }
})
export const selectItem = recipe({
  base: {
    '@layer': {
      [defaultsLayer]: {
        boxSizing: 'border-box',
        position: 'relative',
        display: 'flex',
        width: '100%',
        cursor: 'default',
        alignItems: 'center',
        gap: '0.625rem',
        borderRadius: themeVars.radius.xl,
        paddingBlock: '0.5rem',
        paddingInlineStart: '0.75rem',
        paddingInlineEnd: '2rem',
        fontSize: '0.875rem',
        lineHeight: 1.5,
        userSelect: 'none',
        outline: 'none',
        selectors: {
          '&:focus, &[data-highlighted]': {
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
export const selectItemText = recipe({
  base: {
    '@layer': {
      [defaultsLayer]: {
        display: 'flex',
        flex: 1,
        flexShrink: 0,
        gap: '0.5rem',
        whiteSpace: 'nowrap',
        selectors: { '&[hidden]': { display: 'none' } }
      }
    }
  }
})
export const selectItemIndicator = recipe({
  base: {
    '@layer': {
      [defaultsLayer]: {
        pointerEvents: 'none',
        position: 'absolute',
        insetInlineEnd: '0.5rem',
        display: 'flex',
        width: '1rem',
        height: '1rem',
        alignItems: 'center',
        justifyContent: 'center',
        selectors: { '&[hidden]': { display: 'none' } }
      }
    }
  }
})
export const selectSeparator = recipe({
  base: {
    '@layer': {
      [defaultsLayer]: {
        pointerEvents: 'none',
        background: alpha(themeVars.color.border, 50),
        selectors: {
          '&[data-orientation="horizontal"]': {
            height: '1px',
            marginInline: '-0.25rem',
            marginBlock: '0.25rem'
          },
          '&[data-orientation="vertical"]': {
            width: '1px',
            alignSelf: 'stretch',
            flexShrink: 0,
            marginInline: '0.25rem',
            marginBlock: 0
          },
          '&[hidden]': { display: 'none' }
        }
      }
    }
  }
})
export const selectScrollUpArrow = recipe({
  base: {
    '@layer': {
      [defaultsLayer]: {
        position: 'sticky',
        top: 0,
        zIndex: 10,
        display: 'flex',
        width: '100%',
        cursor: 'default',
        alignItems: 'center',
        justifyContent: 'center',
        paddingBlock: '0.25rem',
        background: themeVars.color.popover,
        selectors: { '&[hidden]': { display: 'none' } }
      }
    }
  }
})
export const selectScrollDownArrow = recipe({
  base: {
    '@layer': {
      [defaultsLayer]: {
        position: 'sticky',
        bottom: 0,
        zIndex: 10,
        display: 'flex',
        width: '100%',
        cursor: 'default',
        alignItems: 'center',
        justifyContent: 'center',
        paddingBlock: '0.25rem',
        background: themeVars.color.popover,
        selectors: { '&[hidden]': { display: 'none' } }
      }
    }
  }
})
