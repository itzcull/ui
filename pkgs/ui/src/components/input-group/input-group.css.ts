import { globalStyle, style } from '@vanilla-extract/css'
import { recipe } from '@vanilla-extract/recipes'

import { themeVars } from '../../styles/theme.css.ts'

export const inputGroup = style({
  position: 'relative',
  display: 'flex',
  height: '2.25rem',
  width: '100%',
  minWidth: 0,
  alignItems: 'center',
  borderRadius: themeVars.radius['4xl'],
  border: `1px solid ${themeVars.color.input}`,
  backgroundColor: `color-mix(in oklab, ${themeVars.color.input} 30%, transparent)`,
  transition: 'background-color 150ms ease, border-color 150ms ease, box-shadow 150ms ease',
  outline: 'none',
  selectors: {
    '[data-slot="combobox-content"] &:focus-within': {
      borderColor: 'inherit',
      boxShadow: 'none'
    },
    '&:has([data-align="block-end"])': {
      height: 'auto',
      flexDirection: 'column',
      borderRadius: themeVars.radius['2xl']
    },
    '&:has([data-align="block-start"])': {
      height: 'auto',
      flexDirection: 'column',
      borderRadius: themeVars.radius['2xl']
    },
    '&:has([data-slot="input-group-control"]:focus-visible)': {
      borderColor: themeVars.color.ring,
      boxShadow: `0 0 0 3px color-mix(in oklab, ${themeVars.color.ring} 50%, transparent)`
    },
    '&:has([data-slot][aria-invalid="true"])': {
      borderColor: themeVars.color.destructive,
      boxShadow: `0 0 0 3px color-mix(in oklab, ${themeVars.color.destructive} 20%, transparent)`
    },
    '.dark &:has([data-slot][aria-invalid="true"])': {
      boxShadow: `0 0 0 3px color-mix(in oklab, ${themeVars.color.destructive} 40%, transparent)`
    },
    '&:has(textarea)': {
      height: 'auto',
      borderRadius: themeVars.radius.xl
    },
    '&:has(> textarea)': {
      height: 'auto'
    }
  }
})

globalStyle(`${inputGroup}:has(> [data-align="block-end"]) > input`, {
  paddingTop: '0.75rem'
})

globalStyle(`${inputGroup}:has(> [data-align="block-start"]) > input`, {
  paddingBottom: '0.75rem'
})

globalStyle(`${inputGroup}:has(> [data-align="inline-end"]) > input`, {
  paddingRight: '0.375rem'
})

globalStyle(`${inputGroup}:has(> [data-align="inline-start"]) > input`, {
  paddingLeft: '0.375rem'
})

export const inputGroupAddon = recipe({
  base: {
    display: 'flex',
    height: 'auto',
    cursor: 'text',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '0.5rem',
    paddingTop: '0.5rem',
    paddingBottom: '0.5rem',
    fontSize: '0.875rem',
    fontWeight: 500,
    color: themeVars.color.mutedForeground,
    userSelect: 'none',
    selectors: {
      [`${inputGroup}[data-disabled="true"] &`]: {
        opacity: 0.5
      }
    }
  },
  variants: {
    align: {
      'inline-start': {
        order: -1,
        paddingLeft: '0.75rem'
      },
      'inline-end': {
        order: 1,
        paddingRight: '0.75rem'
      },
      'block-start': {
        order: -1,
        width: '100%',
        justifyContent: 'flex-start',
        paddingRight: '0.75rem',
        paddingLeft: '0.75rem',
        paddingTop: '0.75rem'
      },
      'block-end': {
        order: 1,
        width: '100%',
        justifyContent: 'flex-start',
        paddingRight: '0.75rem',
        paddingBottom: '0.75rem',
        paddingLeft: '0.75rem'
      }
    }
  },
  defaultVariants: {
    align: 'inline-start'
  }
})

