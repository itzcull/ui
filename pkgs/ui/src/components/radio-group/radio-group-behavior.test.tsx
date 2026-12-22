import { createRef, useState } from 'react'
import { userEvent } from 'vitest/browser'
import { render } from 'vitest-browser-react'
import { Radio } from '@base-ui/react/radio'
import { RadioGroup } from '@cullenlabs/ui/radio-group'
import { DirectionProvider } from '@cullenlabs/ui/direction-provider'
import { Field } from '@cullenlabs/ui/field'
import { Fieldset } from '@cullenlabs/ui/fieldset'
import { Form } from '@cullenlabs/ui/form'
import '@cullenlabs/ui/styles.css'

// Callers compose the public Group with real installed Radio children; no child API is wrapped.
const choices = (
  <>
    <Radio.Root value="email" style={{ display: 'block', height: 32 }}>
      Email
    </Radio.Root>
    <Radio.Root value="text" style={{ display: 'block', height: 32 }}>
      Text
    </Radio.Root>
    <Radio.Root value="post" style={{ display: 'block', height: 32 }}>
      Post
    </Radio.Root>
  </>
)

it('selects repeatedly with pointer and arrows, retains a single Tab stop and leaves Space selection exclusive', async () => {
  const changes: { value: string; reason: string; event: string }[] = []
  const form = createRef<HTMLFormElement>()
  const screen = await render(
    <form ref={form}>
      <button type="button">Before</button>
      <RadioGroup
        name="delivery"
        defaultValue="email"
        onValueChange={(value, details) =>
          changes.push({ value, reason: details.reason, event: details.event.type })
        }
      >
        {choices}
      </RadioGroup>
      <button type="button">After</button>
    </form>
  )
  const email = screen.getByRole('radio', { name: 'Email' }),
    text = screen.getByRole('radio', { name: 'Text' }),
    post = screen.getByRole('radio', { name: 'Post' })
  await screen.getByRole('button', { name: 'Before' }).click()
  await userEvent.tab()
  await expect.element(email).toHaveFocus()
  for (let cycle = 0; cycle < 2; cycle++) {
    await text.click()
    await expect.element(text).toBeChecked()
    await userEvent.keyboard('[ArrowDown]')
    await expect.element(post).toHaveFocus()
    await expect.element(post).toBeChecked()
    await userEvent.keyboard('[ArrowDown]')
    await expect.element(email).toHaveFocus()
    await expect.element(email).toBeChecked()
    await userEvent.keyboard('[Space]')
    await expect.element(email).toBeChecked()
    await expect.element(text).not.toBeChecked()
    await expect.element(post).not.toBeChecked()
    expect([...new FormData(form.current!).entries()]).toEqual([['delivery', 'email']])
  }
  await userEvent.tab()
  await expect.element(screen.getByRole('button', { name: 'After' })).toHaveFocus()
  expect(changes.map((change) => change.value)).toEqual([
    'text',
    'post',
    'email',
    'text',
    'post',
    'email'
  ])
  expect(changes.every((change) => change.reason === 'none' && change.event === 'click')).toBe(true)
})

it('follows explicit RTL direction for horizontal arrow selection', async () => {
  const screen = await render(
    <DirectionProvider direction="rtl">
      <div dir="rtl">
        <RadioGroup defaultValue="email">{choices}</RadioGroup>
      </div>
    </DirectionProvider>
  )
  const email = screen.getByRole('radio', { name: 'Email' }),
    text = screen.getByRole('radio', { name: 'Text' })
  await email.click()
  await userEvent.keyboard('[ArrowLeft]')
  await expect.element(text).toHaveFocus()
  await expect.element(text).toBeChecked()
  await userEvent.keyboard('[ArrowRight]')
  await expect.element(email).toHaveFocus()
  await expect.element(email).toBeChecked()
})

it('accepts controlled user changes, external updates and nullable empty selection', async () => {
  function Example() {
    const [value, setValue] = useState<string | null>('email')
    return (
      <>
        <RadioGroup value={value} onValueChange={setValue}>
          {choices}
        </RadioGroup>
        <button onClick={() => setValue('post')}>External post</button>
        <button onClick={() => setValue(null)}>Clear selection</button>
        <output>{value ?? 'empty'}</output>
      </>
    )
  }
  const screen = await render(<Example />)
  await screen.getByRole('radio', { name: 'Text' }).click()
  await expect.element(screen.getByText('text', { exact: true })).toBeVisible()
  await screen.getByRole('button', { name: 'External post' }).click()
  await expect.element(screen.getByRole('radio', { name: 'Post' })).toBeChecked()
  await screen.getByRole('button', { name: 'Clear selection' }).click()
  for (const radio of screen.getByRole('radio').all()) await expect.element(radio).not.toBeChecked()
  await expect.element(screen.getByText('empty', { exact: true })).toBeVisible()
  await screen.getByRole('radio', { name: 'Email' }).click()
  await expect.element(screen.getByText('email', { exact: true })).toBeVisible()
})

