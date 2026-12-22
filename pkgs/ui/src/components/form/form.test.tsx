import '../../../fixtures/consumer/src/form-consumer.css'
import { createRef, useState, type CSSProperties } from 'react'
import * as Public from '@cullenlabs/ui/form'
import { Checkbox } from '@cullenlabs/ui/checkbox'
import { FormContractExample } from '../../../fixtures/consumer/src/form-example'
import '@cullenlabs/ui/styles.css'
import { Form } from '@cullenlabs/ui/form'
import { Field } from '@cullenlabs/ui/field'
import { Input } from '@cullenlabs/ui/input'
import { render } from 'vitest-browser-react'

// Real public composition verifies the consumer boundary, not SDK registration internals.
it('blocks required fields and focuses the first invalid control', async () => {
  const submissions: unknown[] = []
  const screen = await render(
    <Form onFormSubmit={(values) => submissions.push(values)}>
      <Field.Root name="recipient">
        <Field.Label>Recipient</Field.Label>
        <Input required />
        <Field.Error match="valueMissing">Recipient is required</Field.Error>
      </Field.Root>
      <Field.Root name="city">
        <Field.Label>City</Field.Label>
        <Input required />
        <Field.Error match="valueMissing">City is required</Field.Error>
      </Field.Root>
      <button type="submit">Save</button>
    </Form>
  )
  await screen.getByRole('button', { name: 'Save' }).click()
  await expect.element(screen.getByRole('textbox', { name: 'Recipient' })).toHaveFocus()
  await expect.element(screen.getByText('Recipient is required')).toBeVisible()
  await expect.element(screen.getByText('City is required')).toBeVisible()
  expect(submissions).toEqual([])
})

it('submits typed registered values separately from native successful controls on repeated edits', async () => {
  const native: Record<string, FormDataEntryValue>[] = []
  const registered: { recipient: string; updates: boolean }[] = []
  const events: Event[] = []
  const screen = await render(
    <Form<{ recipient: string; updates: boolean }>
      onSubmit={(event) => {
        native.push(Object.fromEntries(new FormData(event.currentTarget)))
        events.push(event.nativeEvent)
        event.preventDefault()
      }}
      onFormSubmit={(values, details) => {
        registered.push(values)
        expect(details.reason).toBe('none')
        expect(details.event).toBe(events.at(-1))
        expect(details.event.defaultPrevented).toBe(true)
      }}
    >
      <Field.Root
        name="recipient"
        validate={(value) => (value === 'Reserved' ? 'Choose another name' : null)}
      >
        <Field.Label>Recipient</Field.Label>
        <Input required />
        <Field.Error />
      </Field.Root>
      <Field.Root name="updates">
        <Field.Label>Updates</Field.Label>
        <Checkbox.Root value="yes" />
      </Field.Root>
      <input aria-label="Native note" name="note" defaultValue="Native only" />
      <button type="submit">Save</button>
    </Form>
  )
  const recipient = screen.getByRole('textbox', { name: 'Recipient' })
  await recipient.fill('Reserved')
  await screen.getByRole('button', { name: 'Save' }).click()
  await expect.element(screen.getByText('Choose another name')).toBeVisible()
  await expect.element(recipient).toHaveFocus()
  expect(registered).toEqual([])
  for (const name of ['Ada', 'Grace']) {
    await recipient.fill(name)
    await expect.element(screen.getByText('Choose another name')).not.toBeInTheDocument()
    await screen.getByRole('checkbox', { name: 'Updates' }).click()
    await screen.getByRole('button', { name: 'Save' }).click()
  }
  expect(registered).toEqual([
    { recipient: 'Ada', updates: true },
    { recipient: 'Grace', updates: false }
  ])
  expect(native).toEqual([
    { recipient: 'Ada', updates: 'yes', note: 'Native only' },
    { recipient: 'Grace', note: 'Native only' }
  ])
})

it.each(['onSubmit', 'onBlur', 'onChange'] as const)(
  'inherits %s validation timing while a Field can override it',
  async (mode) => {
    const screen = await render(
      <Form validationMode={mode} onFormSubmit={() => {}}>
        <Field.Root
          name="inherited"
          validate={(value) => (value === 'ok' ? null : 'Inherited error')}
        >
          <Field.Label>Inherited</Field.Label>
          <Input defaultValue="ok" />
          <Field.Error />
        </Field.Root>
        <Field.Root
          name="override"
          validationMode="onChange"
          validate={(value) => (value === 'ok' ? null : 'Override error')}
        >
          <Field.Label>Override</Field.Label>
          <Input defaultValue="ok" />
          <Field.Error />
        </Field.Root>
        <button type="submit">Validate</button>
      </Form>
    )
    await screen.getByRole('textbox', { name: 'Inherited', exact: true }).fill('bad')
    if (mode === 'onChange') await expect.element(screen.getByText('Inherited error')).toBeVisible()
    else await expect.element(screen.getByText('Inherited error')).not.toBeInTheDocument()
    await screen.getByRole('textbox', { name: 'Override', exact: true }).fill('bad')
    await expect.element(screen.getByText('Override error')).toBeVisible()
    if (mode === 'onSubmit')
      await expect.element(screen.getByText('Inherited error')).not.toBeInTheDocument()
    else await expect.element(screen.getByText('Inherited error')).toBeVisible()
    await screen.getByRole('button', { name: 'Validate' }).click()
    await expect.element(screen.getByText('Inherited error')).toBeVisible()
  }
)

