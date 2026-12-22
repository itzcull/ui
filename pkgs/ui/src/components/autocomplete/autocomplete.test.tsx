import '../../../fixtures/consumer/src/autocomplete-consumer.css'
import { createRef, useState, type ReactNode } from 'react'
import { userEvent } from 'vitest/browser'
import { render } from 'vitest-browser-react'
import * as AutocompleteModule from '@cullenlabs/ui/autocomplete'
import { Autocomplete } from '@cullenlabs/ui/autocomplete'
import { Field } from '@cullenlabs/ui/field'
import '@cullenlabs/ui/styles.css'

const fruits = ['Apple', 'Apricot', 'Banana']
function Content({
  children,
  keepMounted = false
}: {
  children?: ReactNode
  keepMounted?: boolean
}) {
  return (
    <Autocomplete.Portal keepMounted={keepMounted}>
      <Autocomplete.Positioner sideOffset={6} align="start">
        <Autocomplete.Popup data-testid="popup">
          <Autocomplete.Empty>No suggestions</Autocomplete.Empty>
          <Autocomplete.List>
            {children ??
              ((fruit: string) => (
                <Autocomplete.Item key={fruit} value={fruit}>
                  {fruit}
                </Autocomplete.Item>
              ))}
          </Autocomplete.List>
        </Autocomplete.Popup>
      </Autocomplete.Positioner>
    </Autocomplete.Portal>
  )
}
function Count() {
  const items = Autocomplete.useFilteredItems<string>()
  return <Autocomplete.Status>{items.length} suggestions</Autocomplete.Status>
}

