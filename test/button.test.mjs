import assert from 'node:assert/strict'
import test from 'node:test'
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { defineButton } from '@cullenlabs/ui/react'

test('button parts have no library styles unless the consumer supplies them', () => {
  const { Button, ButtonLabel } = defineButton()
  const html = renderToStaticMarkup(createElement(Button, {}, createElement(ButtonLabel, {}, 'Save')))

  assert.doesNotMatch(html, / (class|style)=/)
  assert.match(html, /<button\b[^>]*type="button"/)
})

test('instance styles replace factory styles on both parts', () => {
  const { Button, ButtonLabel } = defineButton({
    button: { className: 'factory-root', style: { color: 'red' } },
    label: { className: 'factory-label' }
  })
  const html = renderToStaticMarkup(createElement(Button, { className: 'local', style: { opacity: 1 } },
    createElement(ButtonLabel, { className: 'caption' }, 'Save')))

  assert.match(html, /<button\b[^>]*class="local"/)
  assert.match(html, /style="opacity:1"/)
  assert.match(html, /<span\b[^>]*class="caption"/)
  assert.doesNotMatch(html, /factory-|color:red/)
})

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