export const inputGroupButton = recipe({
  base: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem',
    borderRadius: themeVars.radius['4xl'],
    fontSize: '0.875rem',
    boxShadow: 'none'
  },
  variants: {
    size: {
      xs: {
        height: '1.5rem',
        gap: '0.25rem',
        paddingRight: '0.375rem',
        paddingLeft: '0.375rem'
      },
      sm: {},
      'icon-xs': {
        width: '1.5rem',
        height: '1.5rem',
        padding: 0
      },
      'icon-sm': {
        width: '2rem',
        height: '2rem',
        padding: 0
      }
    }
  },
  defaultVariants: {
    size: 'xs'
  }
})

export const inputGroupText = style({
  display: 'flex',
  alignItems: 'center',
  gap: '0.5rem',
  fontSize: '0.875rem',
  color: themeVars.color.mutedForeground
})

export const inputGroupInput = style({
  flex: 1,
  border: 0,
  borderRadius: 0,
  background: 'transparent',
  boxShadow: 'none',
  selectors: {
    '&:focus-visible': {
      boxShadow: 'none'
    },
    '&[aria-invalid="true"]': {
      boxShadow: 'none'
    },
    '.dark &': {
      background: 'transparent'
    }
  }
})

export const inputGroupTextarea = style({
  flex: 1,
  resize: 'none',
  border: 0,
  borderRadius: 0,
  background: 'transparent',
  paddingTop: '0.5rem',
  paddingBottom: '0.5rem',
  boxShadow: 'none',
  selectors: {
    '&:focus-visible': {
      boxShadow: 'none'
    },
    '&[aria-invalid="true"]': {
      boxShadow: 'none'
    },
    '.dark &': {
      background: 'transparent'
    }
  }
})

globalStyle(`${inputGroupAddon.classNames.base} [data-slot="kbd"]`, {
  borderRadius: themeVars.radius['4xl'],
  backgroundColor: `color-mix(in oklab, ${themeVars.color.mutedForeground} 10%, transparent)`,
  paddingRight: '0.375rem',
  paddingLeft: '0.375rem'
})

globalStyle(`${inputGroupAddon.classNames.base} > svg:not([class*="size-"])`, {
  width: '1rem',
  height: '1rem'
})

globalStyle(`${inputGroupAddon.classNames.variants.align['inline-start']}:has(> button)`, {
  marginLeft: '-0.25rem'
})

globalStyle(`${inputGroupAddon.classNames.variants.align['inline-start']}:has(> kbd)`, {
  marginLeft: '-0.15rem'
})

globalStyle(`${inputGroupAddon.classNames.variants.align['inline-end']}:has(> button)`, {
  marginRight: '-0.25rem'
})

globalStyle(`${inputGroupAddon.classNames.variants.align['inline-end']}:has(> kbd)`, {
  marginRight: '-0.15rem'
})

globalStyle(`${inputGroupAddon.classNames.variants.align['block-start']}:has(> input)`, {
  paddingTop: '0.75rem'
})

globalStyle(`${inputGroupAddon.classNames.variants.align['block-start']} .border-b`, {
  paddingBottom: '0.75rem'
})

globalStyle(`${inputGroupAddon.classNames.variants.align['block-end']}:has(> input)`, {
  paddingBottom: '0.75rem'
})

globalStyle(`${inputGroupAddon.classNames.variants.align['block-end']} .border-t`, {
  paddingTop: '0.75rem'
})

globalStyle(`${inputGroupButton.classNames.variants.size.xs} > svg:not([class*="size-"])`, {
  width: '0.875rem',
  height: '0.875rem'
})

globalStyle(`${inputGroupButton.classNames.variants.size['icon-xs']}:has(> svg)`, {
  padding: 0
})

globalStyle(`${inputGroupButton.classNames.variants.size['icon-sm']}:has(> svg)`, {
  padding: 0
})

globalStyle(`${inputGroupText} svg`, {
  pointerEvents: 'none'
})

globalStyle(`${inputGroupText} svg:not([class*="size-"])`, {
  width: '1rem',
  height: '1rem'
})
