import { globalStyle } from '@vanilla-extract/css'
import { recipe } from '@vanilla-extract/recipes'
import { defaultsLayer } from '../../styles/layers.css.ts'
import { themeVars } from '../../styles/theme.css.ts'

export const fieldRoot = recipe({
  base: {
    '@layer': {
      [defaultsLayer]: {
        display: 'flex',
        width: '100%',
        gap: '0.75rem',
        selectors: {
          '&[data-invalid]': { color: themeVars.color.destructive },
          '&[hidden]': { display: 'none' }
        }
      }
    }
  },
  variants: {
    orientation: {
      vertical: { '@layer': { [defaultsLayer]: { flexDirection: 'column' } } },
      horizontal: { '@layer': { [defaultsLayer]: { flexDirection: 'row', alignItems: 'center' } } },
      responsive: {
        '@layer': {
          [defaultsLayer]: {
            flexDirection: 'column',
            '@container': {
              'field-group (min-width: 48rem)': { flexDirection: 'row', alignItems: 'center' }
            }
          }
        }
      }
    }
  },
  defaultVariants: { orientation: 'vertical' }
})

export const fieldLabel = recipe({
  base: {
    '@layer': {
      [defaultsLayer]: {
        display: 'flex',
        alignItems: 'center',
        width: 'fit-content',
        gap: '0.5rem',
        fontSize: '0.875rem',
        fontWeight: 500,
        lineHeight: 1.375,
        userSelect: 'none',
        selectors: {
          '&[data-disabled]': { opacity: 0.5 },
          '&[hidden]': { display: 'none' }
        }
      }
    }
  }
})

export const fieldDescription = recipe({
  base: {
    '@layer': {
      [defaultsLayer]: {
        textAlign: 'left',
        fontSize: '0.875rem',
        lineHeight: 1.5,
        fontWeight: 400,
        color: themeVars.color.mutedForeground
      }
    }
  }
})

export const fieldError = recipe({
  base: {
    '@layer': {
      [defaultsLayer]: {
        fontSize: '0.875rem',
        fontWeight: 400,
        color: themeVars.color.destructive
      }
    }
  }
})

// Only owned direct parts participate; nested Roots keep their own orientation.
globalStyle(`${fieldRoot.classNames.variants.orientation.vertical} > ${fieldLabel()}`, {
  '@layer': { [defaultsLayer]: { width: '100%' } }
})
globalStyle(`${fieldRoot.classNames.variants.orientation.horizontal} > ${fieldLabel()}`, {
  '@layer': { [defaultsLayer]: { flex: '1 1 auto' } }
})
globalStyle(`${fieldRoot.classNames.variants.orientation.horizontal} > ${fieldDescription()}`, {
  '@layer': { [defaultsLayer]: { textWrap: 'balance' } }
})
