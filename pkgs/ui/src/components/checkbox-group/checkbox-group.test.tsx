import '../../../fixtures/consumer/src/checkbox-group-consumer.css'
import { createRef, useState, type CSSProperties } from 'react'
import { userEvent } from 'vitest/browser'
import * as Public from '@cullenlabs/ui/checkbox-group'
import { Field } from '@cullenlabs/ui/field'
import '@cullenlabs/ui/styles.css'
import { render } from 'vitest-browser-react'
import { CheckboxGroup } from '@cullenlabs/ui/checkbox-group'
import { Checkbox } from '@cullenlabs/ui/checkbox'

// Public composition is the boundary: selection, accessible grouping and cascade are caller promises.
it('leaves explicit children and metadata ownership with the consumer', async () => {
  expect(Object.keys(Public)).toEqual(['CheckboxGroup'])
  expect('Root' in CheckboxGroup).toBe(false)
  const screen = await render(
    <CheckboxGroup aria-label="Channels" defaultValue={['email']}>
      <Checkbox.Root value="email" aria-label="Email" />
      <span>Caller content</span>
    </CheckboxGroup>
  )
  const group = screen.getByRole('group', { name: 'Channels' }).element()
  expect(group.tagName).toBe('DIV')
  expect(group.hasAttribute('data-slot')).toBe(false)
  expect(group.children).toHaveLength(3) // Explicit Checkbox plus its upstream native input and caller span.
  expect(group.querySelector('svg, label, fieldset')).toBeNull()
  expect(getComputedStyle(group).gap).toBe('12px')
  await expect.element(screen.getByRole('checkbox', { name: 'Email' })).toBeChecked()
})

it('shares uncontrolled string selections only within its own group through repeated pointer and Space changes', async () => {
  const changes: { value: string[]; reason: string; event: string }[] = []
  const screen = await render(
    <>
      <CheckboxGroup
        defaultValue={['email']}
        onValueChange={(value, details) =>
          changes.push({ value, reason: details.reason, event: details.event.type })
        }
      >
        <Checkbox.Root value="email" aria-label="Email" />
        <Checkbox.Root value="text" aria-label="Text" />
      </CheckboxGroup>
      <CheckboxGroup defaultValue={['email']}>
        <Checkbox.Root value="email" aria-label="Unrelated email" />
      </CheckboxGroup>
    </>
  )
  const email = screen.getByRole('checkbox', { name: 'Email', exact: true })
  const text = screen.getByRole('checkbox', { name: 'Text', exact: true })
  await expect.element(email).toBeChecked()
  await expect.element(text).not.toBeChecked()
  await text.click()
  await expect.element(text).toBeChecked()
  await userEvent.keyboard('[Space]')
  await expect.element(text).not.toBeChecked()
  await userEvent.keyboard('[Space]')
  await expect.element(text).toBeChecked()
  await email.click()
  await expect.element(email).not.toBeChecked()
  await expect.element(text).toBeChecked()
  await expect.element(screen.getByRole('checkbox', { name: 'Unrelated email' })).toBeChecked()
  expect(changes).toEqual(
    [['email', 'text'], ['email'], ['email', 'text'], ['text']].map((value) => ({
      value,
      reason: 'none',
      event: 'click'
    }))
  )
})

it('vetoes ordinary uncontrolled selection independently of an uncanceled group', async () => {
  const changes: string[][] = []
  const canceled: boolean[] = []
  const screen = await render(
    <>
      <CheckboxGroup
        defaultValue={[]}
        onValueChange={(next, details) => {
          changes.push(next)
          details.cancel()
          canceled.push(details.isCanceled)
        }}
      >
        <Checkbox.Root value="email" aria-label="Vetoed email" />
      </CheckboxGroup>
      <CheckboxGroup defaultValue={[]}>
        <Checkbox.Root value="email" aria-label="Permitted email" />
      </CheckboxGroup>
    </>
  )
  const vetoed = screen.getByRole('checkbox', { name: 'Vetoed email' })
  await vetoed.click()
  await expect.element(vetoed).not.toBeChecked()
  await userEvent.keyboard('[Space]')
  await expect.element(vetoed).not.toBeChecked()
  expect(changes).toEqual([['email'], ['email']])
  expect(canceled).toEqual([true, true])
  const permitted = screen.getByRole('checkbox', { name: 'Permitted email' })
  await permitted.click()
  await expect.element(permitted).toBeChecked()
  await userEvent.keyboard('[Space]')
  await expect.element(permitted).not.toBeChecked()
})

