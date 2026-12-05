import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, test } from 'vitest'
import { defineButton } from './button.tsx'

describe('Button', () => {
  describe('API usage', () => {
    test('configured buttons render shared behavior and labeled content', () => {
      const { Button, ButtonLabel } = defineButton({
        button: { disabled: true, className: ({ disabled }) => disabled ? 'muted' : 'active' },
        label: { style: { fontWeight: 600 } }
      })

      const html = renderToStaticMarkup(createElement(Button, {}, createElement(ButtonLabel, {}, 'Save')))
      expect(html).toMatch(/<button\b[^>]*\sdisabled=""/)
      expect(html).toMatch(/class="muted"/)
      expect(html).toMatch(/<button\b[^>]*data-slot="button"/)
      expect(html).toMatch(/<span\b[^>]*style="font-weight:600"[^>]*>Save<\/span>/)
      expect(html).toMatch(/<span\b[^>]*data-slot="button-label"/)
      expect(html).toMatch(/<span\b[^>]*data-disabled=""/)
    })

    test('a focusable disabled button exposes disabled state to its label', () => {
      const { Button, ButtonLabel } = defineButton({ button: { focusableWhenDisabled: true } })
      const html = renderToStaticMarkup(
        createElement(Button, { disabled: true }, createElement(ButtonLabel, {}, 'Save'))
      )

      expect(html).toMatch(/<button\b[^>]*aria-disabled="true"/)
      expect(html).not.toMatch(/\sdisabled=/)
      expect(html).toMatch(/<span\b[^>]*data-disabled=""/)
    })

    test('overrides affect only the button that receives them', () => {
      const { Button } = defineButton({ button: { disabled: true, type: 'submit' } })

      const html = renderToStaticMarkup(createElement(Button, { disabled: false, type: 'reset' }, 'Reset'))
      expect(html).toMatch(/type="reset"/)
      expect(html).not.toMatch(/\sdisabled=/)

      const next = renderToStaticMarkup(createElement(Button, {}, 'Save'))
      expect(next).toMatch(/type="submit"/)
      expect(next).toMatch(/\sdisabled=""/)
    })
  })

  describe('styling application', () => {
    test('button parts have no library styles unless the consumer supplies them', () => {
      const { Button, ButtonLabel } = defineButton()
      const html = renderToStaticMarkup(createElement(Button, {}, createElement(ButtonLabel, {}, 'Save')))

      expect(html).not.toMatch(/ (class|style)=/)
      expect(html).toMatch(/<button\b[^>]*type="button"/)
    })

    test('instance styles replace factory styles on both parts', () => {
      const { Button, ButtonLabel } = defineButton({
        button: { className: 'factory-root', style: { color: 'red' } },
        label: { className: 'factory-label' }
      })
      const html = renderToStaticMarkup(createElement(
        Button,
        { className: 'local', style: { opacity: 1 } },
        createElement(ButtonLabel, { className: 'caption' }, 'Save')
      ))

      expect(html).toMatch(/<button\b[^>]*class="local"/)
      expect(html).toMatch(/style="opacity:1"/)
      expect(html).toMatch(/<span\b[^>]*class="caption"/)
      expect(html).not.toMatch(/factory-|color:red/)
    })
  })
})
