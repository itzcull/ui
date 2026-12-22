import '../../../fixtures/consumer/src/combobox-consumer.css'
import { createRef, useRef, useState, type ReactNode } from 'react'
import { userEvent } from 'vitest/browser'
import { render } from 'vitest-browser-react'
import * as Public from '@cullenlabs/ui/combobox'
import { Combobox } from '@cullenlabs/ui/combobox'
import { Combobox as Upstream } from '@base-ui/react/combobox'
import { Field } from '@cullenlabs/ui/field'
import {
  ComboboxContractExample,
  ComboboxScrollableExample
} from '../../../fixtures/consumer/src/combobox-example'
import '@cullenlabs/ui/styles.css'

const fruits = ['Apple', 'Apricot', 'Pear']
function Options({
  children,
  keepMounted = false
}: {
  children?: ReactNode
  keepMounted?: boolean
}) {
  return (
    <Combobox.Portal keepMounted={keepMounted}>
      <Combobox.Positioner align="start" sideOffset={6}>
        <Combobox.Popup data-testid="popup">
          <Combobox.Empty>No choices</Combobox.Empty>
          <Combobox.List>
            {children ??
              ((fruit: string) => (
                <Combobox.Item key={fruit} value={fruit}>
                  {fruit}
                  <Combobox.ItemIndicator>✓</Combobox.ItemIndicator>
                </Combobox.Item>
              ))}
          </Combobox.List>
        </Combobox.Popup>
      </Combobox.Positioner>
    </Combobox.Portal>
  )
}
function Selection() {
  return (
    <Combobox.Value>
      {(value: string | null) => <output data-testid="selection">{value ?? 'None'}</output>}
    </Combobox.Value>
  )
}

