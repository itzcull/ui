import { globalStyle, style } from '@vanilla-extract/css'

import { themeVars } from '../../styles/theme.css.ts'

const alpha = (color: string, value: number) =>
  `color-mix(in oklab, ${color} ${value}%, transparent)`

export const command = style({
  display: 'flex',
  width: '100%',
  height: '100%',
  flexDirection: 'column',
  overflow: 'hidden',
  borderRadius: themeVars.radius['4xl'],
  background: themeVars.color.popover,
  padding: '0.25rem',
  color: themeVars.color.popoverForeground
})

export const commandDialogContent = style({
  top: '33.333333%',
  transform: 'translate(-50%, 0)',
  overflow: 'hidden',
  borderRadius: `${themeVars.radius['4xl']} !important`,
  padding: 0
})

export const commandInputWrapper = style({
  padding: '0.25rem',
  paddingBottom: 0
})

export const commandInputGroup = style({
  height: '2.25rem',
  background: alpha(themeVars.color.input, 30)
})

export const commandInput = style({
  width: '100%',
  fontSize: '0.875rem',
  outline: 'none',
  selectors: {
    '&:disabled': {
      cursor: 'not-allowed',
      opacity: 0.5
    }
  }
})

export const commandInputIcon = style({
  width: '1rem',
  height: '1rem',
  flexShrink: 0,
  opacity: 0.5
})

export const commandList = style({
  maxHeight: '18rem',
  overflowX: 'hidden',
  overflowY: 'auto',
  scrollPaddingBlock: '0.25rem',
  outline: 'none'
})

globalStyle(`${commandList}`, {
  scrollbarWidth: 'none'
})

globalStyle(`${commandList}::-webkit-scrollbar`, {
  display: 'none'
})

export const commandEmpty = style({
  paddingTop: '1.5rem',
  paddingBottom: '1.5rem',
  fontSize: '0.875rem',
  textAlign: 'center'
})

export const commandGroup = style({
  overflow: 'hidden',
  padding: '0.25rem',
  color: themeVars.color.foreground
})

globalStyle(`${commandGroup} [cmdk-group-heading]`, {
  padding: '0.5rem 0.75rem',
  fontSize: '0.75rem',
  fontWeight: '500',
  color: themeVars.color.mutedForeground
})

export const commandSeparator = style({
  height: '1px',
  marginTop: '0.25rem',
  marginBottom: '0.25rem',
  background: alpha(themeVars.color.border, 50)
})

export const commandItem = style({
  position: 'relative',
  display: 'flex',
  cursor: 'default',
  userSelect: 'none',
  alignItems: 'center',
  gap: '0.5rem',
  borderRadius: themeVars.radius.lg,
  padding: '0.5rem 0.75rem',
  fontSize: '0.875rem',
  outline: 'none',
  selectors: {
    [`${commandDialogContent} &`]: {
      borderRadius: themeVars.radius['2xl']
    },
    '&[data-disabled="true"]': {
      pointerEvents: 'none',
      opacity: 0.5
    },
    '&[data-selected]': {
      background: themeVars.color.muted,
      color: themeVars.color.foreground
    }
  }
})

globalStyle(`${commandItem} svg`, {
  pointerEvents: 'none',
  flexShrink: 0
})

globalStyle(`${commandItem} svg:not([class*='size-'])`, {
  width: '1rem',
  height: '1rem'
})

globalStyle(`${commandItem}[data-selected] * svg`, {
  color: themeVars.color.foreground
})

export const commandItemCheck = style({
  marginLeft: 'auto',
  opacity: 0,
  selectors: {
    '[data-slot="command-item"]:has([data-slot="command-shortcut"]) &': {
      display: 'none'
    },
    '[data-slot="command-item"][data-checked] &': {
      opacity: 1
    }
  }
})

export const commandShortcut = style({
  marginLeft: 'auto',
  fontSize: '0.75rem',
  letterSpacing: '0.1em',
  color: themeVars.color.mutedForeground,
  selectors: {
    '[data-slot="command-item"][data-selected] &': {
      color: themeVars.color.foreground
    }
  }
})
