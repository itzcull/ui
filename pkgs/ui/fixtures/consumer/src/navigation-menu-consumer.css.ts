import { style } from '@vanilla-extract/css'
import { themeVars } from '@cullenlabs/ui/theme'

export const fixture = style({
  color: themeVars.color.foreground,
  background: themeVars.color.background,
  fontFamily: 'sans-serif'
})

export const fragmentHeading = style({ scrollMarginBlockStart: '1rem' })

export const root = style({ fontFamily: 'monospace' })

export const list = style({ gap: 8 })

export const item = style({ padding: 2 })

export const trigger = style({
  height: 40,
  borderRadius: 4
})

export const icon = style({
  width: 16,
  height: 16
})

export const content = style({ padding: 16 })

export const positioner = style({ zIndex: 70 })

export const popup = style({ borderRadius: 6 })

export const viewport = style({
  overscrollBehavior: 'none',
  maxHeight: 'min(20rem, var(--available-height))'
})

export const link = style({
  borderRadius: 3,
  color: 'rgb(20, 60, 90)',
  selectors: {
    '.dark &': { color: 'rgb(170, 210, 240)' }
  }
})

export const guideLinks = style({ width: 'min(240px, 70vw)' })

export const referenceLinks = style({ width: 'min(360px, 70vw)' })