// Exercise the public composition: selected values, forms and presentation are consumer promises.
describe('Combobox public selection', () => {
  it('exposes the exact installed runtime and leaves composition to the caller', async () => {
    expect(Object.keys(Public)).toEqual(['Combobox'])
    expect(Object.keys(Combobox).sort()).toEqual(Object.keys(Upstream).sort())
    for (const part of [
      'Root',
      'Label',
      'Value',
      'Trigger',
      'Status',
      'Portal',
      'Backdrop',
      'Arrow',
      'Group',
      'Row',
      'Collection',
      'Clear',
      'useFilter',
      'useFilteredItems'
    ] as const)
      expect(Combobox[part]).toBe(Upstream[part])
    const screen = await render(
      <Combobox.Root>
        <Combobox.Input aria-label="Only input" />
      </Combobox.Root>
    )
    expect(screen.container.querySelectorAll('input[role=combobox]')).toHaveLength(1)
    expect(screen.container.querySelector('button, svg, [data-slot], [data-chips]')).toBeNull()
  })

  it('keeps selected value separate from typed text, filters, highlights and submits selection', async () => {
    const highlighted = vi.fn()
    const changed = vi.fn()
    const screen = await render(
      <form data-testid="form">
        <Field.Root>
          <Field.Label>Fruit</Field.Label>
          <Combobox.Root
            items={fruits}
            name="fruit"
            onValueChange={changed}
            onItemHighlighted={highlighted}
          >
            <Combobox.Input />
            <Selection />
            <Combobox.Clear aria-label="Clear fruit">×</Combobox.Clear>
            <Options />
          </Combobox.Root>
        </Field.Root>
      </form>
    )
    const input = screen.getByRole('combobox', { name: 'Fruit' })
    await input.fill('Ap')
    await expect.element(screen.getByRole('option')).toHaveLength(2)
    await expect.element(screen.getByTestId('selection')).toHaveTextContent('None')
    await userEvent.keyboard('{ArrowDown}{Enter}')
    await expect.element(input).toHaveValue('Apple')
    await expect.element(input).toHaveFocus()
    await expect.element(input).toHaveAttribute('aria-expanded', 'false')
    await expect.element(screen.getByTestId('selection')).toHaveTextContent('Apple')
    expect(new FormData(screen.getByTestId('form').element() as HTMLFormElement).get('fruit')).toBe(
      'Apple'
    )
    await expect.element(screen.getByTestId('popup')).not.toBeInTheDocument()
    expect(changed.mock.calls.at(-1)?.[1].reason).toBe('item-press')
    expect(
      highlighted.mock.calls.some(
        ([item, details]) => item === 'Apple' && details.reason === 'keyboard'
      )
    ).toBe(true)
    await input.fill('P')
    await expect.element(screen.getByTestId('selection')).toHaveTextContent('Apple')
    await screen.getByRole('option', { name: 'Pear' }).hover()
    expect(
      highlighted.mock.calls.some(
        ([item, details]) => item === 'Pear' && details.reason === 'pointer'
      )
    ).toBe(true)
    await screen.getByRole('option', { name: 'Pear' }).click()
    await expect.element(screen.getByTestId('popup')).not.toBeInTheDocument()
    await screen.getByRole('button', { name: 'Clear fruit' }).click()
    await expect.element(screen.getByTestId('selection')).toHaveTextContent('None')
    await expect.element(input).toHaveValue('')
    expect(changed.mock.calls.at(-1)?.[0]).toBeNull()
    expect(changed.mock.calls.at(-1)?.[1].reason).toBe('clear-press')
    await input.click()
    await userEvent.type(input, 'zzz')
    await expect.element(screen.getByText('No choices')).toBeVisible()
    await expect.element(screen.getByText('No choices')).toHaveAttribute('aria-live', 'polite')
  })

  it('associates Label with a select-like Trigger and prevents disabled item activation', async () => {
    const screen = await render(
      <Combobox.Root>
        <Combobox.Label>Choose fruit</Combobox.Label>
        <Combobox.Trigger>
          <Combobox.Value placeholder="Select" />
          <Combobox.Icon>↓</Combobox.Icon>
        </Combobox.Trigger>
        <Combobox.Portal>
          <Combobox.Positioner>
            <Combobox.Popup>
              <Combobox.Input aria-label="Search choices" />
              <Combobox.List>
                <Combobox.Item value="Apple" disabled>
                  Apple
                </Combobox.Item>
                <Combobox.Item value="Pear">Pear</Combobox.Item>
              </Combobox.List>
            </Combobox.Popup>
          </Combobox.Positioner>
        </Combobox.Portal>
      </Combobox.Root>
    )
    const trigger = screen.getByRole('combobox', { name: 'Choose fruit' })
    await trigger.click()
    await expect.element(screen.getByRole('combobox', { name: 'Search choices' })).toHaveFocus()
    await expect
      .element(screen.getByRole('option', { name: 'Apple' }))
      .toHaveAttribute('aria-disabled', 'true')
    await userEvent.keyboard('{ArrowDown}')
    await expect
      .element(screen.getByRole('option', { name: 'Apple' }))
      .toHaveAttribute('data-highlighted')
    await userEvent.keyboard('{Enter}')
    await expect.element(trigger).toHaveTextContent('Select')
    await userEvent.keyboard('{ArrowDown}')
    await expect
      .element(screen.getByRole('option', { name: 'Pear' }))
      .toHaveAttribute('data-highlighted')
    await userEvent.keyboard('{Enter}')
    await expect.element(trigger).toHaveTextContent('Pear')
    await expect.element(trigger).toHaveFocus()
    await trigger.click()
    await expect.element(screen.getByRole('combobox', { name: 'Search choices' })).toHaveFocus()
    await userEvent.keyboard('{Escape}')
    await expect.element(trigger).toHaveAttribute('aria-expanded', 'false')
  })

  it.each(['open', 'value', 'item', 'input'] as const)(
    'honors independent uncontrolled %s cancellation and a permitted control',
    async (policy) => {
      const attempts = vi.fn()
      function Example() {
        const [blocked, setBlocked] = useState(true)
        return (
          <>
            <button onClick={() => setBlocked(false)}>Permit</button>
            <Combobox.Root
              items={fruits}
              onOpenChange={(open, details) => {
                if (policy === 'open' && open && blocked) {
                  attempts(details.reason)
                  details.cancel()
                }
              }}
              onValueChange={(_value, details) => {
                if (policy === 'value' && blocked) {
                  attempts(details.reason)
                  details.cancel()
                }
              }}
              onInputValueChange={(_value, details) => {
                if (policy === 'input' && blocked) {
                  attempts(details.reason)
                  details.cancel()
                }
              }}
            >
              <Combobox.Input aria-label="Policy fruit" />
              <Selection />
              <Options>
                <Combobox.Item
                  value="Apple"
                  onClick={(event) => {
                    if (policy === 'item' && blocked) {
                      attempts('item')
                      event.preventBaseUIHandler()
                    }
                  }}
                >
                  Apple
                </Combobox.Item>
              </Options>
            </Combobox.Root>
          </>
        )
      }
      const screen = await render(<Example />)
      const input = screen.getByRole('combobox', { name: 'Policy fruit' })
      if (policy === 'input') {
        await input.fill('Ap')
        await expect.element(input).toHaveValue('')
      } else {
        await input.click()
        if (policy === 'open') await expect.element(input).toHaveAttribute('aria-expanded', 'false')
        else {
          await screen.getByRole('option', { name: 'Apple' }).click()
          await expect.element(screen.getByTestId('selection')).toHaveTextContent('None')
        }
      }
      expect(attempts).toHaveBeenCalled()
      if (policy !== 'open') await userEvent.keyboard('{Escape}')
      await screen.getByRole('button', { name: 'Permit' }).click()
      if (policy === 'input') {
        await input.fill('Ap')
        await expect.element(input).toHaveValue('Ap')
      } else {
        await input.click()
        await screen.getByRole('option', { name: 'Apple' }).click()
        await expect.element(screen.getByTestId('selection')).toHaveTextContent('Apple')
      }
    }
  )

  it('vetoes uncontrolled Clear selection changes without confusing input text with selected value', async () => {
    const change = vi.fn()
    const screen = await render(
      <Combobox.Root
        defaultValue="Apple"
        onValueChange={(_v, d) => {
          change(d.reason)
          d.cancel()
        }}
      >
        <Combobox.Input aria-label="Retained selection" />
        <Selection />
        <Combobox.Clear aria-label="Clear retained">×</Combobox.Clear>
      </Combobox.Root>
    )
    await screen.getByRole('button', { name: 'Clear retained' }).click()
    expect(change).toHaveBeenCalledWith('clear-press')
    await expect.element(screen.getByTestId('selection')).toHaveTextContent('Apple')
  })

  it.each(['disabled', 'readOnly'] as const)(
    'preserves %s and selected form values',
    async (state) => {
      const screen = await render(
        <form data-testid="form">
          <Combobox.Root name="fruit" defaultValue="Pear" {...{ [state]: true }}>
            <Combobox.Input aria-label="Fixed fruit" />
            <Combobox.Clear aria-label="Clear fixed">×</Combobox.Clear>
            <Selection />
          </Combobox.Root>
        </form>
      )
      const input = screen.getByRole('combobox', { name: 'Fixed fruit' })
      if (state === 'disabled') await expect.element(input).toBeDisabled()
      else {
        await expect.element(input).toHaveAttribute('readonly')
        await screen.getByRole('button', { name: 'Clear fixed' }).click()
      }
      await expect.element(screen.getByTestId('selection')).toHaveTextContent('Pear')
      expect(
        new FormData(screen.getByTestId('form').element() as HTMLFormElement).get('fruit')
      ).toBe(state === 'disabled' ? null : 'Pear')
    }
  )

  it('requires a selection, not arbitrary typed text, for form validity', async () => {
    const screen = await render(
      <form data-testid="form">
        <Combobox.Root required name="fruit" items={fruits}>
          <Combobox.Input aria-label="Required fruit" />
          <Options />
        </Combobox.Root>
      </form>
    )
    const form = screen.getByTestId('form').element() as HTMLFormElement
    expect(form.checkValidity()).toBe(false)
    await screen.getByRole('combobox').fill('Ap')
    expect(form.checkValidity()).toBe(false)
    await screen.getByRole('option', { name: 'Apple', exact: true }).click()
    expect(form.checkValidity()).toBe(true)
  })

  it('renders grouped objects with Collection, locale filtering, status and form mappings', async () => {
    type City = { id: number; name: string }
    const cities = [
      { id: 1, name: 'Paris' },
      { id: 2, name: 'Perth' }
    ]
    const groups = [{ label: 'Cities', items: cities }]
    function Status() {
      const items = Combobox.useFilteredItems<(typeof groups)[number]>()
      return (
        <Combobox.Status>{items.reduce((n, g) => n + g.items.length, 0)} cities</Combobox.Status>
      )
    }
    function Example() {
      const filter = Combobox.useFilter({ sensitivity: 'base' })
      const [value, setValue] = useState<City | null>({ id: 2, name: 'Perth' })
      return (
        <form data-testid="form">
          <Combobox.Root
            items={groups}
            value={value}
            onValueChange={setValue}
            name="city"
            itemToStringLabel={(city) => city.name}
            itemToStringValue={(city) => String(city.id)}
            isItemEqualToValue={(a, b) => a.id === b.id}
            filter={filter.startsWith}
          >
            <Combobox.Input aria-label="City" />
            <Combobox.Portal>
              <Combobox.Positioner>
                <Combobox.Popup>
                  <Status />
                  <Combobox.List>
                    {(group: (typeof groups)[number]) => (
                      <Combobox.Group key={group.label} items={group.items}>
                        <Combobox.GroupLabel>{group.label}</Combobox.GroupLabel>
                        <Combobox.Collection>
                          {(city: City) => (
                            <Combobox.Item key={city.id} value={city}>
                              {city.name}
                              <Combobox.ItemIndicator>✓</Combobox.ItemIndicator>
                            </Combobox.Item>
                          )}
                        </Combobox.Collection>
                      </Combobox.Group>
                    )}
                  </Combobox.List>
                  <Combobox.Separator />
                </Combobox.Popup>
              </Combobox.Positioner>
            </Combobox.Portal>
          </Combobox.Root>
        </form>
      )
    }
    const screen = await render(<Example />)
    await screen.getByRole('combobox').click()
    await expect
      .element(screen.getByRole('option', { name: 'Perth' }))
      .toHaveAttribute('aria-selected', 'true')
    await screen.getByRole('combobox').fill('pá')
    await expect.element(screen.getByText('1 cities')).toHaveAttribute('aria-live', 'polite')
    await expect.element(screen.getByRole('group', { name: 'Cities' })).toBeVisible()
    await screen.getByRole('option', { name: 'Paris' }).click()
    expect(new FormData(screen.getByTestId('form').element() as HTMLFormElement).get('city')).toBe(
      '1'
    )
    await expect.element(screen.getByRole('combobox')).toHaveValue('Paris')
  })

  it.each(['light', 'dark'])(
    'repeats controlled chip selection, removal, keyboard focus, reselection and clear in %s',
    async (theme) => {
      document.documentElement.classList.toggle('dark', theme === 'dark')
      const screen = await render(<ComboboxContractExample />)
      const input = screen.getByRole('combobox', { name: 'Fixture fruits' })
      for (let cycle = 0; cycle < 2; cycle++) {
        await input.click()
        await screen.getByRole('option', { name: 'Apple', exact: true }).click()
        await screen.getByRole('option', { name: 'Pear', exact: true }).click()
        await expect
          .element(screen.getByTestId('fixture-selection'))
          .toHaveTextContent('Apple, Pear')
        await expect
          .element(screen.getByRole('option', { name: 'Apple', exact: true }))
          .toHaveAttribute('aria-selected', 'true')
        await screen.getByRole('button', { name: 'Remove Apple' }).click()
        await expect.element(screen.getByTestId('fixture-selection')).toHaveTextContent('Pear')
        await input.click()
        await screen.getByRole('option', { name: 'Apple', exact: true }).click()
        await input.click()
        await userEvent.keyboard('{ArrowLeft}')
        await expect
          .element(screen.getByRole('button', { name: 'Remove Apple' }).element().parentElement!)
          .toHaveFocus()
        await userEvent.keyboard('{Backspace}')
        await expect.element(screen.getByTestId('fixture-selection')).toHaveTextContent('Pear')
        await screen.getByRole('button', { name: 'Clear fixture fruits' }).click()
        await expect.element(screen.getByTestId('fixture-selection')).toHaveTextContent('None')
      }
      expect(screen.container.querySelector('[data-slot], [data-chips]')).toBeNull()
    }
  )

  it('submits repeated uncontrolled multiple selections and forwards Chip refs, render and callbacks', async () => {
    const chip = createRef<HTMLDivElement>()
    const remove = createRef<HTMLButtonElement>()
    const screen = await render(
      <form data-testid="multiple-form">
        <Combobox.Root multiple name="fruits" items={fruits}>
          <Combobox.Chips>
            <Combobox.Value>
              {(values: string[]) =>
                values.map((value) => (
                  <Combobox.Chip
                    key={value}
                    ref={chip}
                    render={<div data-chip="caller" />}
                    className={(state) => (state.disabled ? 'disabled-chip' : 'enabled-chip')}
                    style={() => ({ letterSpacing: '2px' })}
                  >
                    {value}
                    <Combobox.ChipRemove ref={remove} aria-label={`Remove ${value}`}>
                      ×
                    </Combobox.ChipRemove>
                  </Combobox.Chip>
                ))
              }
            </Combobox.Value>
            <Combobox.Input aria-label="Submitted fruits" />
          </Combobox.Chips>
          <Combobox.Clear aria-label="Clear submitted fruits">×</Combobox.Clear>
          <Options />
        </Combobox.Root>
      </form>
    )
    const values = () =>
      new FormData(screen.getByTestId('multiple-form').element() as HTMLFormElement).getAll(
        'fruits'
      )
    for (let cycle = 0; cycle < 2; cycle++) {
      await screen.getByRole('combobox').click()
      await screen.getByRole('option', { name: 'Apple', exact: true }).click()
      await screen.getByRole('option', { name: 'Pear' }).click()
      expect(values()).toEqual(['Apple', 'Pear'])
      expect(chip.current?.dataset.chip).toBe('caller')
      expect(chip.current?.classList.contains('enabled-chip')).toBe(true)
      expect(getComputedStyle(chip.current!).letterSpacing).toBe('2px')
      expect(remove.current).toBe(screen.getByRole('button', { name: 'Remove Pear' }).element())
      await screen.getByRole('button', { name: 'Remove Apple' }).click()
      expect(values()).toEqual(['Pear'])
      await screen.getByRole('button', { name: 'Clear submitted fruits' }).click()
      expect(values()).toEqual([])
    }
  })

  it('preserves refs, both render forms, callbacks, custom portal, actions and native mounting', async () => {
    const input = createRef<HTMLInputElement>()
    const popup = createRef<HTMLDivElement>()
    const actions = createRef<Combobox.Root.Actions>()
    const complete = vi.fn()
    const target = document.createElement('div')
    document.body.append(target)
    try {
      const screen = await render(
        <Combobox.Root items={fruits} actionsRef={actions} onOpenChangeComplete={complete}>
          <Combobox.Input
            ref={input}
            aria-label="Custom"
            render={<input data-custom="input" />}
            className={(s) => (s.open ? 'open-input' : 'closed-input')}
            style={(s) => ({ letterSpacing: s.open ? '2px' : '1px' })}
          />
          <Combobox.Portal container={target}>
            <Combobox.Backdrop data-testid="backdrop" />
            <Combobox.Positioner>
              <Combobox.Popup
                ref={popup}
                render={(props, state) => (
                  <div {...props} data-custom={state.open ? 'open' : 'closed'} />
                )}
                className={(s) => (s.open ? 'open-popup' : 'closed-popup')}
                style={() => ({ borderRadius: 7 })}
              >
                <Combobox.Arrow data-testid="arrow" />
                <Combobox.List>
                  {(fruit: string) => (
                    <Combobox.Item value={fruit} key={fruit}>
                      {fruit}
                    </Combobox.Item>
                  )}
                </Combobox.List>
              </Combobox.Popup>
            </Combobox.Positioner>
          </Combobox.Portal>
        </Combobox.Root>
      )
      expect(input.current).toBe(screen.getByRole('combobox').element())
      await screen.getByRole('combobox').click()
      await expect.poll(() => popup.current?.dataset.custom).toBe('open')
      expect(target.contains(popup.current)).toBe(true)
      expect(popup.current?.classList.contains('open-popup')).toBe(true)
      expect(getComputedStyle(popup.current!).borderRadius).toBe('7px')
      expect(getComputedStyle(input.current!).letterSpacing).toBe('2px')
      await userEvent.keyboard('{Escape}')
      await expect.element(screen.getByRole('combobox')).toHaveAttribute('aria-expanded', 'false')
      expect(popup.current).not.toBeNull()
      actions.current?.unmount()
      await expect.poll(() => complete.mock.calls.some(([open]) => open === false)).toBe(true)
      await expect.poll(() => popup.current).toBeNull()
    } finally {
      target.remove()
    }
  })

  it('keeps explicitly retained popup hidden and renders grid rows without wrapper structure', async () => {
    const screen = await render(
      <Combobox.Root grid>
        <Combobox.Input aria-label="Grid" />
        <Options keepMounted>
          <Combobox.Row>
            <Combobox.Item value="Apple">Apple</Combobox.Item>
            <Combobox.Item value="Pear">Pear</Combobox.Item>
          </Combobox.Row>
        </Options>
      </Combobox.Root>
    )
    await expect.element(screen.getByTestId('popup')).not.toBeVisible()
    await screen.getByRole('combobox').click()
    await expect.element(screen.getByRole('row')).toBeVisible()
    await userEvent.keyboard('{ArrowDown}{Enter}')
    await expect.element(screen.getByRole('combobox')).toHaveValue('Apple')
    await expect.element(screen.getByTestId('popup')).not.toBeVisible()
  })
})

