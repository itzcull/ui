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
  assert.match(html, /<span style="font-weight:600">Save<\/span>/)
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
