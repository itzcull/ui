import { recipe } from '@vanilla-extract/recipes'
import { defaultsLayer } from '../../styles/layers.css.ts'

export const toggleGroup = recipe({
  base: {
    '@layer': {
      [defaultsLayer]: {
        display: 'flex',
        width: 'fit-content',
        flexDirection: 'row',
        alignItems: 'center',
        gap: 0,
        selectors: {
          '&[data-orientation="vertical"]': { flexDirection: 'column', alignItems: 'stretch' },
          '&[hidden]': { display: 'none' }
        }
      }
    }
  }
})
