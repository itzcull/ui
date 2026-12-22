import { recipe } from '@vanilla-extract/recipes'
import { defaultsLayer } from '../../styles/layers.css.ts'

export const fieldsetRoot = recipe({
  base: {
    '@layer': {
      [defaultsLayer]: {
        // Supply the fieldset reset from the former preflight dependency without requiring Tailwind.
        border: 0,
        padding: 0,
        margin: 0,
        minWidth: 0,
        display: 'flex',
        flexDirection: 'column',
        gap: '1.5rem',
        selectors: { '&[hidden]': { display: 'none' } }
      }
    }
  }
})

export const fieldsetLegend = recipe({
  base: {
    '@layer': {
      [defaultsLayer]: {
        // Upstream renders a div: Root's gap supplies spacing, unlike a native legend.
        fontSize: '1rem',
        fontWeight: 500
      }
    }
  }
})
