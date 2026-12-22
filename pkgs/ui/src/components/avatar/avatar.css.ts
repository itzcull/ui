import { globalStyle, style } from '@vanilla-extract/css'
import { recipe } from '@vanilla-extract/recipes'
import { defaultsLayer } from '../../styles/layers.css.ts'
import { themeVars } from '../../styles/theme.css.ts'

export const avatarRoot = recipe({
  base: {
    '@layer': {
      [defaultsLayer]: {
        position: 'relative',
        display: 'flex',
        flexShrink: 0,
        borderRadius: '9999px',
        userSelect: 'none',
        selectors: {
          '&[hidden]': { display: 'none' },
          '&::after': {
            content: '',
            position: 'absolute',
            inset: 0,
            border: `1px solid ${themeVars.color.border}`,
            borderRadius: '9999px',
            mixBlendMode: 'darken',
            pointerEvents: 'none'
          },
          '.dark &::after': { mixBlendMode: 'lighten' }
        }
      }
    }
  },
  variants: {
    size: {
      default: { '@layer': { [defaultsLayer]: { width: '2rem', height: '2rem' } } },
      sm: { '@layer': { [defaultsLayer]: { width: '1.5rem', height: '1.5rem' } } },
      lg: { '@layer': { [defaultsLayer]: { width: '2.5rem', height: '2.5rem' } } }
    }
  },
  defaultVariants: { size: 'default' }
})

export const avatarImage = recipe({
  base: {
    '@layer': {
      [defaultsLayer]: {
        width: '100%',
        height: '100%',
        borderRadius: '9999px',
        objectFit: 'cover',
        aspectRatio: '1 / 1'
      }
    }
  }
})

export const avatarFallback = recipe({
  base: {
    '@layer': {
      [defaultsLayer]: {
        display: 'flex',
        width: '100%',
        height: '100%',
        alignItems: 'center',
        justifyContent: 'center',
        borderRadius: '9999px',
        backgroundColor: themeVars.color.muted,
        color: themeVars.color.mutedForeground,
        fontSize: '0.875rem',
        selectors: { '&[hidden]': { display: 'none' } }
      }
    }
  },
  variants: {
    size: {
      default: {},
      sm: { '@layer': { [defaultsLayer]: { fontSize: '0.75rem' } } },
      lg: {}
    }
  },
  defaultVariants: { size: 'default' }
})

export const avatarBadge = style({
  position: 'absolute',
  right: 0,
  bottom: 0,
  zIndex: 10,
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  borderRadius: '9999px',
  backgroundColor: themeVars.color.primary,
  color: themeVars.color.primaryForeground,
  backgroundBlendMode: 'color',
  boxShadow: `0 0 0 2px ${themeVars.color.background}`,
  userSelect: 'none',
  selectors: {
    '[data-slot="avatar"][data-size="sm"] &': { width: '0.5rem', height: '0.5rem' },
    '[data-slot="avatar"][data-size="default"] &': { width: '0.625rem', height: '0.625rem' },
    '[data-slot="avatar"][data-size="lg"] &': { width: '0.75rem', height: '0.75rem' }
  }
})

export const avatarGroup = style({ display: 'flex' })

export const avatarGroupCount = style({
  position: 'relative',
  display: 'flex',
  width: '2rem',
  height: '2rem',
  flexShrink: 0,
  alignItems: 'center',
  justifyContent: 'center',
  borderRadius: '9999px',
  backgroundColor: themeVars.color.muted,
  color: themeVars.color.mutedForeground,
  fontSize: '0.875rem',
  boxShadow: `0 0 0 2px ${themeVars.color.background}`,
  selectors: {
    '[data-slot="avatar-group"]:has([data-slot="avatar"][data-size="lg"]) &': {
      width: '2.5rem',
      height: '2.5rem'
    },
    '[data-slot="avatar-group"]:has([data-slot="avatar"][data-size="sm"]) &': {
      width: '1.5rem',
      height: '1.5rem'
    }
  }
})

globalStyle(`[data-slot="avatar"][data-size="sm"] ${avatarBadge} > svg`, { display: 'none' })
globalStyle(`[data-slot="avatar"][data-size="default"] ${avatarBadge} > svg`, {
  width: '0.5rem',
  height: '0.5rem'
})
globalStyle(`[data-slot="avatar"][data-size="lg"] ${avatarBadge} > svg`, {
  width: '0.5rem',
  height: '0.5rem'
})
globalStyle(`${avatarGroup} > * + *`, { marginLeft: '-0.5rem' })
globalStyle(`${avatarGroup} > [data-slot="avatar"]`, {
  boxShadow: `0 0 0 2px ${themeVars.color.background}`
})
globalStyle(`${avatarGroupCount} > svg`, { width: '1rem', height: '1rem' })
globalStyle(
  `[data-slot="avatar-group"]:has([data-slot="avatar"][data-size="lg"]) ${avatarGroupCount} > svg`,
  { width: '1.25rem', height: '1.25rem' }
)
globalStyle(
  `[data-slot="avatar-group"]:has([data-slot="avatar"][data-size="sm"]) ${avatarGroupCount} > svg`,
  { width: '0.75rem', height: '0.75rem' }
)