it('clears a caller supplied error on correction and permits resubmission', async () => {
  function Example() {
    const [errors, setErrors] = useState<Form.Props['errors']>({})
    const [result, setResult] = useState('Not submitted')
    return (
      <Form<{ recipient: string }>
        errors={errors}
        onFormSubmit={({ recipient }) => {
          if (recipient === 'Reserved') setErrors({ recipient: 'Recipient is unavailable' })
          else setResult(recipient)
        }}
      >
        <Field.Root name="recipient">
          <Field.Label>Recipient</Field.Label>
          <Input defaultValue="Reserved" />
          <Field.Error />
        </Field.Root>
        <button type="submit">Save</button>
        <output>{result}</output>
      </Form>
    )
  }
  const screen = await render(<Example />)
  await screen.getByRole('button', { name: 'Save' }).click()
  await expect.element(screen.getByText('Recipient is unavailable')).toBeVisible()
  await expect.element(screen.getByRole('textbox', { name: 'Recipient' })).toHaveFocus()
  await screen.getByRole('button', { name: 'Save' }).click()
  await expect.element(screen.getByRole('status')).toHaveTextContent('Not submitted')
  await screen.getByRole('textbox', { name: 'Recipient' }).fill('Ada')
  await expect.element(screen.getByText('Recipient is unavailable')).not.toBeInTheDocument()
  await screen.getByRole('button', { name: 'Save' }).click()
  await expect.element(screen.getByRole('status')).toHaveTextContent('Ada')
})

it('validates named or all registered fields independently without submitting', async () => {
  const actions = createRef<Form.Actions>()
  const submissions: unknown[] = []
  const screen = await render(
    <Form actionsRef={actions} onFormSubmit={(values) => submissions.push(values)}>
      <Field.Root name="first">
        <Field.Label>First</Field.Label>
        <Input required />
        <Field.Error match="valueMissing">First required</Field.Error>
      </Field.Root>
      <Field.Root name="second">
        <Field.Label>Second</Field.Label>
        <Input required />
        <Field.Error match="valueMissing">Second required</Field.Error>
      </Field.Root>
      <button type="button" onClick={() => actions.current?.validate('first')}>
        Validate first
      </button>
      <button type="button" onClick={() => actions.current?.validate()}>
        Validate all
      </button>
    </Form>
  )
  await screen.getByRole('button', { name: 'Validate first' }).click()
  await expect.element(screen.getByText('First required')).toBeVisible()
  await expect.element(screen.getByText('Second required')).not.toBeInTheDocument()
  await screen.getByRole('button', { name: 'Validate all' }).click()
  await expect.element(screen.getByText('Second required')).toBeVisible()
  await screen.getByRole('textbox', { name: 'First' }).fill('Ada')
  await screen.getByRole('button', { name: 'Validate first' }).click()
  await expect.element(screen.getByText('First required')).not.toBeInTheDocument()
  await expect.element(screen.getByText('Second required')).toBeVisible()
  expect(submissions).toEqual([])
})

it('includes only currently mounted named Fields in registered submission values', async () => {
  function Example() {
    const [shown, setShown] = useState(true)
    const [result, setResult] = useState('')
    return (
      <Form onFormSubmit={(values) => setResult(JSON.stringify(values))}>
        {shown && (
          <Field.Root name="optional">
            <Field.Label>Optional</Field.Label>
            <Input defaultValue="Draft" />
          </Field.Root>
        )}
        <button type="button" onClick={() => setShown(!shown)}>
          Toggle field
        </button>
        <button type="submit">Save</button>
        <output>{result}</output>
      </Form>
    )
  }
  const screen = await render(<Example />)
  for (const values of ['{"optional":"Draft"}', '{}', '{"optional":"Draft"}']) {
    await screen.getByRole('button', { name: 'Save' }).click()
    await expect.element(screen.getByRole('status')).toHaveTextContent(values)
    await screen.getByRole('button', { name: 'Toggle field' }).click()
  }
})

