import { recipe } from '@vanilla-extract/recipes'
import { defaultsLayer, recipeLayer } from '../../styles/layers.css.ts'
import { input } from '../input/input.css.ts'
import { buttonVariants } from '../button/button.css.ts'

// Numeric entry uses the canonical Input and outline Button presentation, not a new variant API.
const nativePresentation = {
  '@layer': {
    [defaultsLayer]: {
      selectors: { '&[hidden]': { display: 'none' } }
    },
    [recipeLayer]: {
      '@media': { '(prefers-reduced-motion: reduce)': { transition: 'none' } }
    }
  }
} as const

export const numberFieldInput = recipe({ base: [input(), nativePresentation] })
export const numberFieldStep = recipe({
  base: [buttonVariants({ variant: 'outline' }), nativePresentation]
})
