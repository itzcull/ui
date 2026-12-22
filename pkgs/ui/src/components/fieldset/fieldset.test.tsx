import '../../../fixtures/consumer/src/fieldset-consumer.css'
import { createRef, useState, type CSSProperties } from 'react'
import * as Public from '@cullenlabs/ui/fieldset'
import { Fieldset } from '@cullenlabs/ui/fieldset'
import { Field } from '@cullenlabs/ui/field'
import { Input } from '@cullenlabs/ui/input'
import { FieldsetContractExample } from '../../../fixtures/consumer/src/fieldset-example'
import '@cullenlabs/ui/styles.css'
import { render } from 'vitest-browser-react'

// Consumers rely on public composition and the resulting accessible group, not wrapper internals.
it('names an explicit group from its Legend without injecting content', async () => {
  const screen = await render(
    <Fieldset.Root>
      <Fieldset.Legend>Delivery address</Fieldset.Legend>
      <span>Caller content</span>
    </Fieldset.Root>
  )
  const group = screen.getByRole('group', { name: 'Delivery address' }).element()
  expect(group.tagName).toBe('FIELDSET')
  expect(group.children).toHaveLength(2)
  expect(group.firstElementChild?.tagName).toBe('DIV')
  expect(group.getAttribute('aria-labelledby')).toBe(group.firstElementChild?.id)
  expect(group.querySelector('[data-slot], legend')).toBeNull()
  expect(getComputedStyle(group).gap).toBe('24px')
  expect(getComputedStyle(group).borderTopWidth).toBe('0px')
})

it('exports exactly the two installed parts', () => {
  expect(Object.keys(Public)).toEqual(['Fieldset'])
  expect(Object.keys(Fieldset).sort()).toEqual(['Legend', 'Root'])
})

it('keeps independent and nested group names scoped through legend updates and removal', async () => {
  function Example() {
    const [name, setName] = useState('Primary address')
    const [shown, setShown] = useState(true)
    return (
      <>
        <button onClick={() => setName('Work address')}>Rename</button>
        <button onClick={() => setShown(!shown)}>Toggle legend</button>
        <Fieldset.Root data-testid="primary">
          {shown && <Fieldset.Legend id="explicit-address">{name}</Fieldset.Legend>}
          <Fieldset.Root>
            <Fieldset.Legend>Nested preferences</Fieldset.Legend>
          </Fieldset.Root>
        </Fieldset.Root>
        <Fieldset.Root>
          <Fieldset.Legend>Secondary address</Fieldset.Legend>
        </Fieldset.Root>
      </>
    )
  }
  const screen = await render(<Example />)
  await expect
    .element(screen.getByRole('group', { name: 'Primary address', exact: true }))
    .toHaveAttribute('aria-labelledby', 'explicit-address')
  const nested = screen.getByRole('group', { name: 'Nested preferences', exact: true })
  const other = screen.getByRole('group', { name: 'Secondary address', exact: true })
  expect(nested.element().getAttribute('aria-labelledby')).not.toBe(
    other.element().getAttribute('aria-labelledby')
  )
  await screen.getByRole('button', { name: 'Rename' }).click()
  await expect
    .element(screen.getByRole('group', { name: 'Work address', exact: true }))
    .toBeVisible()
  await screen.getByRole('button', { name: 'Toggle legend' }).click()
  await expect.element(screen.getByTestId('primary')).not.toHaveAttribute('aria-labelledby')
  await expect.element(nested).toBeVisible()
  await expect.element(other).toBeVisible()
  await screen.getByRole('button', { name: 'Toggle legend' }).click()
  await expect
    .element(screen.getByRole('group', { name: 'Work address', exact: true }))
    .toBeVisible()
})