it('cancels Group value changes without withholding controlled updates or blocking a permitted group', async () => {
  const attempted: string[] = [],
    canceled: boolean[] = []
  const screen = await render(
    <>
      <RadioGroup
        aria-label="Vetoed"
        defaultValue="email"
        onValueChange={(next, details) => {
          attempted.push(next)
          details.cancel()
          canceled.push(details.isCanceled)
        }}
      >
        {choices}
      </RadioGroup>
      <RadioGroup aria-label="Permitted" defaultValue="email">
        {choices}
      </RadioGroup>
    </>
  )
  const vetoed = screen.getByRole('radiogroup', { name: 'Vetoed' }),
    permitted = screen.getByRole('radiogroup', { name: 'Permitted' })
  await vetoed.getByRole('radio', { name: 'Text' }).click()
  await expect.element(vetoed.getByRole('radio', { name: 'Email' })).toBeChecked()
  await expect.element(vetoed.getByRole('radio', { name: 'Text' })).not.toBeChecked()
  expect(attempted).toEqual(['text'])
  expect(canceled).toEqual([true])
  await permitted.getByRole('radio', { name: 'Text' }).click()
  await expect.element(permitted.getByRole('radio', { name: 'Text' })).toBeChecked()
  await permitted.getByRole('radio', { name: 'Post' }).click()
  await expect.element(permitted.getByRole('radio', { name: 'Post' })).toBeChecked()
})

it('vetoes Group composite arrow navigation independently of pointer selection and an ordinary Group', async () => {
  const screen = await render(
    <>
      <RadioGroup
        aria-label="Keyboard policy"
        defaultValue="email"
        onKeyDown={(event) => {
          if (event.key === 'ArrowDown') event.preventBaseUIHandler()
        }}
      >
        {choices}
      </RadioGroup>
      <RadioGroup aria-label="Ordinary keyboard" defaultValue="email">
        {choices}
      </RadioGroup>
    </>
  )
  const vetoed = screen.getByRole('radiogroup', { name: 'Keyboard policy' }),
    permitted = screen.getByRole('radiogroup', { name: 'Ordinary keyboard' })
  await vetoed.getByRole('radio', { name: 'Email' }).click()
  await userEvent.keyboard('[ArrowDown]')
  await expect.element(vetoed.getByRole('radio', { name: 'Email' })).toHaveFocus()
  await expect.element(vetoed.getByRole('radio', { name: 'Email' })).toBeChecked()
  await vetoed.getByRole('radio', { name: 'Text' }).click()
  await expect.element(vetoed.getByRole('radio', { name: 'Text' })).toBeChecked()
  await permitted.getByRole('radio', { name: 'Email' }).click()
  await userEvent.keyboard('[ArrowDown]')
  await expect.element(permitted.getByRole('radio', { name: 'Text' })).toHaveFocus()
  await expect.element(permitted.getByRole('radio', { name: 'Text' })).toBeChecked()
})

it('registers fallback and selected inputs and invokes the registered callback cleanup on unmount', async () => {
  const selected = createRef<HTMLInputElement>()
  const registered: HTMLInputElement[] = [],
    cleaned: HTMLInputElement[] = []
  function inputRef(input: HTMLInputElement | null) {
    selected.current = input
    if (input) {
      registered.push(input)
      return () => {
        cleaned.push(input)
      }
    }
    return undefined
  }
  function Example() {
    const [value, setValue] = useState<string | null>(null)
    return (
      <>
        <RadioGroup value={value} onValueChange={setValue} inputRef={inputRef}>
          {choices}
        </RadioGroup>
        <button onClick={() => setValue(null)}>Clear</button>
      </>
    )
  }
  const screen = await render(<Example />)
  await expect.poll(() => selected.current?.value).toBe('email')
  const fallback = selected.current
  expect(fallback).toBeInstanceOf(HTMLInputElement)
  await screen.getByRole('radio', { name: 'Text' }).click()
  await expect.poll(() => selected.current?.value).toBe('text')
  expect(selected.current?.checked).toBe(true)
  await screen.getByRole('button', { name: 'Clear' }).click()
  await expect.poll(() => selected.current).toBe(fallback)
  expect(selected.current?.checked).toBe(false)
  await screen.unmount()
  expect(registered).toContain(fallback)
  expect(cleaned).toContain(fallback)
  expect(fallback?.isConnected).toBe(false)
})

