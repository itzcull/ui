import { createRef, useState } from 'react'
import { userEvent } from 'vitest/browser'
import { render } from 'vitest-browser-react'
import { RadioGroup } from '@base-ui/react/radio-group'
import * as Public from '@cullenlabs/ui/radio'
import { Radio } from '@cullenlabs/ui/radio'
import '@cullenlabs/ui/styles.css'

// The public parts plus the real, deliberately unwrapped SDK group are the consumer boundary.
it('forwards Root and Indicator refs, render and state style callbacks inside a group', async () => {
  const root = createRef<HTMLSpanElement>()
  const input = createRef<HTMLInputElement>()
  const indicator = createRef<HTMLSpanElement>()
  const screen = await render(
    <RadioGroup defaultValue="one" style={{ display: 'grid', gap: 40 }}>
      <Radio.Root
        value="one"
        aria-label="Custom"
        ref={root}
        inputRef={input}
        nativeButton
        render={<button />}
        className={(state) => `choice-${state.checked}`}
        style={(state) => ({ width: state.checked ? 40 : 32 })}
      >
        <Radio.Indicator
          ref={indicator}
          keepMounted
          className={(state) => `mark-${state.checked}`}
          style={(state) => ({ color: state.checked ? 'rgb(1, 2, 3)' : 'rgb(4, 5, 6)' })}
          render={(props, state) => (
            <em {...props} data-transition={state.transitionStatus ?? 'settled'} />
          )}
        >
          Caller mark
        </Radio.Indicator>
      </Radio.Root>
      <Radio.Root value="two" aria-label="Other" />
    </RadioGroup>
  )
  expect(root.current?.tagName).toBe('BUTTON')
  expect(input.current?.type).toBe('radio')
  expect(indicator.current?.tagName).toBe('EM')
  expect(getComputedStyle(root.current!).width).toBe('40px')
  expect(getComputedStyle(indicator.current!).color).toBe('rgb(1, 2, 3)')
  await screen.getByRole('radio', { name: 'Other' }).click()
  await expect.element(screen.getByRole('radio', { name: 'Custom' })).toHaveClass('choice-false')
  expect(getComputedStyle(root.current!).width).toBe('32px')
  await screen.getByRole('radio', { name: 'Custom' }).click()
  await expect.element(screen.getByText('Caller mark')).toBeVisible()
})
it('selects one submitted choice by pointer, Space and arrows repeatedly', async () => {
  const form = createRef<HTMLFormElement>()
  const screen = await render(
    <form ref={form}>
      <RadioGroup name="delivery" defaultValue="email" style={{ display: 'grid', gap: 40 }}>
        <Radio.Root value="email" aria-label="Email" />
        <Radio.Root value="sms" aria-label="SMS" />
        <Radio.Root value="post" aria-label="Post" />
      </RadioGroup>
    </form>
  )
  const email = screen.getByRole('radio', { name: 'Email' })
  const sms = screen.getByRole('radio', { name: 'SMS' })
  const post = screen.getByRole('radio', { name: 'Post' })
  await sms.click()
  await expect.element(sms).toBeChecked()
  expect(new FormData(form.current!).get('delivery')).toBe('sms')
  await userEvent.keyboard('[ArrowDown]')
  await expect.element(post).toHaveFocus()
  await expect.element(post).toBeChecked()
  await userEvent.keyboard('[ArrowDown]')
  await expect.element(email).toHaveFocus()
  await expect.element(email).toBeChecked()
  await userEvent.keyboard('[Space]')
  await expect.element(email).toBeChecked()
  await sms.click()
  await expect.element(sms).toBeChecked()
  expect(new FormData(form.current!).getAll('delivery')).toEqual(['sms'])
})

it('renders only explicit parts with the design-system radio dimensions', async () => {
  expect(Object.keys(Public)).toEqual(['Radio'])
  expect(Object.keys(Radio).sort()).toEqual(['Indicator', 'Root'])
  const input = createRef<HTMLInputElement>()
  const screen = await render(
    <RadioGroup>
      <Radio.Root value="one" aria-label="Choice" inputRef={input} />
    </RadioGroup>
  )
  const root = screen.getByRole('radio').element()
  expect(root.tagName).toBe('SPAN')
  expect(root.children).toHaveLength(0)
  expect(root.hasAttribute('data-slot')).toBe(false)
  expect(input.current?.previousElementSibling).toBe(root)
  expect(input.current?.type).toBe('radio')
  expect(getComputedStyle(root).width).toBe('16px')
  expect(getComputedStyle(root).height).toBe('16px')
  expect(getComputedStyle(root).borderRadius).toBe('9999px')
})

it('reflects repeated caller-controlled updates without owning group state', async () => {
  function Example() {
    const [value, setValue] = useState(1)
    return (
      <>
        <RadioGroup<number>
          value={value}
          onValueChange={setValue}
          style={{ display: 'grid', gap: 40 }}
        >
          <Radio.Root<number> value={1} aria-label="First" />
          <Radio.Root<number> value={2} aria-label="Second" />
        </RadioGroup>
        <button onClick={() => setValue(1)}>Choose first</button>
        <output>{value}</output>
      </>
    )
  }
  const screen = await render(<Example />)
  for (let index = 0; index < 2; index++) {
    await screen.getByRole('radio', { name: 'Second' }).click()
    await expect.element(screen.getByRole('status')).toHaveTextContent('2')
    await screen.getByRole('button').click()
    await expect.element(screen.getByRole('radio', { name: 'First' })).toBeChecked()
    await expect.element(screen.getByRole('status')).toHaveTextContent('1')
  }
})
