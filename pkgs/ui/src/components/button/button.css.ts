import { globalStyle, style } from '@vanilla-extract/css'
import { recipe } from '@vanilla-extract/recipes'
import { themeVars } from '../../styles/theme.css.ts'
import { defaultsLayer, recipeLayer } from '../../styles/layers.css.ts'

const withAlpha = (color: string, alpha: number) =>
  `color-mix(in oklab, ${color} ${alpha}%, transparent)`

const base = style({
  '@layer': {
    [defaultsLayer]: {
      display: 'inline-flex',
      flexShrink: 0,
      alignItems: 'center',
      justifyContent: 'center',
      appearance: 'none',
      border: '1px solid transparent',
      borderRadius: themeVars.radius['4xl'],
      backgroundColor: 'transparent',
      backgroundClip: 'padding-box',
      color: themeVars.color.foreground,
      cursor: 'pointer',
      fontFamily: 'inherit',
      fontSize: '0.875rem',
      fontWeight: 500,
      whiteSpace: 'nowrap',
      transition:
        'background-color 150ms ease, border-color 150ms ease, box-shadow 150ms ease, color 150ms ease, transform 150ms ease',
      userSelect: 'none',
      outline: 'none'
    },
    [recipeLayer]: {
      selectors: {
        '&:focus-visible': {
          borderColor: themeVars.color.ring,
          boxShadow: `0 0 0 3px ${withAlpha(themeVars.color.ring, 50)}`
        },
        '&:active:not([aria-haspopup="true"])': {
          transform: 'translateY(1px)'
        },
        '&:is(:disabled, [data-disabled])': {
          pointerEvents: 'none',
          opacity: 0.5
        },
        '&[aria-invalid="true"]': {
          borderColor: themeVars.color.destructive,
          boxShadow: `0 0 0 3px ${withAlpha(themeVars.color.destructive, 20)}`
        },
        '.dark &[aria-invalid="true"]': {
          borderColor: withAlpha(themeVars.color.destructive, 50),
          boxShadow: `0 0 0 3px ${withAlpha(themeVars.color.destructive, 40)}`
        }
      }
    }
  }
})

const defaultVariant = {
  backgroundColor: themeVars.color.primary,
  color: themeVars.color.primaryForeground,
  selectors: {
    '&:hover': {
      backgroundColor: withAlpha(themeVars.color.primary, 80)
    }
  }
}
const defaultSize = {
  height: '2.25rem',
  gap: '0.375rem',
  paddingLeft: '0.75rem',
  paddingRight: '0.75rem',
  selectors: {
    '&:has([data-icon="inline-end"])': {
      paddingRight: '0.625rem'
    },
    '&:has([data-icon="inline-start"])': {
      paddingLeft: '0.625rem'
    }
  }
}

