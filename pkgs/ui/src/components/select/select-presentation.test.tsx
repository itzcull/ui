import { createRef } from 'react'
import { render } from 'vitest-browser-react'
import { userEvent } from 'vitest/browser'
import { Select } from '@cullenlabs/ui/select'
import { DirectionProvider } from '@cullenlabs/ui/direction-provider'
import '@cullenlabs/ui/styles.css'

// Public parts and real Base UI collaborators prove consumer contracts, not wrapper wiring.
describe('Select caller composition', () => {
  it('preserves refs, render props and state callbacks across selection and automatic final focus', async () => {
    const triggerRef = createRef<HTMLButtonElement>()
    const popupRef = createRef<HTMLDivElement>()
    const itemRef = createRef<HTMLElement>()
    const indicatorRef = createRef<HTMLSpanElement>()
    const finalFocus = createRef<HTMLButtonElement>()
    const completed: boolean[] = []
    const screen = await render(
      <>
        <button ref={finalFocus}>Continue</button>
        <Select.Root
          defaultValue="apple"
          items={{ apple: 'Apple', pear: 'Pear', plum: 'Plum' }}
          onOpenChangeComplete={(open) => completed.push(open)}
        >
          <Select.Trigger
            ref={triggerRef}
            aria-label="Presentation"
            size="sm"
            render={<button data-caller="trigger" />}
            className={(state) => (state.open ? 'caller-open' : 'caller-closed')}
            style={(state) => ({ letterSpacing: state.open ? 2 : 1 })}
          >
            <Select.Value />
            <Select.Icon />
          </Select.Trigger>
          <Select.Portal>
            <Select.Positioner alignItemWithTrigger={false}>
              <Select.Popup
                ref={popupRef}
                finalFocus={finalFocus}
                render={(props) => <div {...props} data-caller="popup" />}
                className={(state) => (state.open ? 'popup-open' : 'popup-closed')}
                style={() => ({ borderRadius: 3 })}
              >
                <Select.List>
                  <Select.Item value="apple">
                    <Select.ItemText>Apple</Select.ItemText>
                  </Select.Item>
                  <Select.Item
                    ref={itemRef}
                    value="pear"
                    render={<div data-caller="item" />}
                    className={(state) => (state.selected ? 'chosen' : 'unchosen')}
                    style={(state) => ({ letterSpacing: state.selected ? 3 : 1 })}
                  >
                    <Select.ItemText>Pear</Select.ItemText>
                    <Select.ItemIndicator
                      ref={indicatorRef}
                      keepMounted
                      data-testid="indicator"
                      className={(state) =>
                        state.selected ? 'indicator-selected' : 'indicator-empty'
                      }
                      style={(state) => ({ opacity: state.selected ? 1 : 0 })}
                    >
                      ✓
                    </Select.ItemIndicator>
                  </Select.Item>
                  <Select.Item value="plum" disabled>
                    <Select.ItemText>Plum</Select.ItemText>
                  </Select.Item>
                </Select.List>
              </Select.Popup>
            </Select.Positioner>
          </Select.Portal>
        </Select.Root>
      </>
    )
    const trigger = screen.getByRole('combobox', { name: 'Presentation' })
    expect(triggerRef.current).toBe(trigger.element())
    expect(getComputedStyle(trigger.element()).height).toBe('32px')
    await expect.element(trigger).toHaveClass('caller-closed')
    await trigger.click()
    await expect.element(trigger).toHaveClass('caller-open')
    expect(getComputedStyle(trigger.element()).letterSpacing).toBe('2px')
    expect(trigger.element().getAttribute('data-caller')).toBe('trigger')
    expect(popupRef.current?.getAttribute('data-caller')).toBe('popup')
    expect(popupRef.current?.classList.contains('popup-open')).toBe(true)
    expect(popupRef.current && getComputedStyle(popupRef.current).borderRadius).toBe('3px')
    const pear = screen.getByRole('option', { name: 'Pear', exact: true })
    expect(itemRef.current).toBe(pear.element())
    expect(indicatorRef.current).toBe(screen.getByTestId('indicator').element())
    await expect.element(screen.getByTestId('indicator')).toHaveClass('indicator-empty')
    expect(getComputedStyle(screen.getByTestId('indicator').element()).opacity).toBe('0')
    await pear.hover()
    await expect.element(pear).toHaveAttribute('data-highlighted')
    await expect.poll(() => completed).toEqual([true])
    await pear.click()
    await expect.element(trigger).toHaveTextContent('Pear')
    await expect.element(screen.getByRole('button', { name: 'Continue' })).toHaveFocus()
    await expect.poll(() => completed).toEqual([true, false])
    await trigger.click()
    await expect.poll(() => completed).toEqual([true, false, true])
    await expect.element(pear).toHaveClass('chosen')
    expect(getComputedStyle(pear.element()).letterSpacing).toBe('3px')
    await expect.element(screen.getByTestId('indicator')).toHaveClass('indicator-selected')
    expect(getComputedStyle(screen.getByTestId('indicator').element()).opacity).toBe('1')
    await userEvent.keyboard('{End}')
    const disabled = screen.getByRole('option', { name: 'Plum', exact: true })
    await expect.element(disabled).toHaveFocus()
    await expect.element(disabled).toHaveAttribute('aria-disabled', 'true')
    await userEvent.keyboard('{Enter}')
    await expect.element(trigger).toHaveTextContent('Pear')
    await expect.element(trigger).toHaveAttribute('aria-expanded', 'true')
    await expect.element(disabled).toHaveAttribute('aria-selected', 'false')
    await userEvent.keyboard('{Escape}')
    await expect.element(screen.getByRole('button', { name: 'Continue' })).toHaveFocus()
    await expect.poll(() => completed).toEqual([true, false, true, false])
  })

  it.each(['ltr', 'rtl'] as const)(
    'keeps item text and its selection indicator separated in %s',
    async (direction) => {
      const screen = await render(
        <DirectionProvider direction={direction}>
          <div dir={direction}>
            <Select.Root defaultValue="pear">
              <Select.Trigger aria-label="Direction">
                <Select.Value />
              </Select.Trigger>
              <Select.Portal>
                <Select.Positioner dir={direction} alignItemWithTrigger={false} align="start">
                  <Select.Popup>
                    <Select.List>
                      <Select.Item value="pear">
                        <Select.ItemText data-testid="text">Pear</Select.ItemText>
                        <Select.ItemIndicator data-testid="indicator">✓</Select.ItemIndicator>
                      </Select.Item>
                    </Select.List>
                  </Select.Popup>
                </Select.Positioner>
              </Select.Portal>
            </Select.Root>
          </div>
        </DirectionProvider>
      )
      await screen.getByRole('combobox').click()
      const text = screen.getByTestId('text').element().getBoundingClientRect()
      const indicator = screen.getByTestId('indicator').element().getBoundingClientRect()
      expect(
        direction === 'rtl' ? indicator.right <= text.left : text.right <= indicator.left
      ).toBe(true)
    }
  )
})
