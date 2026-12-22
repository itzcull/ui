import { globalStyle } from '@vanilla-extract/css'
import { recipe } from '@vanilla-extract/recipes'
import { themeVars } from '../../styles/theme.css.ts'

const withAlpha = (color: string, alpha: number) =>
  `color-mix(in oklab, ${color} ${alpha}%, transparent)`

export const badgeVariants = recipe({
  base: {
    display: 'inline-flex',
    width: 'fit-content',
    height: '1.25rem',
    flexShrink: 0,
    alignItems: 'center',
    justifyContent: 'center',
    gap: '0.25rem',
    overflow: 'hidden',
    border: '1px solid transparent',
    borderRadius: themeVars.radius['4xl'],
    padding: '0.125rem 0.5rem',
    fontSize: '0.75rem',
    fontWeight: 500,
    whiteSpace: 'nowrap',
    transition: 'all 150ms ease',
    selectors: {
      '&:focus-visible': {
        borderColor: themeVars.color.ring,
        boxShadow: `0 0 0 3px ${withAlpha(themeVars.color.ring, 50)}`,
        outline: 'none'
      },
      '&:has([data-icon="inline-end"])': {
        paddingRight: '0.375rem'
      },
      '&:has([data-icon="inline-start"])': {
        paddingLeft: '0.375rem'
      },
      '&[aria-invalid="true"]': {
        borderColor: themeVars.color.destructive,
        boxShadow: `0 0 0 3px ${withAlpha(themeVars.color.destructive, 20)}`
      },
      '.dark &[aria-invalid="true"]': {
        boxShadow: `0 0 0 3px ${withAlpha(themeVars.color.destructive, 40)}`
      }
    }
  },
  variants: {
    variant: {
      default: {
        backgroundColor: themeVars.color.primary,
        color: themeVars.color.primaryForeground,
        selectors: {
          '&:is(a):hover': {
            backgroundColor: withAlpha(themeVars.color.primary, 80)
          }
        }
      },
      secondary: {
        backgroundColor: themeVars.color.secondary,
        color: themeVars.color.secondaryForeground,
        selectors: {
          '&:is(a):hover': {
            backgroundColor: withAlpha(themeVars.color.secondary, 80)
          }
        }
      },
      destructive: {
        backgroundColor: withAlpha(themeVars.color.destructive, 10),
        color: themeVars.color.destructive,
        selectors: {
          '&:focus-visible': {
            boxShadow: `0 0 0 3px ${withAlpha(themeVars.color.destructive, 20)}`
          },
          '.dark &': {
            backgroundColor: withAlpha(themeVars.color.destructive, 20)
          },
          '.dark &:focus-visible': {
            boxShadow: `0 0 0 3px ${withAlpha(themeVars.color.destructive, 40)}`
          },
          '&:is(a):hover': {
            backgroundColor: withAlpha(themeVars.color.destructive, 20)
          }
        }
      },
      outline: {
        borderColor: themeVars.color.border,
        backgroundColor: withAlpha(themeVars.color.input, 30),
        color: themeVars.color.foreground,
        selectors: {
          '&:is(a):hover': {
            backgroundColor: themeVars.color.muted,
            color: themeVars.color.mutedForeground
          }
        }
      },
      ghost: {
        selectors: {
          '&:hover': {
            backgroundColor: themeVars.color.muted,
            color: themeVars.color.mutedForeground
          },
          '.dark &:hover': {
            backgroundColor: withAlpha(themeVars.color.muted, 50)
          }
        }
      },
      link: {
        color: themeVars.color.primary,
        textUnderlineOffset: '0.25rem',
        selectors: {
          '&:hover': {
            textDecoration: 'underline'
          }
        }
      }
    }
  },
  defaultVariants: {
    variant: 'default'
  }
})

globalStyle(`${badgeVariants.classNames.base} > svg`, {
  width: '0.75rem',
  height: '0.75rem',
  pointerEvents: 'none'
})

export const root = badgeVariants
