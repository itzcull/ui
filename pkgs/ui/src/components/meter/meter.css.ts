import { recipe } from '@vanilla-extract/recipes'
import { defaultsLayer } from '../../styles/layers.css.ts'
import { themeVars } from '../../styles/theme.css.ts'

export const meterRoot = recipe({
  base: {
    '@layer': {
      [defaultsLayer]: {
        display: 'flex',
        flexWrap: 'wrap',
        gap: '0.75rem',
        selectors: { '&[hidden]': { display: 'none' } }
      }
    }
  }
})

export const meterTrack = recipe({
  base: {
    '@layer': {
      [defaultsLayer]: {
        position: 'relative',
        display: 'flex',
        width: '100%',
        height: '0.75rem',
        alignItems: 'center',
        overflowX: 'hidden',
        borderRadius: themeVars.radius['4xl'],
        backgroundColor: themeVars.color.muted,
        selectors: { '&[hidden]': { display: 'none' } }
      }
    }
  }
})

export const meterIndicator = recipe({
  base: {
    '@layer': {
      [defaultsLayer]: {
        backgroundColor: themeVars.color.primary
      }
    }
  }
})

export const meterLabel = recipe({
  base: {
    '@layer': {
      [defaultsLayer]: {
        fontSize: '0.875rem',
        fontWeight: 500
      }
    }
  }
})

export const meterValue = recipe({
  base: {
    '@layer': {
      [defaultsLayer]: {
        marginInlineStart: 'auto',
        fontSize: '0.875rem',
        color: themeVars.color.mutedForeground,
        fontVariantNumeric: 'tabular-nums'
      }
    }
  }
})