it('preserves the single export, form refs, both render forms, caller callbacks and native attributes/events', async () => {
  expect(Object.keys(Public)).toEqual(['Form'])
  expect('Root' in Form).toBe(false)
  const callbackRef = createRef<HTMLFormElement>()
  const elementRef = createRef<HTMLFormElement>()
  const events: string[] = []
  const screen = await render(
    <>
      <Form
        aria-label="Callback form"
        ref={callbackRef}
        name="delivery"
        action="/local-only"
        method="post"
        target="_self"
        encType="multipart/form-data"
        autoComplete="off"
        title="Caller title"
        className={(state) => {
          expect(state).toEqual({})
          return 'consumer-form'
        }}
        style={(state) => {
          expect(state).toEqual({})
          return { padding: 17 }
        }}
        render={(props, state) => {
          expect(state).toEqual({})
          return <form {...props} />
        }}
        onSubmit={(event) => {
          event.preventDefault()
          events.push('submit')
        }}
        onReset={() => events.push('reset')}
        onClick={() => events.push('click')}
      >
        <button type="submit">Submit native</button>
        <button type="reset">Reset native</button>
      </Form>
      <Form
        aria-label="Element form"
        ref={elementRef}
        render={<form />}
        className="caller-static"
        style={{ padding: 23 }}
      />
      <Form aria-label="Plain form">
        <span>Explicit child</span>
      </Form>
    </>
  )
  const form = screen.getByRole('form', { name: 'Callback form' }).element()
  expect(callbackRef.current).toBe(form)
  expect(form.tagName).toBe('FORM')
  expect(form.getAttribute('action')).toBe('/local-only')
  expect(form.getAttribute('method')).toBe('post')
  expect(form.getAttribute('target')).toBe('_self')
  expect(form.getAttribute('enctype')).toBe('multipart/form-data')
  expect(form.getAttribute('autocomplete')).toBe('off')
  expect(form.getAttribute('title')).toBe('Caller title')
  expect(form.getAttribute('name')).toBe('delivery')
  expect(callbackRef.current?.noValidate).toBe(true)
  expect(form.children).toHaveLength(2)
  expect(form.className).toBe('consumer-form')
  expect(getComputedStyle(form).padding).toBe('17px')
  const element = screen.getByRole('form', { name: 'Element form' }).element()
  expect(elementRef.current).toBe(element)
  expect(element.className).toBe('caller-static')
  expect(getComputedStyle(element).padding).toBe('23px')
  const plain = screen.getByRole('form', { name: 'Plain form' }).element()
  expect(plain.children).toHaveLength(1)
  expect(plain.hasAttribute('class')).toBe(false)
  expect(plain.hasAttribute('style')).toBe(false)
  expect(plain.querySelector('[data-slot], button, input')).toBeNull()
  expect(plain.hasAttribute('data-slot')).toBe(false)
  await screen.getByRole('button', { name: 'Submit native' }).click()
  await screen.getByRole('button', { name: 'Reset native' }).click()
  expect(events).toEqual(['click', 'submit', 'click', 'reset'])
})

it.each(['light', 'dark'])(
  'leaves layout, inherited typography, early CSS, inline values, scoped tokens and hidden to callers in %s',
  async (theme) => {
    document.documentElement.classList.toggle('dark', theme === 'dark')
    const scope: CSSProperties & { '--form-ink': string } = {
      fontFamily: 'serif',
      fontSize: 22,
      '--form-ink': 'rgb(24, 50, 70)'
    }
    try {
      const screen = await render(
        <div style={scope}>
          <Form aria-label="Unstyled">Inherited text</Form>
          <FormContractExample />
        </div>
      )
      const plain = screen.getByRole('form', { name: 'Unstyled' }).element()
      expect(getComputedStyle(plain).fontFamily).toBe('serif')
      expect(getComputedStyle(plain).fontSize).toBe('22px')
      expect(getComputedStyle(plain).display).toBe('block')
      const styled = screen.getByRole('form', { name: 'Fixture delivery form' }).element()
      expect(getComputedStyle(styled).display).toBe('grid')
      expect(getComputedStyle(styled).gap).toBe('19px')
      expect(getComputedStyle(styled).padding).toBe('13px')
      expect(getComputedStyle(styled).fontFamily).toBe('monospace')
      expect(getComputedStyle(styled).color).toBe('rgb(24, 50, 70)')
      expect(
        getComputedStyle(screen.getByRole('form', { name: 'Fixture inline form' }).element())
          .padding
      ).toBe('17px')
      await expect.element(screen.getByTestId('fixture-hidden-form')).not.toBeVisible()
      await screen.getByRole('button', { name: 'Validate fixture recipient' }).click()
      await expect.element(screen.getByText('Enter a recipient')).toBeVisible()
      for (const name of ['Ada', 'Grace']) {
        await screen.getByRole('textbox', { name: 'Form recipient' }).fill(name)
        await screen.getByRole('button', { name: 'Submit fixture form' }).click()
        await expect
          .element(screen.getByRole('status', { name: 'Fixture form submission' }))
          .toHaveTextContent(JSON.stringify({ recipient: name, updates: false }))
      }
    } finally {
      document.documentElement.classList.remove('dark')
    }
  }
)
