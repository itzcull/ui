import { globalStyle, style } from '@vanilla-extract/css'
import { recipe } from '@vanilla-extract/recipes'
import { themeVars } from '../../styles/theme.css.ts'
import { buttonVariants } from '../button/button.tsx'

const mdUp = 'screen and (min-width: 48rem)'

export const root = style({
  vars: {
    '--cell-radius': themeVars.radius['4xl'],
    '--cell-size': '2rem'
  },
  backgroundColor: themeVars.color.background,
  padding: '0.75rem',
  selectors: {
    '[data-slot="card-content"] &': {
      backgroundColor: 'transparent'
    },
    '[data-slot="popover-content"] &': {
      backgroundColor: 'transparent'
    }
  }
})

export const dayPickerRoot = style({
  width: 'fit-content'
})

export const months = style({
  position: 'relative',
  display: 'flex',
  flexDirection: 'column',
  gap: '1rem',
  '@media': {
    [mdUp]: {
      flexDirection: 'row'
    }
  }
})

export const month = style({
  display: 'flex',
  width: '100%',
  flexDirection: 'column',
  gap: '1rem'
})

export const nav = style({
  position: 'absolute',
  top: 0,
  right: 0,
  left: 0,
  display: 'flex',
  width: '100%',
  alignItems: 'center',
  justifyContent: 'space-between',
  gap: '0.25rem'
})

export const buttonPrevious = style([
  {
    width: 'var(--cell-size)',
    height: 'var(--cell-size)',
    padding: 0,
    userSelect: 'none',
    selectors: {
      '&[aria-disabled="true"]': {
        opacity: 0.5
      }
    }
  }
])

export const buttonNext = style([
  {
    width: 'var(--cell-size)',
    height: 'var(--cell-size)',
    padding: 0,
    userSelect: 'none',
    selectors: {
      '&[aria-disabled="true"]': {
        opacity: 0.5
      }
    }
  }
])

export const monthCaption = style({
  display: 'flex',
  width: '100%',
  height: 'var(--cell-size)',
  alignItems: 'center',
  justifyContent: 'center',
  paddingLeft: 'var(--cell-size)',
  paddingRight: 'var(--cell-size)'
})

export const dropdowns = style({
  display: 'flex',
  width: '100%',
  height: 'var(--cell-size)',
  alignItems: 'center',
  justifyContent: 'center',
  gap: '0.375rem',
  fontSize: '0.875rem',
  fontWeight: 500
})

export const dropdownRoot = style({
  position: 'relative',
  borderRadius: 'var(--cell-radius)'
})

export const dropdown = style({
  position: 'absolute',
  inset: 0,
  backgroundColor: themeVars.color.popover,
  opacity: 0
})

export const captionLabel = recipe({
  base: {
    fontSize: '0.875rem',
    fontWeight: 500,
    userSelect: 'none'
  },
  variants: {
    layout: {
      label: {},
      dropdown: {
        display: 'flex',
        alignItems: 'center',
        gap: '0.25rem',
        borderRadius: 'var(--cell-radius)'
      }
    }
  },
  defaultVariants: {
    layout: 'label'
  }
})

export const table = style({
  width: '100%',
  borderCollapse: 'collapse'
})

export const weekdays = style({
  display: 'flex'
})

export const weekday = style({
  flex: 1,
  borderRadius: 'var(--cell-radius)',
  color: themeVars.color.mutedForeground,
  fontSize: '0.8rem',
  fontWeight: 400,
  userSelect: 'none'
})

export const week = style({
  display: 'flex',
  width: '100%',
  marginTop: '0.5rem'
})

export const weekNumberHeader = style({
  width: 'var(--cell-size)',
  userSelect: 'none'
})

export const weekNumber = style({
  color: themeVars.color.mutedForeground,
  fontSize: '0.8rem',
  userSelect: 'none'
})

export const day = recipe({
  base: {
    position: 'relative',
    width: '100%',
    height: '100%',
    padding: 0,
    borderRadius: 'var(--cell-radius)',
    textAlign: 'center',
    userSelect: 'none',
    aspectRatio: '1 / 1'
  },
  variants: {
    showWeekNumber: {
      true: {},
      false: {}
    }
  },
  defaultVariants: {
    showWeekNumber: false
  }
})

export const rangeStart = style({
  position: 'relative',
  zIndex: 0,
  isolation: 'isolate',
  borderTopLeftRadius: 'var(--cell-radius)',
  borderBottomLeftRadius: 'var(--cell-radius)',
  backgroundColor: themeVars.color.muted,
  selectors: {
    '&::after': {
      content: '',
      position: 'absolute',
      top: 0,
      right: 0,
      bottom: 0,
      width: '1rem',
      backgroundColor: themeVars.color.muted
    }
  }
})

export const rangeMiddle = style({
  borderRadius: 0
})

export const rangeEnd = style({
  position: 'relative',
  zIndex: 0,
  isolation: 'isolate',
  borderTopRightRadius: 'var(--cell-radius)',
  borderBottomRightRadius: 'var(--cell-radius)',
  backgroundColor: themeVars.color.muted,
  selectors: {
    '&::after': {
      content: '',
      position: 'absolute',
      top: 0,
      left: 0,
      bottom: 0,
      width: '1rem',
      backgroundColor: themeVars.color.muted
    }
  }
})