export const buttonVariants = recipe({
  base,
  variants: {
    variant: {
      default: { '@layer': { [recipeLayer]: defaultVariant } },
      outline: {
        '@layer': {
          [recipeLayer]: {
            color: themeVars.color.foreground,
            borderColor: themeVars.color.border,
            backgroundColor: withAlpha(themeVars.color.input, 30),
            selectors: {
              '&:hover': {
                backgroundColor: withAlpha(themeVars.color.input, 50),
                color: themeVars.color.foreground
              },
              '&[aria-expanded="true"]': {
                backgroundColor: themeVars.color.muted,
                color: themeVars.color.foreground
              }
            }
          }
        }
      },
      secondary: {
        '@layer': {
          [recipeLayer]: {
            backgroundColor: themeVars.color.secondary,
            color: themeVars.color.secondaryForeground,
            selectors: {
              '&:hover': {
                backgroundColor: withAlpha(themeVars.color.secondary, 80)
              },
              '&[aria-expanded="true"]': {
                backgroundColor: themeVars.color.secondary,
                color: themeVars.color.secondaryForeground
              }
            }
          }
        }
      },
      ghost: {
        '@layer': {
          [recipeLayer]: {
            backgroundColor: 'transparent',
            color: themeVars.color.foreground,
            selectors: {
              '&:hover': {
                backgroundColor: themeVars.color.muted,
                color: themeVars.color.foreground
              },
              '&[aria-expanded="true"]': {
                backgroundColor: themeVars.color.muted,
                color: themeVars.color.foreground
              },
              '.dark &:hover': {
                backgroundColor: withAlpha(themeVars.color.muted, 50)
              }
            }
          }
        }
      },
      destructive: {
        '@layer': {
          [recipeLayer]: {
            backgroundColor: withAlpha(themeVars.color.destructive, 10),
            color: themeVars.color.destructive,
            selectors: {
              '&:hover': {
                backgroundColor: withAlpha(themeVars.color.destructive, 20)
              },
              '&:focus-visible': {
                borderColor: withAlpha(themeVars.color.destructive, 40),
                boxShadow: `0 0 0 3px ${withAlpha(themeVars.color.destructive, 20)}`
              },
              '.dark &': {
                backgroundColor: withAlpha(themeVars.color.destructive, 20)
              },
              '.dark &:hover': {
                backgroundColor: withAlpha(themeVars.color.destructive, 30)
              },
              '.dark &:focus-visible': {
                boxShadow: `0 0 0 3px ${withAlpha(themeVars.color.destructive, 40)}`
              }
            }
          }
        }
      },
      link: {
        '@layer': {
          [recipeLayer]: {
            backgroundColor: 'transparent',
            color: themeVars.color.primary,
            textUnderlineOffset: '0.25rem',
            selectors: {
              '&:hover': { backgroundColor: 'transparent', textDecoration: 'underline' }
            }
          }
        }
      }
    },
    size: {
      default: { '@layer': { [recipeLayer]: defaultSize } },
      xs: {
        '@layer': {
          [recipeLayer]: {
            height: '1.5rem',
            gap: '0.25rem',
            paddingLeft: '0.625rem',
            paddingRight: '0.625rem',
            fontSize: '0.75rem',
            selectors: {
              '&:has([data-icon="inline-end"])': {
                paddingRight: '0.5rem'
              },
              '&:has([data-icon="inline-start"])': {
                paddingLeft: '0.5rem'
              }
            }
          }
        }
      },
      sm: {
        '@layer': {
          [recipeLayer]: {
            height: '2rem',
            gap: '0.25rem',
            paddingLeft: '0.75rem',
            paddingRight: '0.75rem',
            selectors: {
              '&:has([data-icon="inline-end"])': {
                paddingRight: '0.5rem'
              },
              '&:has([data-icon="inline-start"])': {
                paddingLeft: '0.5rem'
              }
            }
          }
        }
      },
      lg: {
        '@layer': {
          [recipeLayer]: {
            height: '2.5rem',
            gap: '0.375rem',
            paddingLeft: '1rem',
            paddingRight: '1rem',
            selectors: {
              '&:has([data-icon="inline-end"])': {
                paddingRight: '0.75rem'
              },
              '&:has([data-icon="inline-start"])': {
                paddingLeft: '0.75rem'
              }
            }
          }
        }
      },
      icon: {
        '@layer': {
          [recipeLayer]: {
            width: '2.25rem',
            height: '2.25rem',
            padding: 0
          }
        }
      },
      'icon-xs': {
        '@layer': {
          [recipeLayer]: {
            width: '1.5rem',
            height: '1.5rem',
            padding: 0
          }
        }
      },
      'icon-sm': {
        '@layer': {
          [recipeLayer]: {
            width: '2rem',
            height: '2rem',
            padding: 0
          }
        }
      },
      'icon-lg': {
        '@layer': {
          [recipeLayer]: {
            width: '2.5rem',
            height: '2.5rem',
            padding: 0
          }
        }
      }
    }
  },
  defaultVariants: { variant: 'default', size: 'default' }
})

globalStyle(`${base} :where(svg)`, {
  '@layer': {
    [defaultsLayer]: { flexShrink: 0, pointerEvents: 'none', width: '1rem', height: '1rem' }
  }
})
const smallIconSizes: Array<'xs' | 'icon-xs'> = ['xs', 'icon-xs']
for (const size of smallIconSizes) {
  globalStyle(`${buttonVariants.classNames.variants.size[size]} :where(svg)`, {
    '@layer': { [recipeLayer]: { width: '0.75rem', height: '0.75rem' } }
  })
}