for (const theme of ['light', 'dark']) {
  describe(`Combobox ${theme} presentation`, () => {
    it('uses one input surface for native groups and chips, including focused invalid and disabled states', async () => {
      document.documentElement.classList.toggle('dark', theme === 'dark')
      const screen = await render(
        <>
          <Combobox.Root>
            <Combobox.Input aria-label="Standalone" />
          </Combobox.Root>
          <Combobox.Root>
            <Combobox.InputGroup data-testid="group">
              <Combobox.Input aria-label="Grouped" aria-invalid="true" />
            </Combobox.InputGroup>
          </Combobox.Root>
          <Combobox.Root multiple>
            <Combobox.Chips data-testid="chips">
              <Combobox.Input aria-label="Chips" aria-invalid="true" />
            </Combobox.Chips>
          </Combobox.Root>
          <Combobox.Root disabled>
            <Combobox.InputGroup data-testid="disabled">
              <Combobox.Input aria-label="Disabled" />
            </Combobox.InputGroup>
          </Combobox.Root>
        </>
      )
      expect(
        getComputedStyle(screen.getByRole('combobox', { name: 'Standalone' }).element()).height
      ).toBe('36px')
      for (const name of ['Grouped', 'Chips']) {
        const input = screen.getByRole('combobox', { name })
        await input.click()
        const css = getComputedStyle(input.element())
        expect(css.borderTopWidth).toBe('0px')
        expect(css.backgroundColor).toBe('rgba(0, 0, 0, 0)')
        expect(css.boxShadow).toBe('none')
        expect(css.fontSize).toBe(matchMedia('(min-width: 768px)').matches ? '14px' : '16px')
      }
      for (const name of ['group', 'chips'])
        expect(getComputedStyle(screen.getByTestId(name).element()).boxShadow).not.toBe('none')
      expect(getComputedStyle(screen.getByTestId('disabled').element()).opacity).toBe('0.5')
      expect(
        getComputedStyle(screen.getByRole('combobox', { name: 'Disabled' }).element()).opacity
      ).toBe('1')
    })

    it('allows earlier CSS, inline styles and portal tokens above default and state recipes', async () => {
      document.documentElement.classList.toggle('dark', theme === 'dark')
      const screen = await render(
        <Combobox.Root multiple defaultValue={['Apple']} items={fruits}>
          <Combobox.Chips className="combobox-override" data-testid="styled-chips">
            <Combobox.Value>
              {(values: string[]) =>
                values.map((value) => (
                  <Combobox.Chip
                    key={value}
                    data-testid="styled-chip"
                    className="combobox-override"
                    style={{ fontSize: 19 }}
                  >
                    {value}
                    <Combobox.ChipRemove className="combobox-override" aria-label="Remove">
                      ×
                    </Combobox.ChipRemove>
                  </Combobox.Chip>
                ))
              }
            </Combobox.Value>
            <Combobox.Input className="combobox-override" aria-invalid="true" aria-label="Styled" />
          </Combobox.Chips>
          <Combobox.Portal className="combobox-token-scope">
            <Combobox.Positioner>
              <Combobox.Popup data-testid="token-popup">
                <Combobox.List>
                  {(value: string) => (
                    <Combobox.Item className="combobox-item-override" key={value} value={value}>
                      {value}
                      <span style={{ color: 'rgb(120, 20, 30)' }}>owned</span>
                    </Combobox.Item>
                  )}
                </Combobox.List>
              </Combobox.Popup>
            </Combobox.Positioner>
          </Combobox.Portal>
        </Combobox.Root>
      )
      await screen.getByRole('combobox').click()
      const css = getComputedStyle(screen.getByRole('combobox').element())
      expect(css.height).toBe('48px')
      expect(css.borderTopWidth).toBe('2px')
      expect(css.boxShadow).toBe('none')
      expect(css.fontSize).toBe('18px')
      expect(getComputedStyle(screen.getByTestId('styled-chip').element()).fontSize).toBe('19px')
      expect(getComputedStyle(screen.getByTestId('styled-chips').element()).boxShadow).toBe('none')
      expect(getComputedStyle(screen.getByTestId('token-popup').element()).color).toBe(
        'rgb(10, 50, 60)'
      )
      await screen.getByRole('option', { name: /Pear/ }).hover()
      expect(
        getComputedStyle(screen.getByRole('option', { name: /Pear/ }).element()).backgroundColor
      ).toBe('rgb(220, 240, 230)')
      expect(
        getComputedStyle(
          screen.getByRole('option', { name: /Pear/ }).element().querySelector('span')!
        ).color
      ).toBe('rgb(120, 20, 30)')
    })

    it.each(['top', 'bottom'] as const)(
      'anchors chips with real %s collision geometry inside viewport bounds',
      async (edge) => {
        document.documentElement.classList.toggle('dark', theme === 'dark')
        function Example() {
          const anchor = useRef<HTMLDivElement>(null)
          return (
            <div style={{ position: 'fixed', [edge]: 8, left: 8, width: 240 }}>
              <Combobox.Root multiple items={fruits}>
                <Combobox.Chips ref={anchor} data-testid="anchor">
                  <Combobox.Input aria-label="Anchored" />
                </Combobox.Chips>
                <Combobox.Portal>
                  <Combobox.Positioner anchor={anchor} side={edge} sideOffset={6} align="start">
                    <Combobox.Popup data-testid="anchored-popup">
                      <Combobox.List>
                        {(v: string) => (
                          <Combobox.Item value={v} key={v}>
                            {v}
                          </Combobox.Item>
                        )}
                      </Combobox.List>
                    </Combobox.Popup>
                  </Combobox.Positioner>
                </Combobox.Portal>
              </Combobox.Root>
            </div>
          )
        }
        const screen = await render(<Example />)
        await screen.getByRole('combobox').click()
        await expect
          .poll(() => {
            const a = screen.getByTestId('anchor').element().getBoundingClientRect()
            const p = screen.getByTestId('anchored-popup').element().getBoundingClientRect()
            return (
              Math.abs(a.width - p.width) < 1 &&
              p.left >= 0 &&
              p.right <= innerWidth &&
              p.top >= 0 &&
              p.bottom <= innerHeight &&
              (edge === 'bottom' ? p.bottom <= a.top : p.top >= a.bottom)
            )
          })
          .toBe(true)
      }
    )
  })
}