export const today = style({
  borderRadius: 'var(--cell-radius)',
  backgroundColor: themeVars.color.muted,
  color: themeVars.color.foreground,
  selectors: {
    '&[data-selected="true"]': {
      borderRadius: 0
    }
  }
})

export const outside = style({
  color: themeVars.color.mutedForeground,
  selectors: {
    '&[aria-selected="true"]': {
      color: themeVars.color.mutedForeground
    }
  }
})

export const disabled = style({
  color: themeVars.color.mutedForeground,
  opacity: 0.5
})

export const hidden = style({
  visibility: 'hidden'
})

export const navButton = recipe({
  base: [buttonPrevious],
  variants: {
    variant: {
      default: buttonVariants({ variant: 'default' }),
      outline: buttonVariants({ variant: 'outline' }),
      secondary: buttonVariants({ variant: 'secondary' }),
      ghost: buttonVariants({ variant: 'ghost' }),
      destructive: buttonVariants({ variant: 'destructive' }),
      link: buttonVariants({ variant: 'link' })
    }
  },
  defaultVariants: {
    variant: 'ghost'
  }
})

export const chevron = style({
  width: '1rem',
  height: '1rem'
})

export const weekNumberCell = style({
  display: 'flex',
  width: 'var(--cell-size)',
  height: 'var(--cell-size)',
  alignItems: 'center',
  justifyContent: 'center',
  textAlign: 'center'
})

export const dayButton = style([
  buttonVariants({ variant: 'ghost', size: 'icon' }),
  {
    position: 'relative',
    zIndex: 10,
    isolation: 'isolate',
    display: 'flex',
    width: '100%',
    height: 'auto',
    minWidth: 'var(--cell-size)',
    flexDirection: 'column',
    gap: '0.25rem',
    borderWidth: 0,
    borderRadius: 0,
    fontWeight: 400,
    lineHeight: 1,
    aspectRatio: '1 / 1',
    selectors: {
      '[data-focused="true"] &': {
        position: 'relative',
        zIndex: 10,
        borderColor: themeVars.color.ring,
        boxShadow: `0 0 0 3px color-mix(in oklab, ${themeVars.color.ring} 50%, transparent)`
      },
      '&[data-range-end="true"]': {
        borderRadius: 'var(--cell-radius)',
        borderTopRightRadius: 'var(--cell-radius)',
        borderBottomRightRadius: 'var(--cell-radius)',
        backgroundColor: themeVars.color.primary,
        color: themeVars.color.primaryForeground
      },
      '&[data-range-middle="true"]': {
        borderRadius: 0,
        backgroundColor: themeVars.color.muted,
        color: themeVars.color.foreground
      },
      '&[data-range-start="true"]': {
        borderRadius: 'var(--cell-radius)',
        borderTopLeftRadius: 'var(--cell-radius)',
        borderBottomLeftRadius: 'var(--cell-radius)',
        backgroundColor: themeVars.color.primary,
        color: themeVars.color.primaryForeground
      },
      '&[data-selected-single="true"]': {
        backgroundColor: themeVars.color.primary,
        color: themeVars.color.primaryForeground
      },
      '.dark &:hover': {
        color: themeVars.color.foreground
      }
    }
  }
])

globalStyle(`[dir="rtl"] ${root} .rdp-button_next > svg`, {
  transform: 'rotate(180deg)'
})

globalStyle(`[dir="rtl"] ${root} .rdp-button_previous > svg`, {
  transform: 'rotate(180deg)'
})

globalStyle(`${captionLabel.classNames.variants.layout.dropdown} > svg`, {
  width: '0.875rem',
  height: '0.875rem',
  color: themeVars.color.mutedForeground
})

globalStyle(`${day.classNames.base}:last-child[data-selected="true"] button`, {
  borderTopRightRadius: 'var(--cell-radius)',
  borderBottomRightRadius: 'var(--cell-radius)'
})

globalStyle(
  `${day.classNames.variants.showWeekNumber.true}:nth-child(2)[data-selected="true"] button`,
  {
    borderTopLeftRadius: 'var(--cell-radius)',
    borderBottomLeftRadius: 'var(--cell-radius)'
  }
)

globalStyle(
  `${day.classNames.variants.showWeekNumber.false}:first-child[data-selected="true"] button`,
  {
    borderTopLeftRadius: 'var(--cell-radius)',
    borderBottomLeftRadius: 'var(--cell-radius)'
  }
)

globalStyle(`${dayButton} > span`, {
  fontSize: '0.75rem',
  opacity: 0.7
})

export const classNames = {
  root: dayPickerRoot,
  months,
  month,
  nav,
  button_previous: buttonPrevious,
  button_next: buttonNext,
  month_caption: monthCaption,
  dropdowns,
  dropdown_root: dropdownRoot,
  dropdown,
  table,
  weekdays,
  weekday,
  week,
  week_number_header: weekNumberHeader,
  week_number: weekNumber,
  range_start: rangeStart,
  range_middle: rangeMiddle,
  range_end: rangeEnd,
  today,
  outside,
  disabled,
  hidden
} as const
