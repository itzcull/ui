import { globalStyle, style } from '@vanilla-extract/css'
import { recipe } from '@vanilla-extract/recipes'

import { themeVars } from '../../styles/theme.css.ts'

const alpha = (color: string, value: number) =>
  `color-mix(in oklab, ${color} ${value}%, transparent)`

export const chart = style({
  display: 'flex',
  aspectRatio: '16 / 9',
  justifyContent: 'center',
  fontSize: '0.75rem'
})

globalStyle(`${chart} .recharts-cartesian-axis-tick text`, {
  fill: themeVars.color.mutedForeground
})

globalStyle(`${chart} .recharts-cartesian-grid line[stroke='#ccc']`, {
  stroke: alpha(themeVars.color.border, 50)
})

globalStyle(`${chart} .recharts-curve.recharts-tooltip-cursor`, {
  stroke: themeVars.color.border
})

globalStyle(`${chart} .recharts-dot[stroke='#fff']`, {
  stroke: 'transparent'
})

globalStyle(`${chart} .recharts-layer`, {
  outline: 'none'
})

globalStyle(`${chart} .recharts-polar-grid [stroke='#ccc']`, {
  stroke: themeVars.color.border
})

globalStyle(`${chart} .recharts-radial-bar-background-sector`, {
  fill: themeVars.color.muted
})

globalStyle(`${chart} .recharts-rectangle.recharts-tooltip-cursor`, {
  fill: themeVars.color.muted
})

globalStyle(`${chart} .recharts-reference-line [stroke='#ccc']`, {
  stroke: themeVars.color.border
})

globalStyle(`${chart} .recharts-sector`, {
  outline: 'none'
})

globalStyle(`${chart} .recharts-sector[stroke='#fff']`, {
  stroke: 'transparent'
})

globalStyle(`${chart} .recharts-surface`, {
  outline: 'none'
})

export const chartTooltipContent = style({
  display: 'grid',
  minWidth: '8rem',
  alignItems: 'start',
  gap: '0.375rem',
  borderRadius: themeVars.radius.lg,
  border: `1px solid ${alpha(themeVars.color.border, 50)}`,
  background: themeVars.color.background,
  padding: '0.375rem 0.625rem',
  fontSize: '0.75rem',
  boxShadow: '0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1)'
})

export const chartTooltipLabel = style({
  fontWeight: '500'
})

export const chartTooltipRows = style({
  display: 'grid',
  gap: '0.375rem'
})

export const chartTooltipRow = recipe({
  base: {
    display: 'flex',
    width: '100%',
    flexWrap: 'wrap',
    alignItems: 'stretch',
    gap: '0.5rem'
  },
  variants: {
    indicator: {
      dot: {
        alignItems: 'center'
      },
      line: {},
      dashed: {}
    }
  },
  defaultVariants: {
    indicator: 'dot'
  }
})

globalStyle(`${chartTooltipRow.classNames.base} > svg`, {
  width: '0.625rem',
  height: '0.625rem',
  color: themeVars.color.mutedForeground
})

export const chartTooltipIndicator = recipe({
  base: {
    flexShrink: 0,
    borderRadius: '2px',
    borderColor: 'var(--color-border)',
    background: 'var(--color-bg)'
  },
  variants: {
    indicator: {
      dot: {
        width: '0.625rem',
        height: '0.625rem'
      },
      line: {
        width: '0.25rem'
      },
      dashed: {
        width: 0,
        borderStyle: 'dashed',
        borderWidth: '1.5px',
        background: 'transparent'
      }
    },
    nested: {
      false: {},
      true: {}
    }
  },
  compoundVariants: [
    {
      variants: { indicator: 'dashed', nested: true },
      style: {
        marginTop: '0.125rem',
        marginBottom: '0.125rem'
      }
    }
  ],
  defaultVariants: {
    indicator: 'dot',
    nested: false
  }
})

export const chartTooltipRowContent = recipe({
  base: {
    display: 'flex',
    flex: 1,
    justifyContent: 'space-between',
    lineHeight: 1
  },
  variants: {
    nested: {
      false: {
        alignItems: 'center'
      },
      true: {
        alignItems: 'flex-end'
      }
    }
  },
  defaultVariants: {
    nested: false
  }
})

export const chartTooltipMeta = style({
  display: 'grid',
  gap: '0.375rem'
})

export const chartTooltipName = style({
  color: themeVars.color.mutedForeground
})

export const chartTooltipValue = style({
  fontFamily: 'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, Liberation Mono, monospace',
  fontWeight: '500',
  color: themeVars.color.foreground,
  fontVariantNumeric: 'tabular-nums'
})

export const chartLegend = recipe({
  base: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '1rem'
  },
  variants: {
    verticalAlign: {
      top: {
        paddingBottom: '0.75rem'
      },
      bottom: {
        paddingTop: '0.75rem'
      }
    }
  },
  defaultVariants: {
    verticalAlign: 'bottom'
  }
})

export const chartLegendItem = style({
  display: 'flex',
  alignItems: 'center',
  gap: '0.375rem'
})

globalStyle(`${chartLegendItem} > svg`, {
  width: '0.75rem',
  height: '0.75rem',
  color: themeVars.color.mutedForeground
})

export const chartLegendSwatch = style({
  width: '0.5rem',
  height: '0.5rem',
  flexShrink: 0,
  borderRadius: '2px'
})
