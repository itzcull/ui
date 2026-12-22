import { globalStyle, style } from '@vanilla-extract/css'
import { recipe } from '@vanilla-extract/recipes'

import { themeVars } from '../../styles/theme.css.ts'

export const empty = style({
  display: 'flex',
  width: '100%',
  minWidth: 0,
  flex: 1,
  flexDirection: 'column',
  alignItems: 'center',
  justifyContent: 'center',
  gap: '1rem',
  borderRadius: themeVars.radius.lg,
  borderStyle: 'dashed',
  padding: '3rem',
  textAlign: 'center',
  textWrap: 'balance'
})

export const emptyHeader = style({
  display: 'flex',
  maxWidth: '24rem',
  flexDirection: 'column',
  alignItems: 'center',
  gap: '0.5rem'
})

export const emptyMedia = recipe({
  base: {
    marginBottom: '0.5rem',
    display: 'flex',
    flexShrink: 0,
    alignItems: 'center',
    justifyContent: 'center'
  },
  variants: {
    variant: {
      default: {
        background: 'transparent'
      },
      icon: {
        display: 'flex',
        width: '2.5rem',
        height: '2.5rem',
        flexShrink: 0,
        alignItems: 'center',
        justifyContent: 'center',
        borderRadius: themeVars.radius.lg,
        backgroundColor: themeVars.color.muted,
        color: themeVars.color.foreground
      }
    }
  },
  defaultVariants: {
    variant: 'default'
  }
})

export const emptyTitle = style({
  fontFamily: themeVars.font.heading,
  fontSize: '1.125rem',
  fontWeight: 500,
  letterSpacing: '-0.025em'
})

export const emptyDescription = style({
  fontSize: '0.875rem',
  lineHeight: 1.625,
  color: themeVars.color.mutedForeground
})

export const emptyContent = style({
  display: 'flex',
  width: '100%',
  maxWidth: '24rem',
  minWidth: 0,
  flexDirection: 'column',
  alignItems: 'center',
  gap: '1rem',
  fontSize: '0.875rem',
  textWrap: 'balance'
})

globalStyle(`${emptyMedia.classNames.base} svg`, {
  pointerEvents: 'none',
  flexShrink: 0
})

globalStyle(`${emptyMedia.classNames.variants.variant.icon} svg:not([class*="size-"])`, {
  width: '1.5rem',
  height: '1.5rem'
})

globalStyle(`${emptyDescription} > a`, {
  textDecoration: 'underline',
  textUnderlineOffset: '4px'
})

globalStyle(`${emptyDescription} > a:hover`, {
  color: themeVars.color.primary
})
