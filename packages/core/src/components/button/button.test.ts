import { expect, test } from 'vitest'
import { buttonAttributes } from './button.ts'

test('disabled buttons expose native disabled state to every slot', () => {
  const attributes = buttonAttributes('button', {
    disabled: true,
    focusableWhenDisabled: false
  })

  expect(attributes.root).toMatchObject({
    disabled: '',
    'data-disabled': ''
  })
  expect(attributes.root['aria-disabled']).toBeUndefined()
  expect(attributes.label).toMatchObject({ 'data-disabled': '' })
})

test('focusable disabled buttons expose accessible disabled state', () => {
  const attributes = buttonAttributes('button', {
    disabled: true,
    focusableWhenDisabled: true
  })

  expect(attributes.root).toMatchObject({
    'aria-disabled': 'true',
    'data-disabled': ''
  })
  expect(attributes.root.disabled).toBeUndefined()
  expect(attributes.label).toMatchObject({ 'data-disabled': '' })
})
