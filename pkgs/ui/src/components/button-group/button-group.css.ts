import { globalStyle, style } from '@vanilla-extract/css'
import { recipe } from '@vanilla-extract/recipes'
import { themeVars } from '../../styles/theme.css.ts'

export const buttonGroupVariants = recipe({
  base: {
    display: 'flex',
    width: 'fit-content',
    alignItems: 'stretch',
    selectors: {
      '&:has(> [data-slot="button-group"])': {
        gap: '0.5rem'
      }
    }
  },
  variants: {
    orientation: {
      horizontal: {
        selectors: {}
      },
      vertical: {
        flexDirection: 'column',
        selectors: {}
      }
    }
  },
  defaultVariants: {
    orientation: 'horizontal'
  }
})

export const root = buttonGroupVariants

globalStyle(
  `${buttonGroupVariants.classNames.base}:has(select[aria-hidden="true"]:last-child) > [data-slot="select-trigger"]:last-of-type`,
  {
    borderTopRightRadius: themeVars.radius['4xl'],
    borderBottomRightRadius: themeVars.radius['4xl']
  }
)

export const text = style({
  display: 'flex',
  alignItems: 'center',
  gap: '0.5rem',
  border: `1px solid ${themeVars.color.border}`,
  borderRadius: themeVars.radius['4xl'],
  backgroundColor: themeVars.color.muted,
  paddingLeft: '0.625rem',
  paddingRight: '0.625rem',
  fontSize: '0.875rem',
  fontWeight: 500
})

export const separator = style({
  position: 'relative',
  alignSelf: 'stretch',
  backgroundColor: themeVars.color.input,
  selectors: {
    '&[data-orientation="horizontal"], &[data-horizontal]': {
      width: 'auto',
      marginLeft: '1px',
      marginRight: '1px'
    },
    '&[data-orientation="vertical"], &[data-vertical]': {
      height: 'auto',
      marginTop: '1px',
      marginBottom: '1px'
    }
  }
})

globalStyle(`${buttonGroupVariants.classNames.base} > *:focus-visible`, {
  position: 'relative',
  zIndex: 10
})

globalStyle(
  `${buttonGroupVariants.classNames.base} > [data-slot="select-trigger"]:not([class*="w-"])`,
  {
    width: 'fit-content'
  }
)

globalStyle(`${buttonGroupVariants.classNames.base} > input`, {
  flex: 1
})

globalStyle(
  `${buttonGroupVariants.classNames.variants.orientation.horizontal} > :is([data-slot], input, button, [role="button"])`,
  {
    borderTopRightRadius: 0,
    borderBottomRightRadius: 0
  }
)

globalStyle(
  `${buttonGroupVariants.classNames.variants.orientation.horizontal} > :is([data-slot], input, button, [role="button"]):not(:has(~ :is([data-slot], input, button, [role="button"])))`,
  {
    borderTopRightRadius: themeVars.radius['4xl'],
    borderBottomRightRadius: themeVars.radius['4xl']
  }
)

globalStyle(
  `${buttonGroupVariants.classNames.variants.orientation.horizontal} > :is([data-slot], input, button, [role="button"]) + :is([data-slot], input, button, [role="button"])`,
  {
    borderTopLeftRadius: 0,
    borderBottomLeftRadius: 0,
    borderLeftWidth: 0
  }
)

globalStyle(
  `${buttonGroupVariants.classNames.variants.orientation.vertical} > :is([data-slot], input, button, [role="button"])`,
  {
    borderBottomLeftRadius: 0,
    borderBottomRightRadius: 0
  }
)

globalStyle(
  `${buttonGroupVariants.classNames.variants.orientation.vertical} > :is([data-slot], input, button, [role="button"]):not(:has(~ :is([data-slot], input, button, [role="button"])))`,
  {
    borderBottomLeftRadius: themeVars.radius['4xl'],
    borderBottomRightRadius: themeVars.radius['4xl']
  }
)

globalStyle(
  `${buttonGroupVariants.classNames.variants.orientation.vertical} > :is([data-slot], input, button, [role="button"]) + :is([data-slot], input, button, [role="button"])`,
  {
    borderTopLeftRadius: 0,
    borderTopRightRadius: 0,
    borderTopWidth: 0
  }
)

globalStyle(`${text} svg`, {
  pointerEvents: 'none'
})

globalStyle(`${text} svg:not([class*="size-"])`, {
  width: '1rem',
  height: '1rem'
})
