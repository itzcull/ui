import { globalStyle, style } from '@vanilla-extract/css'
import { recipe } from '@vanilla-extract/recipes'

import { themeVars } from '../../styles/theme.css.ts'

const alpha = (color: string, value: number) =>
  `color-mix(in oklab, ${color} ${value}%, transparent)`

export const card = recipe({
  base: {
    display: 'flex',
    flexDirection: 'column',
    overflow: 'hidden',
    borderRadius: themeVars.radius['2xl'],
    background: themeVars.color.card,
    color: themeVars.color.cardForeground,
    fontSize: '0.875rem',
    boxShadow: `inset 0 0 0 1px ${alpha(themeVars.color.foreground, 10)}`,
    selectors: {
      '&:has(> img:first-child)': {
        paddingTop: '0'
      }
    }
  },
  variants: {
    size: {
      default: {
        gap: '1.5rem',
        paddingTop: '1.5rem',
        paddingBottom: '1.5rem'
      },
      sm: {
        gap: '1rem',
        paddingTop: '1rem',
        paddingBottom: '1rem'
      }
    }
  },
  defaultVariants: {
    size: 'default'
  }
})

export const cardHeader = style({
  containerName: 'card-header',
  containerType: 'inline-size',
  display: 'grid',
  gridAutoRows: 'min-content',
  alignItems: 'start',
  gap: '0.5rem',
  borderTopLeftRadius: themeVars.radius.xl,
  borderTopRightRadius: themeVars.radius.xl,
  paddingLeft: '1.5rem',
  paddingRight: '1.5rem',
  selectors: {
    '&:has([data-slot="card-action"])': {
      gridTemplateColumns: '1fr auto'
    },
    '&:has([data-slot="card-description"])': {
      gridTemplateRows: 'auto auto'
    },
    '[data-slot="card"][data-size="sm"] &': {
      paddingLeft: '1rem',
      paddingRight: '1rem'
    },
    '&.border-b': {
      paddingBottom: '1.5rem'
    },
    '[data-slot="card"][data-size="sm"] &.border-b': {
      paddingBottom: '1rem'
    }
  }
})

export const cardTitle = style({
  fontFamily: themeVars.font.heading,
  fontSize: '1rem',
  fontWeight: '500'
})

export const cardDescription = style({
  fontSize: '0.875rem',
  color: themeVars.color.mutedForeground
})

export const cardAction = style({
  gridColumnStart: 2,
  gridRow: '1 / span 2',
  alignSelf: 'start',
  justifySelf: 'end'
})

export const cardContent = style({
  paddingLeft: '1.5rem',
  paddingRight: '1.5rem',
  selectors: {
    '[data-slot="card"][data-size="sm"] &': {
      paddingLeft: '1rem',
      paddingRight: '1rem'
    }
  }
})

export const cardFooter = style({
  display: 'flex',
  alignItems: 'center',
  borderBottomLeftRadius: themeVars.radius.xl,
  borderBottomRightRadius: themeVars.radius.xl,
  paddingLeft: '1.5rem',
  paddingRight: '1.5rem',
  selectors: {
    '[data-slot="card"][data-size="sm"] &': {
      paddingLeft: '1rem',
      paddingRight: '1rem'
    },
    '&.border-t': {
      paddingTop: '1.5rem'
    },
    '[data-slot="card"][data-size="sm"] &.border-t': {
      paddingTop: '1rem'
    }
  }
})

globalStyle(`${card.classNames.base} img:first-child`, {
  borderTopLeftRadius: themeVars.radius.xl,
  borderTopRightRadius: themeVars.radius.xl
})

globalStyle(`${card.classNames.base} img:last-child`, {
  borderBottomLeftRadius: themeVars.radius.xl,
  borderBottomRightRadius: themeVars.radius.xl
})
