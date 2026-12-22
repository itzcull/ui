import { recipe } from '@vanilla-extract/recipes'
import { defaultsLayer } from '../../styles/layers.css.ts'
import { themeVars } from '../../styles/theme.css.ts'

export const separator = recipe({
  base: {
    '@layer': {
      [defaultsLayer]: {
        flexShrink: 0,
        backgroundColor: themeVars.color.border,
        selectors: {
          '&[data-orientation="horizontal"]': {
            width: '100%',
            height: '1px'
          },
          '&[data-orientation="vertical"]': {
            width: '1px',
            alignSelf: 'stretch'
          }
        }
      }
    }
  }
})
