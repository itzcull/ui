import { createRef, useState } from 'react'
import { userEvent } from 'vitest/browser'
import { render, renderHook } from 'vitest-browser-react'
import { Select } from '@cullenlabs/ui/select'
import { Field } from '@cullenlabs/ui/field'
import { Fieldset } from '@cullenlabs/ui/fieldset'
import { Form } from '@cullenlabs/ui/form'
import { Select as Upstream } from '@base-ui/react/select'
import '@cullenlabs/ui/styles.css'

const fruits = { apple: 'Apple', pear: 'Pear', plum: 'Plum' }
function Options() {
  return (
    <Select.Portal>
      <Select.Positioner alignItemWithTrigger={false} sideOffset={6} align="start">
        <Select.Popup>
          <Select.List>
            <Select.Group>
              <Select.GroupLabel>Fruit choices</Select.GroupLabel>
              {Object.entries(fruits).map(([value, label]) => (
                <Select.Item key={value} value={value}>
                  <Select.ItemText>{label}</Select.ItemText>
                  <Select.ItemIndicator>✓</Select.ItemIndicator>
                </Select.Item>
              ))}
            </Select.Group>
            <Select.Separator />
          </Select.List>
        </Select.Popup>
      </Select.Positioner>
    </Select.Portal>
  )
}
function ControlledMultiple() {
  const [value, setValue] = useState<string[]>([])
  const [open, setOpen] = useState(false)
  return (
    <form data-testid="form">
      <Select.Root
        multiple
        value={value}
        onValueChange={setValue}
        open={open}
        onOpenChange={setOpen}
        items={fruits}
        name="fruit"
      >
        <Select.Label>Fruits</Select.Label>
        <Select.Trigger>
          <Select.Value placeholder="Choose fruits" />
          <Select.Icon>↓</Select.Icon>
        </Select.Trigger>
        <Options />
      </Select.Root>
      <button type="button" onClick={() => setValue(['plum'])}>
        Choose plum externally
      </button>
      <button type="button" onClick={() => setOpen(true)}>
        Open externally
      </button>
    </form>
  )
}

function ControlledSingle() {
  const [value, setValue] = useState<string | null>(null)
  const [open, setOpen] = useState(false)
  return (
    <form data-testid="single-form">
      <Select.Root
        value={value}
        onValueChange={setValue}
        open={open}
        onOpenChange={setOpen}
        items={fruits}
        name="fruit"
      >
        <Select.Label>Controlled fruit</Select.Label>
        <Select.Trigger>
          <Select.Value placeholder="Choose fruit" />
        </Select.Trigger>
        <Options />
      </Select.Root>
      <button type="button" onClick={() => setValue('pear')}>
        Set single pear
      </button>
      <button type="button" onClick={() => setValue(null)}>
        Clear single fruit
      </button>
      <button type="button" onClick={() => setOpen(true)}>
        Open single fruit
      </button>
      <output data-testid="single-open">{String(open)}</output>
    </form>
  )
}

