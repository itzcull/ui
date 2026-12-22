import { recipe } from '@vanilla-extract/recipes'
import { defaultsLayer, recipeLayer } from '../../styles/layers.css.ts'
import { buttonVariants } from '../button/button.css.ts'
import { input } from '../input/input.css.ts'
import { separator } from '../separator/separator.css.ts'

const nativePresentation = {
  '@layer': {
    [defaultsLayer]: { selectors: { '&[hidden]': { display: 'none' } } },
    [recipeLayer]: {
      '@media': { '(prefers-reduced-motion: reduce)': { transition: 'none' } }
    }
  }
} as const

// Layout follows ButtonGroup, without joined-child styling.
export const toolbarLayout = recipe({
  base: [
    {
      '@layer': {
        [defaultsLayer]: {
          display: 'flex',
          width: 'fit-content',
          alignItems: 'stretch',
          gap: '0.5rem',
          selectors: { '&[data-orientation="vertical"]': { flexDirection: 'column' } }
        }
      }
    },
    nativePresentation
  ]
})
export const toolbarButton = recipe({
  base: [buttonVariants({ variant: 'outline' }), nativePresentation]
})
export const toolbarLink = recipe({
  base: [buttonVariants({ variant: 'link' }), nativePresentation]
})
export const toolbarInput = recipe({ base: [input(), nativePresentation] })
export const toolbarSeparator = recipe({ base: [separator(), nativePresentation] })
