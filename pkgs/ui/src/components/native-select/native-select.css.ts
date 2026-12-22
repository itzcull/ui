import { style } from '@vanilla-extract/css'
import { recipe } from '@vanilla-extract/recipes'
import { themeVars } from '../../styles/theme.css.ts'

const inputSoft = `color-mix(in srgb, ${themeVars.color.input} 30%, transparent)`
const inputSoftHover = `color-mix(in srgb, ${themeVars.color.input} 50%, transparent)`
const destructiveSoft = `color-mix(in srgb, ${themeVars.color.destructive} 20%, transparent)`
const destructiveSoftDark = `color-mix(in srgb, ${themeVars.color.destructive} 40%, transparent)`

export const nativeSelectWrapper = recipe({
  base: {
    position: 'relative',
    width: 'fit-content',
    selectors: {
      '&:has(select:disabled)': {
        opacity: 0.5
      }
    }
  },
  variants: {
    size: {
      default: {},
      sm: {}
    }
  },
  defaultVariants: {
    size: 'default'
  }
})

export const nativeSelect = recipe({
  base: {
    width: '100%',
    minWidth: 0,
    appearance: 'none',
    borderRadius: themeVars.radius['4xl'],
    border: `1px solid ${themeVars.color.input}`,
    backgroundColor: inputSoft,
    padding: '0.25rem 2rem 0.25rem 0.75rem',
    fontSize: '0.875rem',
    outline: 'none',
    userSelect: 'none',
    transitionProperty: 'background-color, border-color, color, box-shadow',
    transitionDuration: '150ms',
    selectors: {
      '&::placeholder': {
        color: themeVars.color.mutedForeground
      },
      '&::selection': {
        backgroundColor: themeVars.color.primary,
        color: themeVars.color.primaryForeground
      },
      '&:focus-visible': {
        borderColor: themeVars.color.ring,
        boxShadow: `0 0 0 3px color-mix(in srgb, ${themeVars.color.ring} 50%, transparent)`
      },
      '&:disabled': {
        pointerEvents: 'none',
        cursor: 'not-allowed'
      },
      '&[aria-invalid="true"]': {
        borderColor: themeVars.color.destructive,
        boxShadow: `0 0 0 3px ${destructiveSoft}`
      },
      '.dark &:hover': {
        backgroundColor: inputSoftHover
      },
      '.dark &[aria-invalid="true"]': {
        borderColor: `color-mix(in srgb, ${themeVars.color.destructive} 50%, transparent)`,
        boxShadow: `0 0 0 3px ${destructiveSoftDark}`
      }
    }
  },
  variants: {
    size: {
      default: {
        height: '2.25rem'
      },
      sm: {
        height: '2rem'
      }
    }
  },
  defaultVariants: {
    size: 'default'
  }
})

export const nativeSelectIcon = style({
  pointerEvents: 'none',
  position: 'absolute',
  top: '50%',
  right: '0.875rem',
  width: '1rem',
  height: '1rem',
  transform: 'translateY(-50%)',
  color: themeVars.color.mutedForeground,
  userSelect: 'none'
})

export const nativeSelectOption = style({
  backgroundColor: 'Canvas',
  color: 'CanvasText'
})

export const nativeSelectOptGroup = style({
  backgroundColor: 'Canvas',
  color: 'CanvasText'
})
