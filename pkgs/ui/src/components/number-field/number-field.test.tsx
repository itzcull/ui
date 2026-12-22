import '../../../fixtures/consumer/src/number-field-consumer.css'
import { createRef, useState } from 'react'
import { userEvent } from 'vitest/browser'
import { render } from 'vitest-browser-react'
import { NumberField } from '@cullenlabs/ui/number-field'
import { Field } from '@cullenlabs/ui/field'
import '@cullenlabs/ui/styles.css'

// Public compositions exercise real numeric entry and the styled consumer boundary.
describe('NumberField numeric entry', () => {
  it.each(['light', 'dark'])('provides input and outline-action defaults in %s', async (theme) => {
    document.documentElement.classList.toggle('dark', theme === 'dark')
    const screen = await render(
      <NumberField.Root defaultValue={2}>
        <NumberField.Group>
          <NumberField.Decrement>Less</NumberField.Decrement>
          <NumberField.Input aria-label="Quantity" />
          <NumberField.Increment>More</NumberField.Increment>
        </NumberField.Group>
      </NumberField.Root>
    )
    expect(getComputedStyle(screen.getByRole('textbox').element()).height).toBe('36px')
    expect(
      getComputedStyle(screen.getByRole('button', { name: 'Increase' }).element()).height
    ).toBe('36px')
    expect(
      getComputedStyle(screen.getByRole('button', { name: 'Increase' }).element()).borderTopStyle
    ).toBe('solid')
    await screen.getByRole('button', { name: 'Increase' }).click()
    await expect.element(screen.getByRole('textbox')).toHaveValue('3')
    await screen.getByRole('button', { name: 'Decrease' }).click()
    await expect.element(screen.getByRole('textbox')).toHaveValue('2')
  })

  it('updates repeatedly with pointer and keyboard steps, bounds and generic commits', async () => {
    const commits: Array<[number | null, string]> = []
    const screen = await render(
      <NumberField.Root
        defaultValue={2}
        min={0}
        max={6}
        step={2}
        onValueCommitted={(value, details) => {
          expect(Object.keys(details).sort()).toEqual(['event', 'reason'])
          expect(details.event).toBeInstanceOf(Event)
          commits.push([value, details.reason])
        }}
      >
        <NumberField.Decrement />
        <NumberField.Input aria-label="Count" />
        <NumberField.Increment />
      </NumberField.Root>
    )
    const input = screen.getByRole('textbox')
    for (let cycle = 0; cycle < 2; cycle++) {
      await screen.getByRole('button', { name: 'Increase' }).click()
      await expect.element(input).toHaveValue('4')
      expect(commits.at(-1)).toEqual([4, 'increment-press'])
      await userEvent.keyboard('{ArrowUp}')
      await expect.element(input).toHaveValue('6')
      expect(commits.at(-1)).toEqual([6, 'keyboard'])
      await expect
        .element(screen.getByRole('button', { name: 'Increase' }))
        .toHaveAttribute('data-disabled')
      await userEvent.keyboard('{Home}')
      await expect.element(input).toHaveValue('0')
      await expect
        .element(screen.getByRole('button', { name: 'Decrease' }))
        .toHaveAttribute('data-disabled')
      await userEvent.keyboard('{ArrowUp}')
      await expect.element(input).toHaveValue('2')
    }
  })

  it('keeps controlled empty values and typed blur commits in sync with native form values', async () => {
    const form = createRef<HTMLFormElement>()
    const hidden = createRef<HTMLInputElement>()
    const visible = createRef<HTMLInputElement>()
    const commits: Array<[number | null, string]> = []
    function Example() {
      const [value, setValue] = useState<number | null>(null)
      return (
        <form ref={form}>
          <Field.Root>
            <Field.Label>Amount</Field.Label>
            <NumberField.Root
              name="amount"
              value={value}
              onValueChange={setValue}
              inputRef={hidden}
              onValueCommitted={(next, details) => commits.push([next, details.reason])}
            >
              <NumberField.Input ref={visible} />
            </NumberField.Root>
          </Field.Root>
          <button type="button">Leave field</button>
          <output>{value === null ? 'empty' : `Value ${value}`}</output>
        </form>
      )
    }
    const screen = await render(<Example />)
    expect(hidden.current).not.toBe(visible.current)
    expect(hidden.current?.type).toBe('number')
    expect(hidden.current?.getAttribute('aria-hidden')).toBe('true')
    expect(visible.current?.type).toBe('text')
    for (let cycle = 0; cycle < 2; cycle++) {
      await screen.getByRole('textbox', { name: 'Amount' }).fill('12.5')
      await screen.getByRole('button').click()
      expect(commits.at(-1)).toEqual([12.5, 'input-blur'])
      expect(new FormData(form.current!).get('amount')).toBe('12.5')
      await expect.element(screen.getByRole('status')).toHaveTextContent('Value 12.5')
      await screen.getByRole('textbox').fill('')
      await screen.getByRole('button').click()
      expect(commits.at(-1)).toEqual([null, 'input-clear'])
      expect(new FormData(form.current!).get('amount')).toBe('')
      await expect.element(screen.getByRole('status')).toHaveTextContent('empty')
    }
  })

  it('formats localized entry without replacing submitted numbers or native validation', async () => {
    const form = createRef<HTMLFormElement>()
    const hidden = createRef<HTMLInputElement>()
    const screen = await render(
      <form ref={form}>
        <NumberField.Root
          name="price"
          defaultValue={1234.5}
          locale="de-DE"
          step="any"
          format={{ minimumFractionDigits: 2, maximumFractionDigits: 2 }}
        >
          <NumberField.Input aria-label="Price" />
        </NumberField.Root>
        <NumberField.Root
          name="bounded"
          defaultValue={2}
          min={0}
          max={10}
          step={2}
          allowOutOfRange
          inputRef={hidden}
        >
          <NumberField.Input aria-label="Bounded" />
          <NumberField.Decrement />
        </NumberField.Root>
        <button type="button">Leave field</button>
      </form>
    )
    await expect.element(screen.getByRole('textbox', { name: 'Price' })).toHaveValue('1.234,50')
    await screen.getByRole('textbox', { name: 'Price' }).click()
    await expect.element(screen.getByRole('textbox', { name: 'Price' })).toHaveFocus()
    await screen.getByRole('textbox', { name: 'Price' }).fill('2.345,75')
    await screen.getByRole('button', { name: 'Leave field' }).click()
    expect(new FormData(form.current!).get('price')).toBe('2345.75')
    await screen.getByRole('textbox', { name: 'Bounded' }).click()
    await expect.element(screen.getByRole('textbox', { name: 'Bounded' })).toHaveFocus()
    await screen.getByRole('textbox', { name: 'Bounded' }).fill('12')
    await screen.getByRole('button', { name: 'Leave field' }).click()
    expect(hidden.current?.validity.rangeOverflow).toBe(true)
    await screen.getByRole('button', { name: 'Decrease' }).click()
    await expect.element(screen.getByRole('textbox', { name: 'Bounded' })).toHaveValue('10')
    expect(hidden.current?.validity.valid).toBe(true)
  })

  it('preserves disabled and read-only entry without submitting disabled values', async () => {
    const form = createRef<HTMLFormElement>()
    const screen = await render(
      <form ref={form}>
        <NumberField.Root name="disabled" defaultValue={3} disabled>
          <NumberField.Input aria-label="Disabled" />
          <NumberField.Increment aria-label="Disabled increase" />
        </NumberField.Root>
        <NumberField.Root name="readonly" defaultValue={4} readOnly>
          <NumberField.Input aria-label="Read only" />
          <NumberField.Increment aria-label="Read only increase" />
        </NumberField.Root>
      </form>
    )
    await expect.element(screen.getByRole('textbox', { name: 'Disabled' })).toBeDisabled()
    await expect
      .element(screen.getByRole('textbox', { name: 'Read only' }))
      .toHaveAttribute('readonly')
    await screen.getByRole('textbox', { name: 'Read only' }).click()
    await userEvent.keyboard('{ArrowUp}')
    await expect.element(screen.getByRole('button', { name: 'Read only increase' })).toBeDisabled()
    await expect.element(screen.getByRole('textbox', { name: 'Read only' })).toHaveValue('4')
    expect(Object.fromEntries(new FormData(form.current!))).toEqual({ readonly: '4' })
  })

  it('lets callers cancel numeric changes independently of native keyboard vetoes', async () => {
    const screen = await render(
      <>
        <NumberField.Root defaultValue={2}>
          <NumberField.Input aria-label="Allowed" />
        </NumberField.Root>
        <NumberField.Root defaultValue={2} onValueChange={(_next, details) => details.cancel()}>
          <NumberField.Input aria-label="Canceled" />
        </NumberField.Root>
        <NumberField.Root defaultValue={2}>
          <NumberField.Input
            aria-label="Vetoed"
            onKeyDown={(event) => event.preventBaseUIHandler()}
          />
        </NumberField.Root>
      </>
    )
    for (const name of ['Allowed', 'Canceled', 'Vetoed']) {
      const input = screen.getByRole('textbox', { name })
      await input.click()
      await userEvent.keyboard('{ArrowUp}')
      await expect.element(input).toHaveValue(name === 'Allowed' ? '3' : '2')
    }
  })

  it('forwards refs, render and state callbacks without adding composition', async () => {
    const root = createRef<HTMLDivElement>(),
      group = createRef<HTMLDivElement>()
    const input = createRef<HTMLInputElement>(),
      increment = createRef<HTMLButtonElement>()
    const decrement = createRef<HTMLButtonElement>(),
      scrub = createRef<HTMLSpanElement>()
    const screen = await render(
      <NumberField.Root
        defaultValue={7}
        ref={root}
        render={(props, state) => <div {...props} data-value={state.value} />}
        className={(state) => (state.value === 7 ? 'root-seven' : undefined)}
        style={{ padding: 9 }}
      >
        <NumberField.Group
          ref={group}
          render={<div data-testid="group" />}
          className="group-static"
          style={(state) => ({ gap: state.value ?? 0 })}
        >
          <NumberField.Decrement
            ref={decrement}
            render={(props, state) => <button {...props} data-value={state.value} />}
            className="decrement-static"
            style={{ width: 51 }}
          />
          <NumberField.Input
            ref={input}
            aria-label="Rendered"
            render={<input data-testid="input" />}
            className={(state) => (state.value === 7 ? 'input-seven' : undefined)}
            style={(state) => ({ letterSpacing: state.value ?? 0 })}
          />
          <NumberField.Increment
            ref={increment}
            render={<button data-testid="increment" />}
            className={(state) => (state.value === 7 ? 'increment-seven' : undefined)}
            style={(state) => ({ width: state.value === 7 ? 53 : 54 })}
          />
        </NumberField.Group>
        <NumberField.ScrubArea
          ref={scrub}
          render={(props, state) => <span {...props} data-value={state.value} />}
          className="scrub-static"
          style={(state) => ({ padding: state.value ?? 0 })}
        >
          Drag
        </NumberField.ScrubArea>
      </NumberField.Root>
    )
    expect(root.current?.dataset.value).toBe('7')
    expect(root.current?.className).toBe('root-seven')
    expect(root.current?.style.padding).toBe('9px')
    expect(group.current).toBe(screen.getByTestId('group').element())
    expect(group.current?.style.gap).toBe('7px')
    expect(input.current).toBe(screen.getByTestId('input').element())
    expect(input.current?.style.letterSpacing).toBe('7px')
    expect(increment.current).toBe(screen.getByTestId('increment').element())
    expect(increment.current?.style.width).toBe('53px')
    expect(decrement.current?.dataset.value).toBe('7')
    expect(decrement.current?.style.width).toBe('51px')
    expect(scrub.current?.dataset.value).toBe('7')
    expect(scrub.current?.style.padding).toBe('7px')
    expect(root.current?.children).toHaveLength(2)
    expect(group.current?.children).toHaveLength(3)
    expect(screen.container.querySelector('[data-slot]')).toBeNull()
  })

  it('mounts the consumer-rendered cursor through its ref during a real scrub drag', async () => {
    const cursors: HTMLSpanElement[] = []
    const commits: Array<[number | null, string]> = []
    const screen = await render(
      <NumberField.Root
        defaultValue={3}
        onValueCommitted={(value, details) => commits.push([value, details.reason])}
      >
        <NumberField.Input aria-label="Scrubbed" />
        <div style={{ display: 'flex', gap: 80 }}>
          <NumberField.ScrubArea
            data-testid="scrub"
            style={{ display: 'inline-block', padding: 16 }}
          >
            Drag
            <NumberField.ScrubAreaCursor
              ref={(element) => {
                if (element) cursors.push(element)
              }}
              render={(props, state) => <span {...props} data-active={state.scrubbing} />}
              className={(state) => (state.scrubbing ? 'consumer-cursor' : undefined)}
              style={(state) => ({ fontSize: state.scrubbing ? 24 : 16 })}
            >
              ↔
            </NumberField.ScrubAreaCursor>
          </NumberField.ScrubArea>
          <span data-testid="destination" style={{ padding: 16 }}>
            Destination
          </span>
        </div>
      </NumberField.Root>
    )
    await userEvent.dragAndDrop(screen.getByTestId('scrub'), screen.getByTestId('destination'))
    expect(cursors.length).toBeGreaterThan(0)
    const cursor = cursors[0]!
    expect(cursor.tagName).toBe('SPAN')
    expect(cursor.dataset.active).toBe('true')
    expect(cursor.className).toBe('consumer-cursor')
    expect(cursor.style.fontSize).toBe('24px')
    expect(cursor.style.position).toBe('fixed')
    expect(cursor.style.pointerEvents).toBe('none')
    expect(cursor.style.transform).toContain('translate3d(')
    expect(cursor.isConnected).toBe(false)
    expect(commits.at(-1)?.[1]).toBe('scrub')
    expect(commits.at(-1)?.[0]).toBeGreaterThan(3)
  })

  it.each(['light', 'dark'])(
    'lets earlier consumer CSS override state defaults in %s',
    async (theme) => {
      document.documentElement.classList.toggle('dark', theme === 'dark')
      const screen = await render(
        <NumberField.Root>
          <NumberField.Input
            aria-label="Custom"
            aria-invalid="true"
            className="consumer-number-input"
          />
          <NumberField.Increment className="consumer-number-step" />
          <NumberField.Decrement style={{ height: 61 }} />
        </NumberField.Root>
      )
      await screen.getByRole('textbox').click()
      for (const control of [
        screen.getByRole('textbox'),
        screen.getByRole('button', { name: 'Increase' })
      ]) {
        const style = getComputedStyle(control.element())
        await vi.waitFor(() =>
          expect(getComputedStyle(control.element()).borderTopColor).toBe('rgb(20, 80, 120)')
        )
        expect(style.height).toBe('48px')
        expect(style.backgroundColor).toBe('rgb(12, 34, 56)')
        expect(style.color).toBe('rgb(240, 230, 220)')
        expect(style.fontSize).toBe('18px')
        expect(style.paddingLeft).toBe('19px')
        expect(style.borderRadius).toBe('3px')
        expect(style.boxShadow).toBe('none')
        expect(style.opacity).toBe('0.8')
      }
      expect(
        getComputedStyle(screen.getByRole('button', { name: 'Decrease' }).element()).height
      ).toBe('61px')
    }
  )
})