it('integrates Field labels, required submission, Fieldset disability and native form strings', async () => {
  const submissions: unknown[] = []
  const native: FormDataEntryValue[][] = []
  function Example() {
    const [disabled, setDisabled] = useState(false)
    return (
      <>
        <button onClick={() => setDisabled((value) => !value)}>Toggle availability</button>
        <Form
          onSubmit={(event) => {
            native.push([...new FormData(event.currentTarget).values()])
          }}
          onFormSubmit={(values) => submissions.push(values)}
        >
          <Fieldset.Root disabled={disabled}>
            <Fieldset.Legend>Delivery settings</Fieldset.Legend>
            <Field.Root name="delivery">
              <Field.Label>Delivery method</Field.Label>
              <Field.Description>Choose one method</Field.Description>
              <RadioGroup required>
                <Field.Item>
                  <Field.Label>Email choice</Field.Label>
                  <Radio.Root value="email" style={{ display: 'block', height: 32 }}>
                    Email
                  </Radio.Root>
                </Field.Item>
                <Field.Item>
                  <Field.Label>Text choice</Field.Label>
                  <Radio.Root value="text" style={{ display: 'block', height: 32 }}>
                    Text
                  </Radio.Root>
                </Field.Item>
              </RadioGroup>
              <Field.Error />
            </Field.Root>
          </Fieldset.Root>
          <button type="submit">Submit</button>
        </Form>
      </>
    )
  }
  const screen = await render(<Example />)
  const group = screen.getByRole('radiogroup', { name: 'Delivery method' })
  await expect.element(group).toHaveAccessibleDescription('Choose one method')
  await expect.element(group).toHaveAttribute('aria-required', 'true')
  await screen.getByRole('button', { name: 'Submit', exact: true }).click()
  expect(submissions).toEqual([])
  await expect.element(group).toHaveAttribute('data-invalid')
  await screen.getByText('Text choice', { exact: true }).click()
  await expect.element(screen.getByRole('radio', { name: 'Text choice' })).toBeChecked()
  await screen.getByRole('button', { name: 'Submit', exact: true }).click()
  expect(submissions).toEqual([{ delivery: 'text' }])
  expect(native).toEqual([['text']])
  await screen.getByRole('button', { name: 'Toggle availability' }).click()
  await expect.element(group).toHaveAttribute('aria-disabled', 'true')
  // Exercise a real pointer attempt without Playwright refusing disabled targets first.
  await screen.getByText('Email choice', { exact: true }).click({ force: true })
  await expect.element(screen.getByRole('radio', { name: 'Text choice' })).toBeChecked()
  await expect.element(screen.getByRole('radio', { name: 'Email choice' })).not.toBeChecked()
  const inputs = group.element().querySelectorAll('input')
  expect([...inputs].every((input) => input.disabled)).toBe(true)
  expect([...new FormData(group.element().closest('form')!).entries()]).toEqual([])
  await screen.getByRole('button', { name: 'Toggle availability' }).click()
  await screen.getByText('Email choice', { exact: true }).click()
  await screen.getByRole('button', { name: 'Submit', exact: true }).click()
  expect(submissions.at(-1)).toEqual({ delivery: 'email' })
})

it('keeps read-only selection and serializes native number and object values without a custom serializer', async () => {
  const object = { id: 'email' },
    form = createRef<HTMLFormElement>()
  const screen = await render(
    <form ref={form}>
      <RadioGroup name="locked" readOnly defaultValue="email">
        {choices}
      </RadioGroup>
      <RadioGroup name="number" defaultValue={2}>
        <Radio.Root value={2} style={{ display: 'block', height: 32 }}>
          Two
        </Radio.Root>
        <Radio.Root value={3} style={{ display: 'block', height: 32 }}>
          Three
        </Radio.Root>
      </RadioGroup>
      <RadioGroup name="object" defaultValue={object}>
        <Radio.Root value={object} style={{ display: 'block', height: 32 }}>
          Object
        </Radio.Root>
      </RadioGroup>
    </form>
  )
  await screen.getByRole('radio', { name: 'Text' }).click()
  await userEvent.keyboard('[Space]')
  await expect.element(screen.getByRole('radio', { name: 'Email' })).toBeChecked()
  await expect.element(screen.getByRole('radio', { name: 'Text' })).not.toBeChecked()
  expect([...new FormData(form.current!).entries()]).toEqual([
    ['locked', 'email'],
    ['number', '2'],
    ['object', '{"id":"email"}']
  ])
  await screen.getByRole('radio', { name: 'Three' }).click()
  expect(new FormData(form.current!).get('number')).toBe('3')
})