// The public composition is the promise: real Chromium covers interaction and CSS, not SDK mocks.
describe('Autocomplete public contract', () => {
  it('exports only installed parts/helpers and adds no composition beyond upstream validation input', async () => {
    expect(Object.keys(AutocompleteModule)).toEqual(['Autocomplete'])
    expect(Object.keys(Autocomplete).sort()).toEqual([
      'Arrow',
      'Backdrop',
      'Clear',
      'Collection',
      'Empty',
      'Group',
      'GroupLabel',
      'Icon',
      'Input',
      'InputGroup',
      'Item',
      'List',
      'Popup',
      'Portal',
      'Positioner',
      'Root',
      'Row',
      'Separator',
      'Status',
      'Trigger',
      'Value',
      'useFilter',
      'useFilteredItems'
    ])
    const screen = await render(
      <Autocomplete.Root>
        <Autocomplete.Input aria-label="Search" />
      </Autocomplete.Root>
    )
    expect(screen.container.children).toHaveLength(2)
    expect(screen.container.firstElementChild?.tagName).toBe('INPUT')
    expect(screen.container.lastElementChild).toHaveAttribute('aria-hidden', 'true')
    expect(screen.container.querySelector('[data-slot], svg, button, div')).toBeNull()
  })

  it('allows free text, filters by default and keeps focus while keyboard accepting or dismissing suggestions', async () => {
    const highlights: string[] = []
    const screen = await render(
      <Autocomplete.Root
        items={fruits}
        onItemHighlighted={(item, details) => {
          if (item) highlights.push(`${item}:${details.reason}`)
        }}
      >
        <Autocomplete.Input aria-label="Fruit" />
        <Content />
        <Count />
      </Autocomplete.Root>
    )
    const input = screen.getByRole('combobox', { name: 'Fruit' })
    await input.click()
    await expect.element(input).toHaveAttribute('aria-expanded', 'false')
    await userEvent.type(input, 'ap')
    await expect.element(screen.getByRole('option', { name: 'Apple', exact: true })).toBeVisible()
    await expect.element(screen.getByRole('option', { name: 'Banana' })).not.toBeInTheDocument()
    await expect.element(screen.getByText('2 suggestions')).toBeVisible()
    await userEvent.keyboard('{ArrowDown}')
    await expect
      .element(screen.getByRole('option', { name: 'Apple', exact: true }))
      .toHaveAttribute('data-highlighted')
    await expect.element(input).toHaveValue('ap')
    await userEvent.keyboard('{Enter}')
    await expect.element(input).toHaveValue('Apple')
    await expect.element(input).toHaveAttribute('aria-expanded', 'false')
    await expect.element(input).toHaveFocus()
    expect(highlights).toContain('Apple:keyboard')
    await input.fill('Dragonfruit')
    await userEvent.keyboard('{ArrowDown}')
    await expect.element(screen.getByText('No suggestions')).toBeVisible()
    await userEvent.keyboard('{Escape}')
    await expect.element(input).toHaveAttribute('aria-expanded', 'false')
    await expect.element(input).toHaveValue('Dragonfruit')
  })

  it.each(['none', 'inline', 'both'] as const)(
    'preserves %s mode filtering and inline highlight behavior',
    async (mode) => {
      const screen = await render(
        <Autocomplete.Root items={fruits} mode={mode}>
          <Autocomplete.Input aria-label="Fruit" />
          <Content />
        </Autocomplete.Root>
      )
      const input = screen.getByRole('combobox')
      await userEvent.type(input, 'ap')
      if (mode === 'both')
        await expect.element(screen.getByRole('option', { name: 'Banana' })).not.toBeInTheDocument()
      else await expect.element(screen.getByRole('option', { name: 'Banana' })).toBeVisible()
      await userEvent.keyboard('{ArrowDown}')
      await expect.element(input).toHaveValue(mode === 'none' ? 'ap' : 'Apple')
      await userEvent.keyboard('{Enter}')
      await expect.element(input).toHaveValue('Apple')
    }
  )

  it('uses caller Trigger/Clear and item actions with normal controlled value and open updates', async () => {
    function Controlled() {
      const [value, setValue] = useState('')
      const [open, setOpen] = useState(false)
      const [action, setAction] = useState('No action')
      return (
        <Autocomplete.Root
          items={fruits}
          value={value}
          onValueChange={setValue}
          open={open}
          onOpenChange={setOpen}
        >
          <Autocomplete.InputGroup>
            <Autocomplete.Input aria-label="Fruit" />
            <Autocomplete.Trigger>Show</Autocomplete.Trigger>
            <Autocomplete.Clear>Clear</Autocomplete.Clear>
          </Autocomplete.InputGroup>
          <Autocomplete.Value>{(current) => <output>Value: {current}</output>}</Autocomplete.Value>
          <output>{action}</output>
          <Content>
            {fruits.map((fruit) => (
              <Autocomplete.Item
                key={fruit}
                value={fruit}
                onClick={() => setAction(`Used ${fruit}`)}
              >
                {fruit}
              </Autocomplete.Item>
            ))}
          </Content>
        </Autocomplete.Root>
      )
    }
    const screen = await render(<Controlled />)
    await expect
      .element(screen.getByRole('button', { name: 'Clear', exact: true }))
      .not.toBeInTheDocument()
    await screen.getByRole('button', { name: 'Show' }).click()
    await screen.getByRole('option', { name: 'Banana' }).click()
    await expect.element(screen.getByText('Value: Banana')).toBeVisible()
    await expect.element(screen.getByText('Used Banana')).toBeVisible()
    await expect.element(screen.getByRole('combobox')).toHaveFocus()
    await screen.getByRole('button', { name: 'Clear', exact: true }).click()
    await expect.element(screen.getByRole('combobox')).toHaveValue('')
  })

  it('lets uncontrolled Root cancel Escape while permitting item dismissal', async () => {
    const screen = await render(
      <Autocomplete.Root
        items={fruits}
        onOpenChange={(_open, details) => {
          if (details.reason === 'escape-key') details.cancel()
        }}
      >
        <Autocomplete.Input aria-label="Fruit" />
        <Autocomplete.Trigger>Show</Autocomplete.Trigger>
        <Content />
      </Autocomplete.Root>
    )
    await screen.getByRole('button', { name: 'Show' }).click()
    await userEvent.keyboard('{Escape}')
    await expect.element(screen.getByRole('combobox')).toHaveAttribute('aria-expanded', 'true')
    await screen.getByRole('option', { name: 'Banana' }).click()
    await expect.element(screen.getByRole('combobox')).toHaveAttribute('aria-expanded', 'false')
    await expect.element(screen.getByRole('combobox')).toHaveValue('Banana')
  })

  it('lets an item prevent its Base UI handler without another cancellation policy', async () => {
    const screen = await render(
      <Autocomplete.Root items={fruits}>
        <Autocomplete.Input aria-label="Fruit" />
        <Autocomplete.Trigger>Show</Autocomplete.Trigger>
        <Content>
          <Autocomplete.Item value="Apple" onClick={(event) => event.preventBaseUIHandler()}>
            Apple
          </Autocomplete.Item>
          <Autocomplete.Item value="Banana">Banana</Autocomplete.Item>
        </Content>
      </Autocomplete.Root>
    )
    await screen.getByRole('button', { name: 'Show' }).click()
    await screen.getByRole('option', { name: 'Apple' }).click()
    await expect.element(screen.getByRole('combobox')).toHaveValue('')
    await expect.element(screen.getByRole('combobox')).toHaveAttribute('aria-expanded', 'true')
    await screen.getByRole('option', { name: 'Banana' }).click()
    await expect.element(screen.getByRole('combobox')).toHaveValue('Banana')
    await expect.element(screen.getByRole('combobox')).toHaveAttribute('aria-expanded', 'false')
  })

  it('integrates free-text names, descriptions, disabled/readOnly and invalid Field presentation', async () => {
    const form = createRef<HTMLFormElement>()
    const screen = await render(
      <form ref={form}>
        <Field.Root name="fruit" invalid>
          <Field.Label>Fruit</Field.Label>
          <Autocomplete.Root defaultValue="Unlisted">
            <Autocomplete.InputGroup data-testid="invalid-group">
              <Autocomplete.Input />
            </Autocomplete.InputGroup>
          </Autocomplete.Root>
          <Field.Description>Any fruit is allowed</Field.Description>
        </Field.Root>
        <Autocomplete.Root name="fixed" readOnly defaultValue="Fixed">
          <Autocomplete.Input aria-label="Fixed" />
          <Autocomplete.Clear>Clear fixed</Autocomplete.Clear>
        </Autocomplete.Root>
        <Autocomplete.Root name="disabled" disabled defaultValue="Omit">
          <Autocomplete.Input aria-label="Disabled" />
        </Autocomplete.Root>
      </form>
    )
    const input = screen.getByRole('combobox', { name: 'Fruit' })
    await expect.element(input).toHaveAccessibleDescription('Any fruit is allowed')
    await expect.element(input).toHaveAttribute('aria-invalid', 'true')
    await input.fill('Something new')
    await screen.getByRole('button', { name: 'Clear fixed' }).click()
    await expect.element(screen.getByRole('combobox', { name: 'Fixed' })).toHaveValue('Fixed')
    await expect
      .element(screen.getByRole('combobox', { name: 'Fixed' }))
      .toHaveAttribute('readonly')
    await expect.element(screen.getByRole('combobox', { name: 'Disabled' })).toBeDisabled()
    expect(form.current && [...new FormData(form.current)]).toEqual([
      ['fruit', 'Something new'],
      ['fixed', 'Fixed']
    ])
    expect(getComputedStyle(screen.getByTestId('invalid-group').element()).boxShadow).not.toBe(
      'none'
    )
  })

  it('renders grouped object suggestions with label conversion, locale filtering and live Empty/Status', async () => {
    type Fruit = { id: number; name: string }
    type Group = { label: string; items: Fruit[] }
    const groups: Group[] = [
      {
        label: 'Orchard',
        items: [
          { id: 1, name: 'Pêche' },
          { id: 2, name: 'Pear' }
        ]
      }
    ]
    const filter = Autocomplete.useFilter({ locale: 'en', sensitivity: 'base' })
    expect(filter.endsWith('Pêche', 'che')).toBe(true)
    const screen = await render(
      <Autocomplete.Root
        items={groups}
        itemToStringValue={(fruit) => fruit.name}
        filter={filter.startsWith}
      >
        <Autocomplete.Input aria-label="Fruit" />
        <Autocomplete.Trigger>Show</Autocomplete.Trigger>
        <Autocomplete.Portal>
          <Autocomplete.Positioner>
            <Autocomplete.Popup>
              <Autocomplete.Empty data-testid="empty">No matches</Autocomplete.Empty>
              <Autocomplete.Status>Local suggestions</Autocomplete.Status>
              <Autocomplete.List>
                {(group: Group) => (
                  <Autocomplete.Group key={group.label} items={group.items}>
                    <Autocomplete.GroupLabel>{group.label}</Autocomplete.GroupLabel>
                    <Autocomplete.Collection>
                      {(fruit: Fruit) => (
                        <Autocomplete.Item key={fruit.id} value={fruit}>
                          {fruit.name}
                        </Autocomplete.Item>
                      )}
                    </Autocomplete.Collection>
                  </Autocomplete.Group>
                )}
              </Autocomplete.List>
            </Autocomplete.Popup>
          </Autocomplete.Positioner>
        </Autocomplete.Portal>
      </Autocomplete.Root>
    )
    await userEvent.type(screen.getByRole('combobox'), 'pe')
    await expect.element(screen.getByRole('group', { name: 'Orchard' })).toBeVisible()
    await expect.element(screen.getByRole('option', { name: 'Pêche' })).toBeVisible()
    expect(screen.getByTestId('empty').element().textContent).toBe('')
    expect(screen.getByTestId('empty').element()).toHaveAttribute('aria-live', 'polite')
    await screen.getByRole('option', { name: 'Pêche' }).click()
    await expect.element(screen.getByRole('combobox')).toHaveValue('Pêche')
    await screen.getByRole('combobox').fill('zzz')
    await userEvent.keyboard('{ArrowDown}')
    await expect.element(screen.getByText('No matches')).toBeVisible()
    expect(screen.getByText('Local suggestions').element()).toHaveAttribute('role', 'status')
  })

  it('preserves refs, render forms, state callbacks and explicit caller content', async () => {
    const inputRef = createRef<HTMLInputElement>()
    const popupRef = createRef<HTMLDivElement>()
    const screen = await render(
      <Autocomplete.Root items={fruits}>
        <Autocomplete.InputGroup render={<section />} data-testid="group">
          <Autocomplete.Input
            ref={inputRef}
            aria-label="Fruit"
            render={(props, state) => <input {...props} data-caller-open={state.open} />}
            className={(s) => (s.open ? 'caller-open' : undefined)}
            style={(s) => ({ letterSpacing: s.open ? '2px' : undefined })}
          />
          <Autocomplete.Trigger aria-label="Show">
            <Autocomplete.Icon>↓</Autocomplete.Icon>
          </Autocomplete.Trigger>
        </Autocomplete.InputGroup>
        <Autocomplete.Portal>
          <Autocomplete.Backdrop data-testid="backdrop" />
          <Autocomplete.Positioner>
            <Autocomplete.Popup ref={popupRef}>
              <Autocomplete.Arrow data-testid="arrow" />
              <Autocomplete.List>
                {(fruit: string) => (
                  <Autocomplete.Item key={fruit} value={fruit}>
                    {fruit}
                    <span style={{ color: 'rgb(7, 80, 90)' }}>Caller</span>
                  </Autocomplete.Item>
                )}
              </Autocomplete.List>
              <Autocomplete.Separator />
            </Autocomplete.Popup>
          </Autocomplete.Positioner>
        </Autocomplete.Portal>
      </Autocomplete.Root>
    )
    expect(screen.getByTestId('group').element().tagName).toBe('SECTION')
    await screen.getByRole('button', { name: 'Show' }).click()
    expect(inputRef.current).toBe(screen.getByRole('combobox').element())
    expect(inputRef.current).toHaveClass('caller-open')
    expect(inputRef.current).toHaveAttribute('data-caller-open', 'true')
    expect(inputRef.current && getComputedStyle(inputRef.current).letterSpacing).toBe('2px')
    expect(popupRef.current?.querySelectorAll('svg')).toHaveLength(0)
    expect(popupRef.current?.querySelector('[data-slot]')).toBeNull()
    await userEvent.keyboard('{ArrowDown}')
    expect(
      getComputedStyle(
        screen.getByRole('option', { name: 'Apple Caller' }).element().lastElementChild!
      ).color
    ).toBe('rgb(7, 80, 90)')
  })

  it.each([false, true])(
    'only submits item actions when the caller opts in: %s',
    async (submitOnItemClick) => {
      let submissions = 0
      let submitted = ''
      const screen = await render(
        <form
          onSubmit={(event) => {
            event.preventDefault()
            submissions += 1
            submitted = String(new FormData(event.currentTarget).get('fruit'))
          }}
        >
          <Autocomplete.Root items={fruits} name="fruit" submitOnItemClick={submitOnItemClick}>
            <Autocomplete.Input aria-label="Fruit" />
            <Autocomplete.Trigger>Show</Autocomplete.Trigger>
            <Content />
          </Autocomplete.Root>
        </form>
      )
      await screen.getByRole('button', { name: 'Show' }).click()
      await screen.getByRole('option', { name: 'Banana' }).click()
      expect(submissions).toBe(submitOnItemClick ? 1 : 0)
      expect(submitted).toBe(submitOnItemClick ? 'Banana' : '')
      await expect.element(screen.getByRole('combobox')).toHaveValue('Banana')
    }
  )

  it('keeps disabled suggestions inert and leaves native hidden parts hidden', async () => {
    const screen = await render(
      <Autocomplete.Root items={fruits}>
        <Autocomplete.InputGroup hidden data-testid="hidden-group">
          <span>Caller hidden content</span>
        </Autocomplete.InputGroup>
        <Autocomplete.Input aria-label="Fruit" />
        <Autocomplete.Trigger>Show</Autocomplete.Trigger>
        <Content>
          <Autocomplete.Item value="Apple" disabled>
            Apple
          </Autocomplete.Item>
          <Autocomplete.Item value="Banana">Banana</Autocomplete.Item>
        </Content>
      </Autocomplete.Root>
    )
    await expect.element(screen.getByTestId('hidden-group')).not.toBeVisible()
    await screen.getByRole('button', { name: 'Show' }).click()
    await expect
      .element(screen.getByRole('option', { name: 'Apple' }))
      .toHaveAttribute('aria-disabled', 'true')
    await userEvent.keyboard('{ArrowDown}{Enter}')
    await expect.element(screen.getByRole('combobox')).not.toHaveValue('Apple')
  })

  it('flips a popup above its actual standalone input anchor near the viewport edge', async () => {
    const input = createRef<HTMLInputElement>()
    const screen = await render(
      <Autocomplete.Root items={fruits}>
        <Autocomplete.Input
          ref={input}
          aria-label="Edge"
          style={{ position: 'fixed', bottom: 10, left: 20, width: 220 }}
        />
        <Content />
      </Autocomplete.Root>
    )
    await userEvent.type(screen.getByRole('combobox'), 'a')
    const popup = screen.getByTestId('popup').element()
    await expect.element(screen.getByTestId('popup')).toHaveAttribute('data-side', 'top')
    await expect
      .poll(() =>
        Math.abs(
          popup.getBoundingClientRect().bottom + 6 - input.current!.getBoundingClientRect().top
        )
      )
      .toBeLessThan(1)
    await expect
      .poll(() =>
        Math.abs(popup.getBoundingClientRect().left - input.current!.getBoundingClientRect().left)
      )
      .toBeLessThan(1)
  })

  it('preserves keepMounted hidden geometry and imperative manual unmount', async () => {
    const actions = createRef<Autocomplete.Root.Actions>()
    const screen = await render(
      <Autocomplete.Root items={fruits} actionsRef={actions}>
        <Autocomplete.Input aria-label="Fruit" />
        <Autocomplete.Trigger>Show</Autocomplete.Trigger>
        <Content />
        <button onClick={() => actions.current?.unmount()}>Unmount</button>
      </Autocomplete.Root>
    )
    await screen.getByRole('button', { name: 'Show' }).click()
    await userEvent.keyboard('{Escape}')
    await expect.element(screen.getByRole('combobox')).toHaveAttribute('aria-expanded', 'false')
    expect(screen.getByTestId('popup').element()).toBeInTheDocument()
    await screen.getByRole('button', { name: 'Unmount' }).click()
    await expect.element(screen.getByTestId('popup')).not.toBeInTheDocument()
    await screen.unmount()
    const mounted = await render(
      <Autocomplete.Root items={fruits}>
        <Autocomplete.Input aria-label="Kept" />
        <Autocomplete.Trigger>Show</Autocomplete.Trigger>
        <Content keepMounted />
      </Autocomplete.Root>
    )
    await mounted.getByRole('button', { name: 'Show' }).click()
    await userEvent.keyboard('{Escape}')
    await expect.element(mounted.getByTestId('popup')).not.toBeVisible()
    expect(mounted.getByTestId('popup').element().closest('[hidden]')).not.toBeNull()
  })

  it.each(['light', 'dark'])(
    'provides standalone/group defaults, real anchor geometry and earlier CSS/inline/token overrides in %s',
    async (theme) => {
      document.documentElement.classList.toggle('dark', theme === 'dark')
      const screen = await render(
        <>
          <Autocomplete.Root>
            <Autocomplete.Input aria-label="Standalone" />
          </Autocomplete.Root>
          <Autocomplete.Root items={fruits}>
            <Autocomplete.InputGroup data-testid="group" style={{ width: 280 }}>
              <Autocomplete.Input aria-label="Grouped" />
              <Autocomplete.Trigger>Show</Autocomplete.Trigger>
            </Autocomplete.InputGroup>
            <Content />
          </Autocomplete.Root>
          <Field.Root invalid>
            <Autocomplete.Root>
              <Autocomplete.InputGroup data-testid="invalid-group">
                <Autocomplete.Input aria-label="Invalid grouped" />
              </Autocomplete.InputGroup>
            </Autocomplete.Root>
          </Field.Root>
          <Autocomplete.Root>
            <Autocomplete.Input
              aria-label="Override"
              className="autocomplete-input-override"
              style={{ letterSpacing: '3px' }}
            />
          </Autocomplete.Root>
          <div style={{ '--input': 'rgb(8, 100, 80)' } as React.CSSProperties}>
            <Autocomplete.Root>
              <Autocomplete.Input aria-label="Tokens" />
            </Autocomplete.Root>
          </div>
        </>
      )
      expect(
        getComputedStyle(screen.getByRole('combobox', { name: 'Standalone' }).element())
          .borderTopWidth
      ).toBe('1px')
      expect(
        getComputedStyle(screen.getByRole('combobox', { name: 'Standalone' }).element()).fontSize
      ).toBe(window.matchMedia('(min-width: 768px)').matches ? '14px' : '16px')
      const group = screen.getByTestId('group').element()
      expect(getComputedStyle(group).borderTopWidth).toBe('1px')
      expect(
        getComputedStyle(screen.getByRole('combobox', { name: 'Grouped', exact: true }).element())
          .borderTopWidth
      ).toBe('0px')
      expect(getComputedStyle(screen.getByTestId('invalid-group').element()).boxShadow).not.toBe(
        'none'
      )
      expect(
        getComputedStyle(screen.getByRole('combobox', { name: 'Invalid grouped' }).element())
          .boxShadow
      ).toBe('none')
      const override = getComputedStyle(
        screen.getByRole('combobox', { name: 'Override' }).element()
      )
      expect(override.height).toBe('48px')
      expect(override.borderRadius).toBe('4px')
      expect(override.letterSpacing).toBe('3px')
      expect(
        getComputedStyle(screen.getByRole('combobox', { name: 'Tokens' }).element()).borderTopColor
      ).toBe('rgb(8, 100, 80)')
      await screen.getByRole('combobox', { name: 'Grouped', exact: true }).click()
      await expect.poll(() => getComputedStyle(group).boxShadow).not.toBe('none')
      expect(
        getComputedStyle(screen.getByRole('combobox', { name: 'Grouped', exact: true }).element())
          .boxShadow
      ).toBe('none')
      await screen.getByRole('button', { name: 'Show' }).click()
      const popup = screen.getByTestId('popup').element()
      await expect
        .poll(() =>
          Math.abs(popup.getBoundingClientRect().width - group.getBoundingClientRect().width)
        )
        .toBeLessThan(1)
      await expect
        .poll(() =>
          Math.abs(popup.getBoundingClientRect().top - group.getBoundingClientRect().bottom - 6)
        )
        .toBeLessThan(1)
      document.documentElement.classList.remove('dark')
    }
  )
})