// Consumers depend on the public parts: real input, displayed labels and submitted values,
// not wrapper internals or mocked positioning.
describe('Select public selection', () => {
  it('exposes exactly the installed parts without implicit composition', async () => {
    expect(Object.keys(Select).sort()).toEqual(Object.keys(Upstream).sort())
    for (const part of ['Root', 'Label', 'Portal', 'Backdrop', 'List', 'Arrow'] as const)
      expect(Select[part]).toBe(Upstream[part])
    const screen = await render(
      <Select.Root>
        <Select.Trigger aria-label="Bare select" />
      </Select.Root>
    )
    expect(
      screen.container.querySelector('svg, [data-slot], [data-size], [data-align-trigger]')
    ).toBeNull()
    expect(screen.getByRole('combobox').element().children).toHaveLength(0)
    expect(getComputedStyle(screen.getByRole('combobox').element()).height).toBe('36px')
  })

  it('divides sections horizontally and stretches a vertical divider in a caller-owned row', async () => {
    const screen = await render(
      <>
        <div style={{ width: 240 }}>
          <Select.Separator aria-label="Sections" />
        </div>
        <div style={{ display: 'flex', alignItems: 'center', height: 48 }}>
          <span>Before</span>
          <Select.Separator aria-label="Actions" orientation="vertical" />
          <span>After</span>
        </div>
      </>
    )
    const horizontal = screen.getByRole('separator', { name: 'Sections' })
    const vertical = screen.getByRole('separator', { name: 'Actions' })
    await expect.element(horizontal).toHaveAttribute('aria-orientation', 'horizontal')
    expect(horizontal.element().getBoundingClientRect().height).toBe(1)
    expect(horizontal.element().getBoundingClientRect().width).toBe(248)
    expect(getComputedStyle(horizontal.element()).marginInline).toBe('-4px')
    expect(getComputedStyle(horizontal.element()).marginBlock).toBe('4px')
    await expect.element(vertical).toHaveAttribute('aria-orientation', 'vertical')
    expect(vertical.element().getBoundingClientRect().height).toBe(48)
    expect(vertical.element().getBoundingClientRect().width).toBe(1)
    expect(getComputedStyle(vertical.element()).flexShrink).toBe('0')
    expect(getComputedStyle(vertical.element()).marginInline).toBe('4px')
    expect(getComputedStyle(vertical.element()).marginBlock).toBe('0px')
  })

  it('selects and reselects a single fruit by pointer and keyboard with labels and FormData', async () => {
    const screen = await render(
      <form data-testid="form">
        <Select.Root<string> items={fruits} name="fruit">
          <Select.Label>Fruit</Select.Label>
          <Select.Trigger>
            <Select.Value placeholder="Choose fruit" />
            <Select.Icon>↓</Select.Icon>
          </Select.Trigger>
          <Options />
        </Select.Root>
      </form>
    )
    const trigger = screen.getByRole('combobox', { name: 'Fruit', exact: true })
    const data = () =>
      new FormData(screen.getByTestId('form').element() as HTMLFormElement).get('fruit')
    await expect.element(trigger).toHaveTextContent('Choose fruit')
    await trigger.click()
    await expect.element(screen.getByRole('group', { name: 'Fruit choices' })).toBeVisible()
    await screen.getByRole('option', { name: 'Pear', exact: true }).click()
    await expect.element(trigger).toHaveTextContent('Pear')
    await expect.element(trigger).toHaveAttribute('aria-expanded', 'false')
    await expect.element(trigger).toHaveFocus()
    expect(data()).toBe('pear')
    await userEvent.keyboard('{ArrowDown}a{Enter}')
    await expect.element(trigger).toHaveTextContent('Apple')
    expect(data()).toBe('apple')
    await trigger.click()
    await expect
      .element(screen.getByRole('option', { name: 'Apple', exact: true }))
      .toHaveAttribute('aria-selected', 'true')
    await screen.getByRole('option', { name: 'Plum', exact: true }).click()
    await expect.element(trigger).toHaveTextContent('Plum')
    expect(data()).toBe('plum')
  })

  it('accepts external single values and opening while preserving subsequent user updates', async () => {
    const screen = await render(<ControlledSingle />)
    const trigger = screen.getByRole('combobox', { name: 'Controlled fruit' })
    const data = () =>
      new FormData(screen.getByTestId('single-form').element() as HTMLFormElement).get('fruit')
    await screen.getByRole('button', { name: 'Set single pear' }).click()
    await expect.element(trigger).toHaveTextContent('Pear')
    expect(data()).toBe('pear')
    await screen.getByRole('button', { name: 'Open single fruit' }).click()
    await expect
      .element(screen.getByRole('option', { name: 'Pear', exact: true }))
      .toHaveAttribute('aria-selected', 'true')
    await screen.getByRole('option', { name: 'Apple', exact: true }).click()
    await expect.element(trigger).toHaveTextContent('Apple')
    await expect.element(screen.getByTestId('single-open')).toHaveTextContent('false')
    expect(data()).toBe('apple')
    await screen.getByRole('button', { name: 'Clear single fruit' }).click()
    await expect.element(trigger).toHaveTextContent('Choose fruit')
    expect(data()).toBe('')
    await trigger.click()
    await userEvent.keyboard('pl')
    await expect.element(screen.getByRole('option', { name: 'Plum', exact: true })).toHaveFocus()
    await userEvent.keyboard('{Enter}')
    await expect.element(trigger).toHaveTextContent('Plum')
    expect(data()).toBe('plum')
  })

  it('validates required selection through Field and submits its native input value', async () => {
    const inputRef = createRef<HTMLInputElement>()
    const submitted: unknown[] = []
    const screen = await render(
      <Form onFormSubmit={(values) => submitted.push(values)}>
        <Field.Root name="fruit">
          <Field.Label>Required fruit</Field.Label>
          <Field.Description>Choose a fruit for delivery</Field.Description>
          <Select.Root<string> required inputRef={inputRef} autoComplete="off" items={fruits}>
            <Select.Trigger>
              <Select.Value placeholder="Choose fruit" />
            </Select.Trigger>
            <Options />
          </Select.Root>
          <Field.Error match="valueMissing">A fruit is required</Field.Error>
        </Field.Root>
        <button type="submit">Submit fruit</button>
      </Form>
    )
    const trigger = screen.getByRole('combobox', { name: 'Required fruit' })
    await expect.element(trigger).toHaveAccessibleDescription('Choose a fruit for delivery')
    expect(inputRef.current).toBeInstanceOf(HTMLInputElement)
    expect(inputRef.current?.autocomplete).toBe('off')
    expect(inputRef.current?.required).toBe(true)
    await screen.getByRole('button', { name: 'Submit fruit' }).click()
    await expect.element(screen.getByText('A fruit is required')).toBeVisible()
    await expect.element(trigger).toHaveFocus()
    expect(submitted).toEqual([])
    await trigger.click()
    await screen.getByRole('option', { name: 'Pear', exact: true }).click()
    expect(inputRef.current?.value).toBe('pear')
    await screen.getByRole('button', { name: 'Submit fruit' }).click()
    expect(submitted).toEqual([{ fruit: 'pear' }])
  })

  it('keeps read-only selection unchanged and inherits Fieldset disability through Field', async () => {
    const readonlyRef = createRef<HTMLInputElement>()
    const disabledRef = createRef<HTMLInputElement>()
    const screen = await render(
      <form data-testid="states-form">
        <Select.Root
          readOnly
          defaultValue="pear"
          items={fruits}
          name="readonly"
          inputRef={readonlyRef}
        >
          <Select.Label>Read-only fruit</Select.Label>
          <Select.Trigger>
            <Select.Value />
          </Select.Trigger>
          <Options />
        </Select.Root>
        <Fieldset.Root disabled>
          <Fieldset.Legend>Unavailable delivery</Fieldset.Legend>
          <Field.Root name="disabled">
            <Field.Label>Disabled fruit</Field.Label>
            <Select.Root defaultValue="apple" items={fruits} inputRef={disabledRef}>
              <Select.Trigger>
                <Select.Value />
              </Select.Trigger>
              <Options />
            </Select.Root>
          </Field.Root>
        </Fieldset.Root>
      </form>
    )
    const readonly = screen.getByRole('combobox', { name: 'Read-only fruit' })
    await readonly.click()
    await userEvent.keyboard('{ArrowDown}a{Enter}')
    await expect.element(readonly).toHaveAttribute('aria-expanded', 'false')
    await expect.element(readonly).toHaveTextContent('Pear')
    expect(readonlyRef.current?.readOnly).toBe(true)
    await expect.element(screen.getByRole('combobox', { name: 'Disabled fruit' })).toBeDisabled()
    expect(disabledRef.current?.disabled).toBe(true)
    expect([
      ...new FormData(screen.getByTestId('states-form').element() as HTMLFormElement)
    ]).toEqual([['readonly', 'pear']])
  })

  it('compares object choices by identity keys and serializes actual user selection', async () => {
    type Fruit = { id: number; name: string }
    const choices: Fruit[] = [
      { id: 1, name: 'Apple' },
      { id: 2, name: 'Pear' }
    ]
    const screen = await render(
      <form data-testid="objects-form">
        <Select.Root<Fruit>
          name="fruit"
          defaultValue={{ id: 2, name: 'Pear' }}
          itemToStringLabel={(fruit) => fruit.name}
          itemToStringValue={(fruit) => String(fruit.id)}
          isItemEqualToValue={(fruit, value) => fruit.id === value.id}
        >
          <Select.Label>Object fruit</Select.Label>
          <Select.Trigger>
            <Select.Value />
          </Select.Trigger>
          <Select.Portal>
            <Select.Positioner alignItemWithTrigger={false}>
              <Select.Popup>
                <Select.List>
                  {choices.map((fruit) => (
                    <Select.Item key={fruit.id} value={fruit}>
                      <Select.ItemText>{fruit.name}</Select.ItemText>
                    </Select.Item>
                  ))}
                </Select.List>
              </Select.Popup>
            </Select.Positioner>
          </Select.Portal>
        </Select.Root>
      </form>
    )
    const trigger = screen.getByRole('combobox', { name: 'Object fruit' })
    const data = () =>
      new FormData(screen.getByTestId('objects-form').element() as HTMLFormElement).get('fruit')
    await expect.element(trigger).toHaveTextContent('Pear')
    expect(data()).toBe('2')
    await trigger.click()
    await expect
      .element(screen.getByRole('option', { name: 'Pear' }))
      .toHaveAttribute('aria-selected', 'true')
    await screen.getByRole('option', { name: 'Apple' }).click()
    await expect.element(trigger).toHaveTextContent('Apple')
    expect(data()).toBe('1')
  })

  it.each([false, true])(
    'resolves array item labels including null with grouped=%s',
    async (grouped) => {
      const choices = [
        { value: null, label: 'No fruit' },
        { value: 'pear', label: 'Pear' }
      ]
      const screen = await render(
        <form data-testid="nullable-form">
          <Select.Root<string>
            name="fruit"
            items={grouped ? [{ label: 'Choices', items: choices }] : choices}
          >
            <Select.Label>Nullable fruit</Select.Label>
            <Select.Trigger>
              <Select.Value placeholder="Placeholder" />
            </Select.Trigger>
            <Select.Portal>
              <Select.Positioner alignItemWithTrigger={false}>
                <Select.Popup>
                  <Select.List>
                    {choices.map((fruit) => (
                      <Select.Item key={fruit.label} value={fruit.value}>
                        <Select.ItemText>{fruit.label}</Select.ItemText>
                      </Select.Item>
                    ))}
                  </Select.List>
                </Select.Popup>
              </Select.Positioner>
            </Select.Portal>
          </Select.Root>
        </form>
      )
      const trigger = screen.getByRole('combobox', { name: 'Nullable fruit' })
      const data = () =>
        new FormData(screen.getByTestId('nullable-form').element() as HTMLFormElement).get('fruit')
      await expect.element(trigger).toHaveTextContent('No fruit')
      expect(data()).toBe('')
      await trigger.click()
      await screen.getByRole('option', { name: 'Pear', exact: true }).click()
      await expect.element(trigger).toHaveTextContent('Pear')
      expect(data()).toBe('pear')
      await trigger.click()
      await screen.getByRole('option', { name: 'No fruit' }).click()
      await expect.element(trigger).toHaveTextContent('No fruit')
      expect(data()).toBe('')
    }
  )

  it('cancels a value change independently while permitting another selection', async () => {
    const screen = await render(
      <form data-testid="cancel-value-form">
        <Select.Root<string, true>
          multiple
          name="fruit"
          items={fruits}
          defaultValue={['apple']}
          onValueChange={(next, details) => {
            if (next.includes('pear')) details.cancel()
          }}
        >
          <Select.Label>Value policy</Select.Label>
          <Select.Trigger>
            <Select.Value />
          </Select.Trigger>
          <Options />
        </Select.Root>
      </form>
    )
    await screen.getByRole('combobox', { name: 'Value policy' }).click()
    await screen.getByRole('option', { name: 'Pear', exact: true }).click()
    await expect
      .element(screen.getByRole('option', { name: 'Pear', exact: true }))
      .toHaveAttribute('aria-selected', 'false')
    const data = () =>
      new FormData(screen.getByTestId('cancel-value-form').element() as HTMLFormElement).getAll(
        'fruit'
      )
    expect(data()).toEqual(['apple'])
    await screen.getByRole('option', { name: 'Plum', exact: true }).click()
    await expect
      .element(screen.getByRole('option', { name: 'Plum', exact: true }))
      .toHaveAttribute('aria-selected', 'true')
    expect(data()).toEqual(['apple', 'plum'])
  })

  it('cancels opening independently while an unrestricted control opens and selects', async () => {
    const screen = await render(
      <>
        <Select.Root
          onOpenChange={(open, details) => {
            if (open) details.cancel()
          }}
        >
          <Select.Trigger aria-label="Blocked opening">
            <Select.Value placeholder="Blocked" />
          </Select.Trigger>
          <Options />
        </Select.Root>
        <Select.Root items={fruits}>
          <Select.Trigger aria-label="Permitted opening">
            <Select.Value placeholder="Permitted" />
          </Select.Trigger>
          <Options />
        </Select.Root>
      </>
    )
    const blocked = screen.getByRole('combobox', { name: 'Blocked opening' })
    await blocked.click()
    await expect.element(blocked).toHaveAttribute('aria-expanded', 'false')
    const permitted = screen.getByRole('combobox', { name: 'Permitted opening' })
    await permitted.click()
    await expect.element(permitted).toHaveAttribute('aria-expanded', 'true')
    await screen.getByRole('option', { name: 'Pear', exact: true }).click()
    await expect.element(permitted).toHaveTextContent('Pear')
    await expect.element(permitted).toHaveAttribute('aria-expanded', 'false')
  })

  it('lets a native item handler veto Enter without canceling value or open events', async () => {
    const screen = await render(
      <form data-testid="native-veto-form">
        <Select.Root<string, true> multiple name="fruit" items={fruits}>
          <Select.Trigger aria-label="Native policy">
            <Select.Value placeholder="Choose fruit" />
          </Select.Trigger>
          <Select.Portal>
            <Select.Positioner alignItemWithTrigger={false}>
              <Select.Popup>
                <Select.List>
                  <Select.Item
                    value="pear"
                    onKeyDown={(event) => {
                      if (event.key === 'Enter') event.preventBaseUIHandler()
                    }}
                  >
                    <Select.ItemText>Pear</Select.ItemText>
                  </Select.Item>
                  <Select.Item value="plum">
                    <Select.ItemText>Plum</Select.ItemText>
                  </Select.Item>
                </Select.List>
              </Select.Popup>
            </Select.Positioner>
          </Select.Portal>
        </Select.Root>
      </form>
    )
    await screen.getByRole('combobox', { name: 'Native policy' }).click()
    await userEvent.keyboard('pe')
    const pear = screen.getByRole('option', { name: 'Pear', exact: true })
    await expect.element(pear).toHaveFocus()
    await userEvent.keyboard('{Enter}')
    await expect.element(pear).toHaveAttribute('aria-selected', 'false')
    const data = () =>
      new FormData(screen.getByTestId('native-veto-form').element() as HTMLFormElement).getAll(
        'fruit'
      )
    expect(data()).toEqual([])
    await userEvent.keyboard('{ArrowDown}')
    await expect.element(screen.getByRole('option', { name: 'Plum', exact: true })).toHaveFocus()
    await userEvent.keyboard('{Enter}')
    expect(data()).toEqual(['plum'])
  })

  it('honors the caller portal container, final focus and manual unmount ownership', async () => {
    const container = createRef<HTMLDivElement>()
    const finalFocus = createRef<HTMLButtonElement>()
    const actions = createRef<Select.Root.Actions>()
    const completed: boolean[] = []
    const screen = await render(
      <>
        <button ref={finalFocus}>After selection</button>
        <div ref={container} data-testid="portal-container" />
        <Select.Root
          defaultValue="pear"
          items={fruits}
          actionsRef={actions}
          onOpenChangeComplete={(open) => completed.push(open)}
        >
          <Select.Trigger aria-label="Manual lifecycle">
            <Select.Value />
          </Select.Trigger>
          <Select.Portal container={container}>
            <Select.Backdrop data-testid="backdrop" />
            <Select.Positioner alignItemWithTrigger={false} data-testid="manual-positioner">
              <Select.Popup finalFocus={finalFocus} data-testid="manual-popup">
                <Select.Arrow data-testid="arrow" />
                <Select.List>
                  <Select.Item value="pear">
                    <Select.ItemText>Pear</Select.ItemText>
                    <Select.ItemIndicator keepMounted>✓</Select.ItemIndicator>
                  </Select.Item>
                </Select.List>
              </Select.Popup>
            </Select.Positioner>
          </Select.Portal>
        </Select.Root>
      </>
    )
    const trigger = screen.getByRole('combobox', { name: 'Manual lifecycle' })
    await trigger.click()
    await expect.element(screen.getByTestId('manual-popup')).toBeVisible()
    expect(container.current?.contains(screen.getByTestId('manual-popup').element())).toBe(true)
    await expect.element(screen.getByTestId('arrow')).toHaveAttribute('aria-hidden', 'true')
    await expect.poll(() => completed).toEqual([true])
    await userEvent.keyboard('{Escape}')
    await expect.element(trigger).toHaveAttribute('aria-expanded', 'false')
    await expect.element(screen.getByTestId('manual-popup')).toHaveAttribute('data-closed')
    await expect.element(screen.getByTestId('manual-positioner')).not.toHaveAttribute('hidden')
    await expect.element(screen.getByTestId('backdrop')).not.toHaveAttribute('hidden')
    expect(container.current?.contains(screen.getByTestId('manual-popup').element())).toBe(true)
    expect(completed).toEqual([true])
    const manualActions = actions.current
    expect(manualActions).not.toBeNull()
    if (!manualActions) throw new Error('Select did not expose its public unmount action')
    // The renderer owns act bookkeeping; an outside click would change return-focus policy.
    const boundary = await renderHook(() => manualActions)
    await boundary.act(() => boundary.result.current.unmount())
    // Native forceMount can retain DOM after releasing manual mount ownership.
    await expect.element(screen.getByTestId('manual-positioner')).not.toBeVisible()
    await expect.element(screen.getByTestId('manual-popup')).not.toBeVisible()
    await expect.element(screen.getByTestId('backdrop')).not.toBeVisible()
    await expect.element(screen.getByRole('button', { name: 'After selection' })).toHaveFocus()
    await expect.poll(() => completed).toEqual([true, false])
    await trigger.click()
    await expect.element(screen.getByTestId('manual-popup')).toBeVisible()
    await expect.poll(() => completed).toEqual([true, false, true])
    await expect
      .element(screen.getByRole('option', { name: 'Pear', exact: true }))
      .toHaveAttribute('aria-selected', 'true')
    await screen.getByRole('option', { name: 'Pear', exact: true }).click()
    await expect.element(trigger).toHaveTextContent('Pear')
    await expect.element(trigger).toHaveAttribute('aria-expanded', 'false')
    await boundary.act(() => boundary.result.current.unmount())
    await expect.element(screen.getByTestId('manual-popup')).not.toBeVisible()
    await expect.element(screen.getByRole('button', { name: 'After selection' })).toHaveFocus()
    await expect.poll(() => completed).toEqual([true, false, true, false])
  })

  it('updates multiple selections repeatedly and accepts external value and open changes', async () => {
    const screen = await render(<ControlledMultiple />)
    const trigger = screen.getByRole('combobox', { name: 'Fruits', exact: true })
    const data = () =>
      new FormData(screen.getByTestId('form').element() as HTMLFormElement).getAll('fruit')
    await trigger.click()
    await screen.getByRole('option', { name: 'Apple', exact: true }).click()
    await screen.getByRole('option', { name: 'Pear', exact: true }).click()
    await expect.element(trigger).toHaveTextContent('Apple, Pear')
    expect(data()).toEqual(['apple', 'pear'])
    await userEvent.keyboard('{Escape}')
    await expect.element(trigger).toHaveFocus()
    await userEvent.keyboard('{ArrowDown}pe')
    const pear = screen.getByRole('option', { name: 'Pear', exact: true })
    await expect.element(pear).toHaveAttribute('data-highlighted')
    await expect.element(pear).toHaveFocus()
    await userEvent.keyboard('{Enter}')
    await expect.element(pear).toHaveAttribute('aria-selected', 'false')
    expect(data()).toEqual(['apple'])
    await userEvent.keyboard('{Escape}')
    await screen.getByRole('button', { name: 'Choose plum externally' }).click()
    await expect.element(trigger).toHaveTextContent('Plum')
    expect(data()).toEqual(['plum'])
    await screen.getByRole('button', { name: 'Open externally' }).click()
    await expect
      .element(screen.getByRole('option', { name: 'Plum', exact: true }))
      .toHaveAttribute('aria-selected', 'true')
    await screen.getByRole('option', { name: 'Apple', exact: true }).click()
    expect(data()).toEqual(['plum', 'apple'])
  })
})
