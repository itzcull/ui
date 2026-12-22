import { recipe } from '@vanilla-extract/recipes'
import { defaultsLayer } from '../../styles/layers.css.ts'

export const checkboxGroup = recipe({
  base: {
    '@layer': {
      [defaultsLayer]: {
        display: 'flex',
        width: '100%',
        flexDirection: 'column',
        gap: '0.75rem',
        selectors: {
          '&[hidden]': { display: 'none' }
        }
      }
    }
  }
})
