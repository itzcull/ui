import { globalStyle } from '@vanilla-extract/css'
import { recipe, type RecipeVariants } from '@vanilla-extract/recipes'
import { baseUiVars } from '../../styles/base-ui.css.ts'
import { defaultsLayer, recipeLayer } from '../../styles/layers.css.ts'
import { themeVars } from '../../styles/theme.css.ts'

const alpha = (color: string, value: number) =>
  `color-mix(in oklab, ${color} ${value}%, transparent)`
const focusOverlay = alpha(themeVars.color.foreground, 10)

export const contextMenuTrigger = recipe({
  base: { '@layer': { [defaultsLayer]: { userSelect: 'none' } } }
})

export const contextMenuPositioner = recipe({
  base: {
    '@layer': {
      [defaultsLayer]: {
        isolation: 'isolate',
        zIndex: 50,
        outline: 'none'
      }
    }
  }
})

export const contextMenuPopup = recipe({
  base: {
    '@layer': {
      [defaultsLayer]: {
        position: 'relative',
        zIndex: 50,
        overflowX: 'hidden',
        overflowY: 'auto',
        minWidth: '12rem',
        maxHeight: baseUiVars.positioner.availableHeight,
        borderRadius: themeVars.radius['2xl'],
        padding: '0.25rem',
        transformOrigin: baseUiVars.positioner.transformOrigin,
        color: themeVars.color.popoverForeground,
        outline: 'none',
        background: alpha(themeVars.color.popover, 70),
        boxShadow: `0 25px 50px -12px rgb(0 0 0 / 0.25), inset 0 0 0 1px ${alpha(themeVars.color.foreground, 5)}`,
        opacity: 1,
        scale: '1',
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
  },
  // Installed Popup.State owns nesting; no separate SubContent or wrapper state.
  variants: {
    nested: {
      true: {
        '@layer': {
          [defaultsLayer]: {
            boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1)'
          }
        }
      }
    }
  }
})

const insetVariants = {
  inset: { true: { '@layer': { [recipeLayer]: { paddingInlineStart: '2.375rem' } } } }
}

export const contextMenuGroupLabel = recipe({
  base: {
    '@layer': {
      [defaultsLayer]: {
        padding: '0.625rem 0.75rem',
        fontSize: '0.75rem',
        color: themeVars.color.mutedForeground
      }
    }
  },
  variants: insetVariants
})

const itemBase = {
  '@layer': {
    [defaultsLayer]: {
      position: 'relative',
      display: 'flex',
      cursor: 'default',
      alignItems: 'center',
      gap: '0.625rem',
      borderRadius: themeVars.radius.xl,
      padding: '0.5rem 0.75rem',
      fontSize: '0.875rem',
      fontWeight: 400,
      lineHeight: 1.5,
      textDecoration: 'none',
      color: 'inherit',
      userSelect: 'none',
      outline: 'none',
      selectors: {
        '&:focus, &[data-highlighted]': {
          backgroundColor: focusOverlay,
          color: themeVars.color.accentForeground
        },
        '&[data-disabled]': { pointerEvents: 'none', opacity: 0.5 },
        '&[hidden]': { display: 'none' }
      }
    }
  }
} as const

export const contextMenuItem = recipe({
  base: itemBase,
  variants: {
    ...insetVariants,
    variant: {
      default: {},
      destructive: {
        '@layer': {
          [recipeLayer]: {
            color: themeVars.color.destructive,
            selectors: {
              '&:focus, &[data-highlighted]': {
                backgroundColor: alpha(themeVars.color.destructive, 10),
                color: themeVars.color.destructive
              },
              '.dark &:focus, .dark &[data-highlighted]': {
                backgroundColor: alpha(themeVars.color.destructive, 20)
              }
            }
          }
        }
      }
    }
  },
  defaultVariants: { variant: 'default' }
})

export const contextMenuCheckboxItem = recipe({
  base: [itemBase, { '@layer': { [defaultsLayer]: { paddingInlineEnd: '2rem' } } }],
  variants: insetVariants
})
export const contextMenuRadioItem = recipe({
  base: [itemBase, { '@layer': { [defaultsLayer]: { paddingInlineEnd: '2rem' } } }],
  variants: insetVariants
})
export const contextMenuSubmenuTrigger = recipe({
  base: [
    itemBase,
    {
      '@layer': {
        [defaultsLayer]: {
          gap: '0.5rem',
          selectors: {
            '&[data-popup-open]': {
              backgroundColor: focusOverlay,
              color: themeVars.color.accentForeground
            }
          }
        }
      }
    }
  ],
  variants: insetVariants
})
export const contextMenuIndicator = recipe({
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
export const contextMenuSeparator = recipe({
  base: {
    '@layer': {
      [defaultsLayer]: {
        margin: '0.25rem -0.25rem',
        height: '1px',
        backgroundColor: alpha(themeVars.color.foreground, 5)
      }
    }
  }
})

// Geometry only: callers retain independent control over icon/content colors.
for (const item of [
  contextMenuItem,
  contextMenuCheckboxItem,
  contextMenuRadioItem,
  contextMenuSubmenuTrigger
]) {
  globalStyle(`${item.classNames.base} svg`, {
    '@layer': {
      [defaultsLayer]: { pointerEvents: 'none', flexShrink: 0, width: '1rem', height: '1rem' }
    }
  })
}

export type ContextMenuItemVariants = NonNullable<RecipeVariants<typeof contextMenuItem>>
export type ContextMenuGroupLabelVariants = NonNullable<
  RecipeVariants<typeof contextMenuGroupLabel>
>
export type ContextMenuCheckboxItemVariants = NonNullable<
  RecipeVariants<typeof contextMenuCheckboxItem>
>
export type ContextMenuRadioItemVariants = NonNullable<RecipeVariants<typeof contextMenuRadioItem>>
export type ContextMenuSubmenuTriggerVariants = NonNullable<
  RecipeVariants<typeof contextMenuSubmenuTrigger>
>
