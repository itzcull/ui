import { Radio } from '@base-ui/react/radio'
import * as Public from '@cullenlabs/ui/radio-group'
import { RadioGroup } from '@cullenlabs/ui/radio-group'
import '@cullenlabs/ui/styles.css'
import { render } from 'vitest-browser-react'

// The public Group with real installed Radio children is the consumer boundary, not a private recipe.
it('lays out explicit choices at full container width with a 12px grid gap', async () => {
  expect(Object.keys(Public)).toEqual(['RadioGroup', 'RadioGroupItem'])
  expect('Root' in RadioGroup).toBe(false)
  const screen = await render(
    <div style={{ width: 300 }}>
      <RadioGroup aria-label="Delivery" defaultValue="email">
        <Radio.Root value="email" style={{ display: 'block', height: 32 }}>
          Email
        </Radio.Root>
        <Radio.Root value="text" style={{ display: 'block', height: 32 }}>
          Text
        </Radio.Root>
      </RadioGroup>
    </div>
  )
  const group = screen.getByRole('radiogroup', { name: 'Delivery' }).element()
  expect(getComputedStyle(group).display).toBe('grid')
  expect(getComputedStyle(group).gap).toBe('12px')
  expect(group.getBoundingClientRect().width).toBe(300)
  const choices = screen.getByRole('radio').all()
  expect(
    choices[1]!.element().getBoundingClientRect().top -
      choices[0]!.element().getBoundingClientRect().bottom
  ).toBe(12)
  expect(group.children).toHaveLength(4)
  expect(group.getAttribute('data-slot')).toBe('radio-group')
  expect(group.querySelector('label,svg,fieldset')).toBeNull()
})