it('propagates caller disability through Fields, retaining edits and independently disabled children', async () => {
  const screen = await render(<FieldsetContractExample />)
  const input = screen.getByRole('textbox', { name: 'Fixture recipient' })
  const box = screen.getByRole('checkbox', { name: 'Fixture updates' })
  const locked = screen.getByRole('textbox', { name: 'Fixture locked' })
  await expect.element(input).toHaveAccessibleDescription('Who receives the delivery')
  for (const recipient of ['Grace', 'Lin']) {
    await input.fill(recipient)
    await box.click()
    await box.click()
    await screen.getByRole('button', { name: 'Disable fixture group' }).click()
    await expect.element(input).toBeDisabled()
    await expect.element(box).toBeDisabled()
    await expect.element(locked).toBeDisabled()
    const group = screen.getByRole('group', { name: 'Fixture delivery' })
    await expect.element(group).toHaveAttribute('data-disabled')
    await expect.element(group).toHaveAttribute('disabled')
    await screen.getByRole('button', { name: 'Submit fixture group' }).click()
    await expect
      .element(screen.getByRole('status', { name: 'Fixture submission' }))
      .toHaveTextContent('{}')
    await screen.getByRole('button', { name: 'Enable fixture group' }).click()
    await expect.element(input).toBeEnabled()
    await expect.element(input).toHaveValue(recipient)
    await expect.element(box).toBeEnabled()
    await expect.element(box).toBeChecked()
    await expect.element(locked).toBeDisabled()
    await screen.getByRole('button', { name: 'Submit fixture group' }).click()
    await expect
      .element(screen.getByRole('status', { name: 'Fixture submission' }))
      .toHaveTextContent(JSON.stringify({ recipient, updates: 'yes' }))
  }
})

it('leaves per-field validation, labels and errors intact inside a named group', async () => {
  const screen = await render(
    <Fieldset.Root>
      <Fieldset.Legend>Account</Fieldset.Legend>
      <Field.Root
        name="name"
        validationMode="onChange"
        validate={(value) => (value === 'Ada' ? null : 'Enter Ada')}
      >
        <Field.Label>Name</Field.Label>
        <Input defaultValue="Ada" />
        <Field.Description>Your account name</Field.Description>
        <Field.Error />
      </Field.Root>
    </Fieldset.Root>
  )
  const input = screen.getByRole('textbox', { name: 'Name', exact: true })
  await input.fill('Grace')
  await expect.element(screen.getByText('Enter Ada', { exact: true })).toBeVisible()
  await expect.element(input).toHaveAttribute('aria-invalid', 'true')
  await input.fill('Ada')
  await expect.element(screen.getByText('Enter Ada', { exact: true })).not.toBeInTheDocument()
  await expect.element(input).toHaveAccessibleDescription('Your account name')
  await expect.element(screen.getByRole('group', { name: 'Account', exact: true })).toBeVisible()
})

it('forwards both parts refs, render forms, state classes/styles and native events without extra DOM', async () => {
  const root = createRef<HTMLElement>()
  const legend = createRef<HTMLDivElement>()
  const elementRoot = createRef<HTMLElement>()
  const elementLegend = createRef<HTMLDivElement>()
  const events: string[] = []
  const screen = await render(
    <>
      <Fieldset.Root
        ref={root}
        disabled
        title="Caller root"
        className={(state) => (state.disabled ? 'consumer-fieldset' : undefined)}
        style={(state) => ({ gap: state.disabled ? 37 : 0 })}
        render={(props, state) => (
          <section {...props} role="group" data-consumer-disabled={state.disabled} />
        )}
        onClick={() => events.push('root')}
      >
        <Fieldset.Legend
          ref={legend}
          id="rendered-label"
          title="Caller legend"
          className={(state) => (state.disabled ? 'consumer-fieldset-legend' : undefined)}
          style={(state) => ({ fontSize: state.disabled ? 23 : 0 })}
          render={(props, state) => <div {...props} data-consumer-disabled={state.disabled} />}
          onClick={() => events.push('legend')}
        >
          Callback label
        </Fieldset.Legend>
      </Fieldset.Root>
      <Fieldset.Root
        ref={elementRoot}
        render={<section role="group" />}
        className="consumer-fieldset"
        style={{ gap: 19 }}
        onClick={() => events.push('element-root')}
      >
        <Fieldset.Legend
          ref={elementLegend}
          render={<div />}
          className="consumer-fieldset-legend"
          style={{ fontSize: 21 }}
          onClick={() => events.push('element-legend')}
        >
          Element label
        </Fieldset.Legend>
      </Fieldset.Root>
    </>
  )
  const callback = screen.getByRole('group', { name: 'Callback label' }).element()
  expect(root.current).toBe(callback)
  expect(legend.current).toBe(callback.firstElementChild)
  expect(callback.tagName).toBe('SECTION')
  expect(callback.children).toHaveLength(1)
  expect(callback.querySelector('[data-slot]')).toBeNull()
  expect(callback.getAttribute('aria-labelledby')).toBe('rendered-label')
  expect(callback.getAttribute('title')).toBe('Caller root')
  expect(legend.current?.getAttribute('title')).toBe('Caller legend')
  expect(callback.getAttribute('data-consumer-disabled')).toBe('true')
  expect(legend.current?.getAttribute('data-consumer-disabled')).toBe('true')
  expect(getComputedStyle(callback).gap).toBe('37px')
  expect(getComputedStyle(callback).display).toBe('grid')
  expect(getComputedStyle(legend.current!).fontSize).toBe('23px')
  expect(getComputedStyle(legend.current!).fontWeight).toBe('700')
  const element = screen.getByRole('group', { name: 'Element label' }).element()
  expect(elementRoot.current).toBe(element)
  expect(elementLegend.current).toBe(element.firstElementChild)
  expect(getComputedStyle(element).gap).toBe('19px')
  expect(getComputedStyle(elementLegend.current!).fontSize).toBe('21px')
  await screen.getByText('Callback label', { exact: true }).click()
  await screen.getByText('Element label', { exact: true }).click()
  expect(events).toEqual(['legend', 'root', 'element-legend', 'element-root'])
})

