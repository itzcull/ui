import { createVar } from '@vanilla-extract/css'
import { recipe } from '@vanilla-extract/recipes'
import { defaultsLayer } from '../../styles/layers.css.ts'
import { themeVars as theme } from '../../styles/theme.css.ts'

const activeBackground = createVar()
const activeDarkBackground = createVar()
const activeDarkBorder = createVar()
const activeUnderline = createVar()
const alpha = (color: string, amount: number) =>
  `color-mix(in oklab, ${color} ${amount}%, transparent)`

export const tabsRoot = recipe({
  base: {
    '@layer': {
      [defaultsLayer]: {
        display: 'flex',
        gap: '0.5rem',
        selectors: {
          '&[data-orientation="horizontal"]': { flexDirection: 'column' },
          '&[hidden]': { display: 'none' }
        }
      }
    }
  }
})

export const tabsList = recipe({
  base: {
    '@layer': {
      [defaultsLayer]: {
        boxSizing: 'border-box',
        display: 'inline-flex',
        width: 'fit-content',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '3px',
        borderRadius: theme.radius['4xl'],
        color: theme.color.mutedForeground,
        selectors: {
          '&[data-orientation="horizontal"]': { height: '2.25rem' },
          '&[data-orientation="vertical"]': {
            height: 'fit-content',
            flexDirection: 'column',
            borderRadius: theme.radius['2xl']
          },
          '&[hidden]': { display: 'none' }
        }
      }
    }
  },
  variants: {
    variant: {
      // Every List resets all variant variables, including a nested default List.
      default: {
        '@layer': {
          [defaultsLayer]: {
            backgroundColor: theme.color.muted,
            vars: {
              [activeBackground]: theme.color.background,
              [activeDarkBackground]: alpha(theme.color.input, 30),
              [activeDarkBorder]: theme.color.input,
              [activeUnderline]: '0'
            }
          }
        }
      },
      line: {
        '@layer': {
          [defaultsLayer]: {
            gap: '0.25rem',
            backgroundColor: 'transparent',
            borderRadius: 0,
            selectors: { '&[data-orientation="vertical"]': { borderRadius: 0 } },
            vars: {
              [activeBackground]: 'transparent',
              [activeDarkBackground]: 'transparent',
              [activeDarkBorder]: 'transparent',
              [activeUnderline]: '1'
            }
          }
        }
      }
    }
  },
  defaultVariants: { variant: 'default' }
})

export const tabsTab = recipe({
  base: {
    '@layer': {
      [defaultsLayer]: {
        boxSizing: 'border-box',
        position: 'relative',
        display: 'inline-flex',
        flex: 1,
        height: 'calc(100% - 1px)',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '0.375rem',
        borderRadius: theme.radius.xl,
        border: '1px solid transparent',
        paddingInline: '0.5rem',
        paddingBlock: '0.25rem',
        fontFamily: 'inherit',
        fontSize: '0.875rem',
        lineHeight: '1.25rem',
        fontWeight: 500,
        whiteSpace: 'nowrap',
        backgroundColor: 'transparent',
        color: alpha(theme.color.foreground, 60),
        outline: 'none',
        transition:
          'color 150ms ease, background-color 150ms ease, border-color 150ms ease, box-shadow 150ms ease',
        selectors: {
          '&[data-orientation="vertical"]': {
            width: '100%',
            justifyContent: 'flex-start',
            paddingInline: '0.625rem',
            paddingBlock: '0.375rem'
          },
          '&:hover': { color: theme.color.foreground },
          '.dark &': { color: theme.color.mutedForeground },
          '.dark &:hover': { color: theme.color.foreground },
          '&[data-active]': { backgroundColor: activeBackground, color: theme.color.foreground },
          '.dark &[data-active]': {
            backgroundColor: activeDarkBackground,
            borderColor: activeDarkBorder,
            color: theme.color.foreground
          },
          '&:focus-visible': {
            borderColor: theme.color.ring,
            boxShadow: `0 0 0 3px ${alpha(theme.color.ring, 50)}`,
            outline: `1px solid ${theme.color.ring}`
          },
          '&[data-disabled]': { pointerEvents: 'none', opacity: 0.5 },
          '&[hidden]': { display: 'none' },
          '&::after': {
            content: '',
            position: 'absolute',
            backgroundColor: theme.color.foreground,
            opacity: 0,
            transition: 'opacity 150ms ease'
          },
          '&[data-orientation="horizontal"]::after': {
            insetInline: 0,
            bottom: '-5px',
            height: '2px'
          },
          '&[data-orientation="vertical"]::after': {
            insetBlock: 0,
            insetInlineEnd: '-0.25rem',
            width: '2px'
          },
          '&[data-active]::after': { opacity: activeUnderline }
        },
        '@media': {
          '(prefers-reduced-motion: reduce)': {
            transition: 'none',
            selectors: { '&::after': { transition: 'none' } }
          }
        }
      }
    }
  }
})

export const tabsPanel = recipe({
  base: {
    '@layer': {
      [defaultsLayer]: {
        flex: 1,
        fontSize: '0.875rem',
        outline: 'none',
        selectors: { '&[hidden]': { display: 'none' } }
      }
    }
  }
})