it.each([
  ['light', false],
  ['dark', false],
  ['light', true],
  ['dark', true]
] as const)(
  'keeps the last option pointer-accessible beside search and status in a constrained %s popup (grouped=%s)',
  async (theme, grouped) => {
    document.documentElement.classList.toggle('dark', theme === 'dark')
    const screen = await render(<ComboboxScrollableExample grouped={grouped} />)
    const trigger = screen.getByRole('combobox', { name: 'Project', exact: true })
    await trigger.click()
    const search = screen.getByRole('combobox', { name: 'Search projects' })
    await expect.element(search).toHaveFocus()
    const list = screen.getByTestId('scroll-list')
    const popup = screen.getByTestId('scroll-popup')
    const footer = screen.getByTestId('scroll-footer')
    const last = screen.getByRole('option', { name: 'Project 40', exact: true })
    await search.fill('Project')
    expect(popup.element().scrollTop).toBe(0)
    // Hover only an already visible first option: no automatic scrolling of the clipped last item.
    await screen
      .getByRole('option', { name: 'Project 01', exact: true })
      .wheel({ delta: { y: 5000 } })
    await expect
      .poll(() => {
        const element = list.element()
        return (
          element.scrollTop > 0 &&
          Math.abs(element.scrollHeight - element.clientHeight - element.scrollTop) <= 1
        )
      })
      .toBe(true)
    const geometry = () => {
      const p = popup.element().getBoundingClientRect()
      const b = screen.getByTestId('scroll-boundary').element().getBoundingClientRect()
      const inside = (element: Element) => {
        const rect = element.getBoundingClientRect()
        const hit = document.elementFromPoint(rect.x + rect.width / 2, rect.y + rect.height / 2)
        return rect.top >= p.top && rect.bottom <= p.bottom + 1 && element.contains(hit)
      }
      return {
        popupHeight: p.height,
        listHeight: list.element().getBoundingClientRect().height,
        inputHeight: search.element().getBoundingClientRect().height,
        controlHeight: getComputedStyle(screen.getByTestId('scroll-search-control').element())
          .height,
        popupScrollTop: popup.element().scrollTop,
        bounded: p.top >= b.top && p.bottom <= b.bottom + 1,
        lastReachable: inside(last.element()),
        searchReachable: inside(search.element()),
        footerReachable: inside(footer.element())
      }
    }
    console.info('Constrained combobox geometry', theme, JSON.stringify(geometry()))
    await expect.poll(geometry).toMatchObject({
      bounded: true,
      lastReachable: true,
      searchReachable: true,
      footerReachable: true,
      controlHeight: '36px',
      popupScrollTop: 0
    })
    // The last option is fully inside the popup and hit-tested before a normal pointer click.
    await last.click()
    await expect.element(trigger).toHaveTextContent('Project 40')
    await expect.element(popup).not.toBeInTheDocument()
    await trigger.click()
    await expect.element(search).toHaveFocus()
    await search.fill('Project 02')
    await expect.element(footer).toBeVisible()
    await screen.getByRole('option', { name: 'Project 02', exact: true }).click()
    await expect.element(trigger).toHaveTextContent('Project 02')
  }
)