it.each(['light', 'dark'])(
  'keeps defaults, earlier CSS, scoped inheritance and native hidden effective in %s',
  async (theme) => {
    document.documentElement.classList.toggle('dark', theme === 'dark')
    const scope: CSSProperties & { '--foreground': string } = {
      '--foreground': 'rgb(24, 50, 70)',
      color: 'var(--foreground)',
      fontFamily: 'monospace'
    }
    const screen = await render(
      <div style={scope}>
        <Fieldset.Root disabled>
          <Fieldset.Legend>Default group</Fieldset.Legend>
          <span>Content</span>
        </Fieldset.Root>
        <Fieldset.Root className="consumer-fieldset">
          <Fieldset.Legend className="consumer-fieldset-legend">Custom group</Fieldset.Legend>
        </Fieldset.Root>
        <Fieldset.Root hidden data-testid="hidden-root">
          <Fieldset.Legend>Hidden group</Fieldset.Legend>
        </Fieldset.Root>
        <Fieldset.Root aria-label="No visible legend">
          <Fieldset.Legend hidden data-testid="hidden-legend">
            Hidden legend
          </Fieldset.Legend>
        </Fieldset.Root>
      </div>
    )
    const group = screen.getByRole('group', { name: 'Default group' }).element()
    const style = getComputedStyle(group)
    expect(style.display).toBe('flex')
    expect(style.flexDirection).toBe('column')
    expect(style.gap).toBe('24px')
    expect(style.padding).toBe('0px')
    expect(style.margin).toBe('0px')
    expect(style.minWidth).toBe('0px')
    expect(style.borderTopWidth).toBe('0px')
    expect(style.color).toBe('rgb(24, 50, 70)')
    expect(style.opacity).toBe('1')
    const legend = getComputedStyle(group.firstElementChild!)
    expect(legend.fontSize).toBe('16px')
    expect(legend.fontWeight).toBe('500')
    expect(legend.fontFamily).toBe('monospace')
    expect(legend.marginBottom).toBe('0px')
    expect(legend.color).toBe(style.color)
    expect(legend.opacity).toBe('1')
    const custom = screen.getByRole('group', { name: 'Custom group' }).element()
    expect(getComputedStyle(custom).gap).toBe('32px')
    expect(getComputedStyle(custom).padding).toBe('12px')
    expect(getComputedStyle(custom).borderTopWidth).toBe('2px')
    expect(getComputedStyle(custom.firstElementChild!).color).toBe('rgb(90, 40, 70)')
    await expect.element(screen.getByTestId('hidden-root')).not.toBeVisible()
    await expect.element(screen.getByTestId('hidden-legend')).not.toBeVisible()
  }
)
