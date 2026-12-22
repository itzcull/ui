import { globalStyle, style } from '@vanilla-extract/css'
import { recipe } from '@vanilla-extract/recipes'
import { themeVars } from '../../styles/theme.css.ts'

export const itemGroup = style({
  display: 'flex',
  width: '100%',
  flexDirection: 'column',
  gap: '1rem',
  selectors: {
    '&:has([data-size="sm"])': {
      gap: '0.625rem'
    },
    '&:has([data-size="xs"])': {
      gap: '0.5rem'
    }
  }
})

export const itemSeparator = style({
  marginTop: '0.5rem',
  marginBottom: '0.5rem'
})

export const item = recipe({
  base: {
    display: 'flex',
    width: '100%',
    flexWrap: 'wrap',
    alignItems: 'center',
    borderRadius: themeVars.radius['2xl'],
    border: '1px solid transparent',
    fontSize: '0.875rem',
    outline: 'none',
    transitionProperty: 'background-color, border-color, color, box-shadow',
    transitionDuration: '100ms',
    selectors: {
      '&:focus-visible': {
        borderColor: themeVars.color.ring,
        boxShadow: `0 0 0 3px color-mix(in srgb, ${themeVars.color.ring} 50%, transparent)`
      }
    }
  },
  variants: {
    variant: {
      default: {
        borderColor: 'transparent'
      },
      outline: {
        borderColor: themeVars.color.border
      },
      muted: {
        borderColor: 'transparent',
        backgroundColor: `color-mix(in srgb, ${themeVars.color.muted} 50%, transparent)`
      }
    },
    size: {
      default: {
        gap: '0.875rem',
        padding: '0.875rem 1rem'
      },
      sm: {
        gap: '0.875rem',
        padding: '0.75rem 0.875rem'
      },
      xs: {
        gap: '0.625rem',
        padding: '0.625rem 0.75rem'
      }
    }
  },
  defaultVariants: {
    variant: 'default',
    size: 'default'
  }
})

export const itemMedia = recipe({
  base: {
    display: 'flex',
    flexShrink: 0,
    alignItems: 'center',
    justifyContent: 'center',
    gap: '0.5rem',
    selectors: {
      '[data-slot="item"]:has([data-slot="item-description"]) &': {
        transform: 'translateY(0.125rem)',
        alignSelf: 'flex-start'
      }
    }
  },
  variants: {
    variant: {
      default: {
        backgroundColor: 'transparent'
      },
      icon: {},
      image: {
        width: '2.5rem',
        height: '2.5rem',
        overflow: 'hidden',
        borderRadius: themeVars.radius.lg,
        selectors: {
          '[data-slot="item"][data-size="sm"] &': {
            width: '2rem',
            height: '2rem'
          },
          '[data-slot="item"][data-size="xs"] &': {
            width: '1.5rem',
            height: '1.5rem',
            borderRadius: themeVars.radius.md
          }
        }
      }
    }
  },
  defaultVariants: {
    variant: 'default'
  }
})

export const itemContent = style({
  display: 'flex',
  flex: 1,
  flexDirection: 'column',
  gap: '0.25rem',
  selectors: {
    '[data-slot="item"][data-size="xs"] &': {
      gap: '0.125rem'
    },
    '& + &[data-slot="item-content"]': {
      flex: 'none'
    }
  }
})

export const itemTitle = style({
  display: 'flex',
  width: 'fit-content',
  alignItems: 'center',
  gap: '0.5rem',
  overflow: 'hidden',
  textOverflow: 'ellipsis',
  whiteSpace: 'nowrap',
  fontSize: '0.875rem',
  lineHeight: 1.375,
  fontWeight: 500,
  textUnderlineOffset: '4px'
})

export const itemDescription = style({
  overflow: 'hidden',
  textAlign: 'left',
  fontSize: '0.875rem',
  fontWeight: 400,
  color: themeVars.color.mutedForeground,
  display: '-webkit-box',
  WebkitBoxOrient: 'vertical',
  WebkitLineClamp: 2
})

export const itemActions = style({
  display: 'flex',
  alignItems: 'center',
  gap: '0.5rem'
})

export const itemHeader = style({
  display: 'flex',
  flexBasis: '100%',
  alignItems: 'center',
  justifyContent: 'space-between',
  gap: '0.5rem'
})

export const itemFooter = style({
  display: 'flex',
  flexBasis: '100%',
  alignItems: 'center',
  justifyContent: 'space-between',
  gap: '0.5rem'
})

globalStyle(`${item.classNames.base} a`, {
  transitionProperty: 'background-color, color, border-color',
  transitionDuration: '100ms'
})

globalStyle(`${item.classNames.base} a:hover`, {
  backgroundColor: themeVars.color.muted
})

globalStyle(`${itemMedia.classNames.base} svg`, {
  pointerEvents: 'none'
})

globalStyle(`${itemMedia.classNames.variants.variant.icon} svg:not([class*="size-"])`, {
  width: '1rem',
  height: '1rem'
})

globalStyle(`${itemMedia.classNames.variants.variant.image} img`, {
  width: '100%',
  height: '100%',
  objectFit: 'cover'
})

globalStyle(`${itemDescription} > a`, {
  textDecoration: 'underline',
  textUnderlineOffset: '4px'
})

globalStyle(`${itemDescription} > a:hover`, {
  color: themeVars.color.primary
})