it('updates controlled parent and children through mixed, all, none, partial and all selections', async () => {
  function Example() {
    const [value, setValue] = useState(['email'])
    return (
      <CheckboxGroup value={value} onValueChange={setValue} allValues={['email', 'text']}>
        <Checkbox.Root parent aria-label="All channels">
          <Checkbox.Indicator>{value.length === 1 ? '−' : '✓'}</Checkbox.Indicator>
        </Checkbox.Root>
        <Checkbox.Root value="email" aria-label="Email" />
        <Checkbox.Root value="text" aria-label="Text" />
        <output>{JSON.stringify(value)}</output>
      </CheckboxGroup>
    )
  }
  const screen = await render(<Example />)
  const parent = screen.getByRole('checkbox', { name: 'All channels' })
  const email = screen.getByRole('checkbox', { name: 'Email', exact: true })
  const text = screen.getByRole('checkbox', { name: 'Text', exact: true })
  await expect.element(parent).toHaveAttribute('aria-checked', 'mixed')
  await expect.element(email).toBeChecked()
  await expect.element(text).not.toBeChecked()
  for (const [state, values] of [
    ['true', ['email', 'text']],
    ['false', []],
    ['mixed', ['email']],
    ['true', ['email', 'text']]
  ] as const) {
    await parent.click()
    await expect.element(parent).toHaveAttribute('aria-checked', state)
    await expect.element(screen.getByText(JSON.stringify(values), { exact: true })).toBeVisible()
    expect(email.element().getAttribute('aria-checked')).toBe(
      String(values.some((value) => value === 'email'))
    )
    expect(text.element().getAttribute('aria-checked')).toBe(
      String(values.some((value) => value === 'text'))
    )
  }
  await text.click()
  await expect.element(parent).toHaveAttribute('aria-checked', 'mixed')
  await userEvent.keyboard('[Space]')
  await expect.element(parent).toBeChecked()
})

it('inherits group and Field disability while keeping independently disabled items isolated', async () => {
  const screen = await render(
    <>
      <CheckboxGroup disabled defaultValue={['email']}>
        <Checkbox.Root value="email" aria-label="Group disabled" />
      </CheckboxGroup>
      <Field.Root disabled>
        <CheckboxGroup disabled={false}>
          <Checkbox.Root value="text" aria-label="Field disabled" />
        </CheckboxGroup>
      </Field.Root>
      <CheckboxGroup defaultValue={[]}>
        <Checkbox.Root value="email" aria-label="Item disabled" disabled />
        <Checkbox.Root value="text" aria-label="Available" />
      </CheckboxGroup>
    </>
  )
  for (const name of ['Group disabled', 'Field disabled', 'Item disabled']) {
    const box = screen.getByRole('checkbox', { name })
    await expect.element(box).toBeDisabled()
  }
  await screen.getByRole('checkbox', { name: 'Available' }).click()
  await expect.element(screen.getByRole('checkbox', { name: 'Available' })).toBeChecked()
  await expect.element(screen.getByRole('checkbox', { name: 'Group disabled' })).toBeChecked()
  await expect.element(screen.getByRole('checkbox', { name: 'Item disabled' })).not.toBeChecked()
})

it('integrates group label, description, Item scopes, array validation and selected native form values', async () => {
  const form = createRef<HTMLFormElement>()
  const screen = await render(
    <form ref={form}>
      <Field.Root
        name="channels"
        validationMode="onChange"
        validate={(value) => (Array.isArray(value) && value.length > 0 ? null : 'Choose a channel')}
      >
        <Field.Label>Delivery channels</Field.Label>
        <Field.Description>Choose where to receive news</Field.Description>
        <CheckboxGroup defaultValue={['email']}>
          <Field.Item>
            <Field.Label>Email</Field.Label>
            <Checkbox.Root value="email" />
            <Field.Description>Weekly digest</Field.Description>
          </Field.Item>
          <Field.Item>
            <Field.Label>Text</Field.Label>
            <Checkbox.Root value="text" />
            <Field.Description>Urgent alerts</Field.Description>
          </Field.Item>
        </CheckboxGroup>
        <Field.Error />
        <Field.Validity>{(state) => <output>{JSON.stringify(state.value)}</output>}</Field.Validity>
      </Field.Root>
      <CheckboxGroup defaultValue={['other']}>
        <Checkbox.Root name="independent" value="other" aria-label="Independent" />
      </CheckboxGroup>
    </form>
  )
  const group = screen.getByRole('group', { name: 'Delivery channels' })
  await expect.element(group).toHaveAccessibleDescription('Choose where to receive news')
  const email = screen.getByRole('checkbox', { name: 'Email', exact: true })
  const text = screen.getByRole('checkbox', { name: 'Text', exact: true })
  await expect
    .element(email)
    .toHaveAccessibleDescription('Choose where to receive news Weekly digest')
  await expect
    .element(text)
    .toHaveAccessibleDescription('Choose where to receive news Urgent alerts')
  expect([...new FormData(form.current!).entries()]).toEqual([
    ['channels', 'email'],
    ['independent', 'other']
  ])
  await email.click()
  await expect.element(screen.getByText('Choose a channel', { exact: true })).toBeVisible()
  await expect.element(group).toHaveAttribute('data-invalid')
  await expect.element(screen.getByText('[]', { exact: true })).toBeVisible()
  await screen.getByText('Text', { exact: true }).click()
  await expect.element(text).toBeChecked()
  await expect
    .element(screen.getByText('Choose a channel', { exact: true }))
    .not.toBeInTheDocument()
  await expect.element(screen.getByText('["text"]', { exact: true })).toBeVisible()
  expect([...new FormData(form.current!).entries()]).toEqual([
    ['channels', 'text'],
    ['independent', 'other']
  ])
})

