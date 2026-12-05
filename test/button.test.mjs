import assert from 'node:assert/strict'
import test from 'node:test'
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { defineButton } from '@cullenlabs/ui'

test('configured buttons render the shared behavior and labeled content', () => {
  const { Button, ButtonLabel } = defineButton({
    button: { disabled: true, className: ({ disabled }) => disabled ? 'muted' : 'active' },
    label: { style: { fontWeight: 600 } }
  })

  const html = renderToStaticMarkup(createElement(Button, {}, createElement(ButtonLabel, {}, 'Save')))
  assert.match(html, /<button\b[^>]*\sdisabled=""/)
  assert.match(html, /class="muted"/)
  assert.match(html, /<button\b[^>]*data-slot="button"/)
  assert.match(html, /<span\b[^>]*style="font-weight:600"[^>]*>Save<\/span>/)
  assert.match(html, /<span\b[^>]*data-slot="button-label"/)
  assert.match(html, /<span\b[^>]*data-disabled=""/)
})

test('a focusable disabled button still exposes disabled state to its label', () => {
  const { Button, ButtonLabel } = defineButton({ button: { focusableWhenDisabled: true } })
  const html = renderToStaticMarkup(createElement(Button, { disabled: true }, createElement(ButtonLabel, {}, 'Save')))

  assert.match(html, /<button\b[^>]*aria-disabled="true"/)
  assert.doesNotMatch(html, /\sdisabled=/)
  assert.match(html, /<span\b[^>]*data-disabled=""/)
})

test('overrides affect only the button that receives them', () => {
  const { Button } = defineButton({ button: { disabled: true, type: 'submit' } })

  const html = renderToStaticMarkup(createElement(Button, { disabled: false, type: 'reset' }, 'Reset'))
  assert.match(html, /type="reset"/)
  assert.doesNotMatch(html, /\sdisabled=/)

  const next = renderToStaticMarkup(createElement(Button, {}, 'Save'))
  assert.match(next, /type="submit"/)
  assert.match(next, /\sdisabled=""/)
})
