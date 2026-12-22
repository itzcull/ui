import { globalStyle, style } from '@vanilla-extract/css'
import { recipe } from '@vanilla-extract/recipes'

import { themeVars } from '../../styles/theme.css.ts'

export const fieldSet = style({
  display: 'flex',
  flexDirection: 'column',
  gap: '1.5rem',
  selectors: {
    '&:has(> [data-slot="checkbox-group"])': {
      gap: '0.75rem'
    },
    '&:has(> [data-slot="radio-group"])': {
      gap: '0.75rem'
    }
  }
})

export const fieldLegend = recipe({
  base: {
    marginBottom: '0.75rem',
    fontWeight: 500
  },
  variants: {
    variant: {
      legend: {
        fontSize: '1rem'
      },
      label: {
        fontSize: '0.875rem'
      }
    }
  },
  defaultVariants: {
    variant: 'legend'
  }
})

export const fieldGroup = style({
  containerName: 'field-group',
  containerType: 'inline-size',
  display: 'flex',
  width: '100%',
  flexDirection: 'column',
  gap: '1.75rem',
  selectors: {
    '&[data-slot="checkbox-group"]': {
      gap: '0.75rem'
    }
  }
})

export const field = recipe({
  base: {
    display: 'flex',
    width: '100%',
    gap: '0.75rem',
    selectors: {
      '&[data-invalid="true"]': {
        color: themeVars.color.destructive
      }
    }
  },
  variants: {
    orientation: {
      vertical: {
        flexDirection: 'column'
      },
      horizontal: {
        flexDirection: 'row',
        alignItems: 'center'
      },
      responsive: {
        flexDirection: 'column',
        '@container': {
          'field-group (min-width: 48rem)': {
            flexDirection: 'row',
            alignItems: 'center'
          }
        }
      }
    }
  },
  defaultVariants: {
    orientation: 'vertical'
  }
})

export const fieldContent = style({
  display: 'flex',
  flex: 1,
  flexDirection: 'column',
  gap: '0.25rem',
  lineHeight: 1.375
})

export const fieldLabel = style({
  display: 'flex',
  width: 'fit-content',
  gap: '0.5rem',
  lineHeight: 1.375,
  selectors: {
    '[data-slot="field"][data-disabled="true"] &': {
      opacity: 0.5
    },
    '&:has(> [data-slot="field"])': {
      width: '100%',
      flexDirection: 'column',
      borderRadius: themeVars.radius.xl,
      border: `1px solid ${themeVars.color.border}`
    },
    '&:has([data-checked])': {
      borderColor: `color-mix(in oklab, ${themeVars.color.primary} 30%, ${themeVars.color.border})`,
      backgroundColor: `color-mix(in oklab, ${themeVars.color.primary} 5%, transparent)`
    },
    '.dark &:has([data-checked])': {
      borderColor: `color-mix(in oklab, ${themeVars.color.primary} 20%, ${themeVars.color.border})`,
      backgroundColor: `color-mix(in oklab, ${themeVars.color.primary} 10%, transparent)`
    }
  }
})

export const fieldTitle = style({
  display: 'flex',
  width: 'fit-content',
  alignItems: 'center',
  gap: '0.5rem',
  fontSize: '0.875rem',
  fontWeight: 500,
  selectors: {
    '[data-slot="field"][data-disabled="true"] &': {
      opacity: 0.5
    }
  }
})

export const fieldDescription = style({
  textAlign: 'left',
  fontSize: '0.875rem',
  lineHeight: 1.5,
  fontWeight: 400,
  color: themeVars.color.mutedForeground,
  selectors: {
    '[data-slot="field"][data-orientation="horizontal"] &': {
      textWrap: 'balance'
    },
    '[data-variant="legend"] + &': {
      marginTop: '-0.375rem'
    },
    '&:last-child': {
      marginTop: 0
    },
    '&:nth-last-child(2)': {
      marginTop: '-0.25rem'
    }
  }
})

export const fieldSeparator = style({
  position: 'relative',
  marginTop: '-0.5rem',
  marginBottom: '-0.5rem',
  height: '1.25rem',
  fontSize: '0.875rem',
  selectors: {
    '[data-slot="field-group"][data-variant="outline"] &': {
      marginBottom: '-0.5rem'
    }
  }
})

export const fieldSeparatorLine = style({
  position: 'absolute',
  inset: 0,
  top: '50%'
})

export const fieldSeparatorContent = style({
  position: 'relative',
  marginRight: 'auto',
  marginLeft: 'auto',
  display: 'block',
  width: 'fit-content',
  backgroundColor: themeVars.color.background,
  padding: '0 0.5rem',
  color: themeVars.color.mutedForeground
})

export const fieldError = style({
  fontSize: '0.875rem',
  fontWeight: 400,
  color: themeVars.color.destructive
})

export const fieldErrorList = style({
  marginLeft: '1rem',
  display: 'flex',
  listStyle: 'disc',
  flexDirection: 'column',
  gap: '0.25rem'
})

globalStyle(`${field.classNames.variants.orientation.vertical} > *`, {
  width: '100%'
})

globalStyle(`${field.classNames.variants.orientation.horizontal} > [data-slot="field-label"]`, {
  flex: '1 1 auto'
})

globalStyle(
  `${field.classNames.variants.orientation.horizontal}:has(> [data-slot="field-content"])`,
  {
    alignItems: 'flex-start'
  }
)

globalStyle(
  `${field.classNames.variants.orientation.horizontal}:has(> [data-slot="field-content"]) > [role="checkbox"]`,
  {
    marginTop: '1px'
  }
)

globalStyle(
  `${field.classNames.variants.orientation.horizontal}:has(> [data-slot="field-content"]) > [role="radio"]`,
  {
    marginTop: '1px'
  }
)

globalStyle(`${field.classNames.variants.orientation.responsive} > *`, {
  width: '100%'
})

globalStyle(`${fieldLabel} > [data-slot="field"]`, {
  padding: '1rem'
})

globalStyle(`${fieldDescription} > a`, {
  textDecoration: 'underline',
  textUnderlineOffset: '4px'
})

globalStyle(`${fieldDescription} > a:hover`, {
  color: themeVars.color.primary
})

globalStyle(`${fieldGroup} > [data-slot="field-group"]`, {
  gap: '1rem'
})
