import { recipe } from '@vanilla-extract/recipes'
import { defaultsLayer } from '../../styles/layers.css.ts'
import { themeVars } from '../../styles/theme.css.ts'

export const menubar = recipe({
  base: {
    '@layer': {
      [defaultsLayer]: {
        boxSizing: 'border-box',
        display: 'flex',
        height: '2.25rem',
        alignItems: 'center',
        borderRadius: themeVars.radius['4xl'],
        border: `1px solid ${themeVars.color.border}`,
        padding: '0.25rem',
        selectors: {
          '&[data-orientation="vertical"]': { flexDirection: 'column', height: 'auto' },
          '&[hidden]': { display: 'none' }
        }
      }
    }
  }
})