it('forwards div refs, both render forms, state callbacks, styles and native events without extra structure', async () => {
  const ref = createRef<HTMLDivElement>()
  let clicks = 0
  const screen = await render(
    <>
      <Field.Root disabled invalid>
        <CheckboxGroup
          ref={ref}
          aria-label="Callback group"
          className={(state) =>
            state.disabled && state.valid === null ? 'consumer-checkbox-group' : undefined
          }
          style={(state) => ({ gap: state.disabled ? 31 : 0 })}
          render={(props, state) => <div {...props} data-consumer-disabled={state.disabled} />}
        >
          <span>Explicit child</span>
        </CheckboxGroup>
      </Field.Root>
      <CheckboxGroup
        aria-label="Rendered group"
        render={<section />}
        className="consumer-checkbox-group"
        style={{ gap: 19 }}
        onClick={() => clicks++}
      >
        <button type="button">Caller action</button>
      </CheckboxGroup>
    </>
  )
  const callback = screen.getByRole('group', { name: 'Callback group' }).element()
  expect(ref.current).toBe(callback)
  expect(callback.children).toHaveLength(1)
  expect(callback.getAttribute('data-consumer-disabled')).toBe('true')
  expect(getComputedStyle(callback).gap).toBe('31px')
  expect(getComputedStyle(callback).display).toBe('grid')
  const custom = screen.getByRole('group', { name: 'Rendered group' }).element()
  expect(custom.tagName).toBe('SECTION')
  expect(getComputedStyle(custom).gap).toBe('19px')
  await screen.getByRole('button', { name: 'Caller action' }).click()
  expect(clicks).toBe(1)
})

it.each(['light', 'dark'])(
  'preserves default layout, native hidden and consumer CSS/inline/token inheritance in %s',
  async (theme) => {
    document.documentElement.classList.toggle('dark', theme === 'dark')
    const scope: CSSProperties & { '--foreground': string } = {
      '--foreground': 'rgb(24, 50, 70)',
      color: 'var(--foreground)'
    }
    const screen = await render(
      <div style={scope}>
        <CheckboxGroup aria-label="Default">
          <span>One</span>
          <span>Two</span>
        </CheckboxGroup>
        <CheckboxGroup aria-label="CSS" className="consumer-checkbox-group">
          <span>Consumer content</span>
        </CheckboxGroup>
        <CheckboxGroup
          aria-label="Inline"
          style={{ display: 'grid', gap: 29, color: 'rgb(90, 80, 70)' }}
        />
        <CheckboxGroup hidden data-testid="hidden-group" />
      </div>
    )
    const base = screen.getByRole('group', { name: 'Default' }).element()
    expect(getComputedStyle(base).display).toBe('flex')
    expect(getComputedStyle(base).flexDirection).toBe('column')
    expect(getComputedStyle(base).gap).toBe('12px')
    expect(getComputedStyle(base).color).toBe('rgb(24, 50, 70)')
    expect(base.getBoundingClientRect().width).toBe(
      base.parentElement!.getBoundingClientRect().width
    )
    const css = getComputedStyle(screen.getByRole('group', { name: 'CSS' }).element())
    expect(css.display).toBe('grid')
    expect(css.gap).toBe('24px')
    expect(css.width).toBe('280px')
    expect(css.backgroundColor).toBe('rgb(230, 240, 250)')
    expect(getComputedStyle(screen.getByText('Consumer content').element()).color).toBe(
      'rgb(20, 60, 90)'
    )
    const inline = getComputedStyle(screen.getByRole('group', { name: 'Inline' }).element())
    expect(inline.gap).toBe('29px')
    expect(inline.color).toBe('rgb(90, 80, 70)')
    await expect.element(screen.getByTestId('hidden-group')).not.toBeVisible()
  }
)
