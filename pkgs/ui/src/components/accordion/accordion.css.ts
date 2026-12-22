import { keyframes } from '@vanilla-extract/css'
import { recipe } from '@vanilla-extract/recipes'
import { baseUiVars } from '../../styles/base-ui.css.ts'
import { defaultsLayer } from '../../styles/layers.css.ts'
import { themeVars } from '../../styles/theme.css.ts'

const accordionDown = keyframes({
  from: { height: 0 },
  to: { height: baseUiVars.accordion.panelHeight }
})
const accordionUp = keyframes({
  from: { height: baseUiVars.accordion.panelHeight },
  to: { height: 0 }
})

export const accordionRoot = recipe({
  base: {
    '@layer': {
      [defaultsLayer]: {
        display: 'flex',
        width: '100%',
        flexDirection: 'column',
        overflow: 'hidden',
        borderRadius: themeVars.radius['2xl'],
        border: `1px solid ${themeVars.color.border}`
      }
    }
  }
})

export const accordionItem = recipe({
  base: {
    '@layer': {
      [defaultsLayer]: {
        selectors: {
          '&:not(:last-child)': { borderBottom: `1px solid ${themeVars.color.border}` },
          '&[data-open]': {
            backgroundColor: `color-mix(in oklab, ${themeVars.color.muted} 50%, transparent)`
          }
        }
      }
    }
  }
})

export const accordionHeader = recipe({
  base: { '@layer': { [defaultsLayer]: { display: 'flex' } } }
})

export const accordionTrigger = recipe({
  base: {
    '@layer': {
      [defaultsLayer]: {
        position: 'relative',
        display: 'flex',
        flex: 1,
        alignItems: 'flex-start',
        justifyContent: 'space-between',
        gap: '1.5rem',
        appearance: 'none',
        border: '1px solid transparent',
        backgroundColor: 'transparent',
        color: themeVars.color.foreground,
        cursor: 'pointer',
        fontFamily: 'inherit',
        padding: '1rem',
        textAlign: 'left',
        fontSize: '0.875rem',
        fontWeight: 500,
        outline: 'none',
        transition: 'background-color 150ms ease, border-color 150ms ease, box-shadow 150ms ease',
        selectors: {
          '&:focus-visible': {
            borderColor: themeVars.color.ring,
            boxShadow: `0 0 0 3px color-mix(in oklab, ${themeVars.color.ring} 50%, transparent)`
          },
          '&:hover': { textDecoration: 'underline' },
          '&[data-disabled]': { pointerEvents: 'none', opacity: 0.5 }
        }
      }
    }
  }
})

export const accordionPanel = recipe({
  base: {
    '@layer': {
      [defaultsLayer]: {
        overflow: 'hidden',
        paddingInline: '1rem',
        fontSize: '0.875rem',
        selectors: {
          '&[data-open]': { animation: `${accordionDown} 200ms ease-out` },
          '&[data-closed]': { animation: `${accordionUp} 200ms ease-out` }
        },
        '@media': {
          '(prefers-reduced-motion: reduce)': {
            selectors: { '&[data-open], &[data-closed]': { animationDuration: '0.01ms' } }
          }
        }
      }
    }
  }
})
