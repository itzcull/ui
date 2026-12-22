import { globalStyle, style } from '@vanilla-extract/css'
import { recipe } from '@vanilla-extract/recipes'
import { themeVars } from '../../styles/theme.css.ts'

const withAlpha = (color: string, alpha: number) =>
  `color-mix(in oklab, ${color} ${alpha}%, transparent)`

export const root = recipe({
  base: {
    position: 'relative',
    display: 'grid',
    width: '100%',
    gap: '0.125rem',
    border: `1px solid ${themeVars.color.border}`,
    borderRadius: themeVars.radius.lg,
    padding: '0.75rem 1rem',
    fontSize: '0.875rem',
    textAlign: 'left',
    selectors: {
      '&:has([data-slot="alert-action"])': {
        paddingRight: '4.5rem'
      },
      '&:has(> svg)': {
        gridTemplateColumns: 'auto 1fr',
        columnGap: '0.625rem'
      }
    }
  },
  variants: {
    variant: {
      default: {
        backgroundColor: themeVars.color.card,
        color: themeVars.color.cardForeground
      },
      destructive: {
        backgroundColor: themeVars.color.card,
        color: themeVars.color.destructive
      }
    }
  },
  defaultVariants: {
    variant: 'default'
  }
})

export const title = style({
  fontWeight: 500,
  selectors: {
    '[data-slot="alert"]:has(> svg) &': {
      gridColumnStart: 2
    }
  }
})

export const description = style({
  color: themeVars.color.mutedForeground,
  fontSize: '0.875rem',
  textWrap: 'balance',
  '@media': {
    'screen and (min-width: 48rem)': {
      textWrap: 'pretty'
    }
  }
})

export const action = style({
  position: 'absolute',
  top: '0.625rem',
  right: '0.75rem'
})

globalStyle(`${root.classNames.base} svg`, {
  gridRow: 'span 2 / span 2',
  transform: 'translateY(0.125rem)',
  color: 'currentColor'
})

globalStyle(`${root.classNames.base} svg:not([class*="size-"])`, {
  width: '1rem',
  height: '1rem'
})

globalStyle(`${root.classNames.variants.variant.destructive} [data-slot="alert-description"]`, {
  color: withAlpha(themeVars.color.destructive, 90)
})

globalStyle(`${title} a`, {
  textDecoration: 'underline',
  textUnderlineOffset: '0.1875rem'
})

globalStyle(`${title} a:hover`, {
  color: themeVars.color.foreground
})

globalStyle(`${description} p:not(:last-child)`, {
  marginBottom: '1rem'
})

globalStyle(`${description} a`, {
  textDecoration: 'underline',
  textUnderlineOffset: '0.1875rem'
})

globalStyle(`${description} a:hover`, {
  color: themeVars.color.foreground
})
