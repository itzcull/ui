import { style } from '@vanilla-extract/css'
import { recipe } from '@vanilla-extract/recipes'
import { defaultsLayer } from '../../styles/layers.css.ts'

export const radioGroup = recipe({
  base: {
    '@layer': {
      [defaultsLayer]: {
        display: 'grid',
        width: '100%',
        gap: '0.75rem',
        selectors: {
          '&[hidden]': { display: 'none' }
        }
      }
    }
  }
})

export const radioGroupDot = style({
  position: 'absolute',
  top: '50%',
  left: '50%',
  width: '0.5rem',
  height: '0.5rem',
  borderRadius: '9999px',
  backgroundColor: 'currentColor',
  transform: 'translate(-50%, -50%)'
})
