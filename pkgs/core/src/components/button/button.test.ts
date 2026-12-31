import { expect, test } from 'vite-plus/test'
import { buttonAttributes } from './button.ts'
import { prepareButtonRecipe } from './button-styles.ts'

test('a slot combines base and selected rules in variant declaration order', () => {
  const recipe = prepareButtonRecipe({
    kind: ['ghost', 'primary'],
    colour: ['blue', 'red'],
    config: { colour: 'red' },
    styles: {
      root: {
        base: { className: 'button', style: { opacity: 1, padding: 4 } },
        colour: { red: { className: 'danger', style: { opacity: 0.5 } } },
        kind: { ghost: { className: 'outline', style: { opacity: 0.8 } } }
      }
    }
  })

  expect(recipe.resolve({}, false).root).toEqual({
    className: 'button outline danger',
    style: { opacity: 0.5, padding: 4 }
  })
  expect(recipe.resolve({ kind: 'primary', colour: 'blue' }, false).root).toEqual({
    className: 'button',
    style: { opacity: 1, padding: 4 }
  })
})

test('base cannot be declared as a Button variant', () => {
  // @ts-expect-error Exercise the same invalid definition a JavaScript consumer could supply.
  expect(() => prepareButtonRecipe({ base: ['ghost'] })).toThrow(
    'Reserved Button variant name: base'
  )
})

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
