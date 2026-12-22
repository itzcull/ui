import '../../../fixtures/consumer/src/switch-consumer.css'
import { createRef, useState, type CSSProperties } from 'react'
import { Switch as RawSwitch } from '@base-ui/react/switch'
import * as Public from '@cullenlabs/ui/switch'
import { Switch } from '@cullenlabs/ui/switch'
import { Field } from '@cullenlabs/ui/field'
import '@cullenlabs/ui/styles.css'
import { render } from 'vitest-browser-react'
import { userEvent } from 'vitest/browser'

// Public parts with real browser input and CSS are the consumer contract, not wrapper internals.
it('exports only two explicit parts without injected content or metadata', async () => {
  expect(Object.keys(Public)).toEqual(['Switch'])
  expect(Object.keys(Switch).sort()).toEqual(['Root', 'Thumb'])
  const screen = await render(<Switch.Root aria-label="Bare" size="sm" />)
  const root = screen.getByRole('switch').element()
  expect(root.children).toHaveLength(0)
  for (const attribute of ['data-slot', 'data-size', 'size'])
    expect(root.hasAttribute(attribute)).toBe(false)
})
it.each(['default', 'sm'] as const)(
  'sizes the %s track and thumb and moves within settled bounds',
  async (size) => {
    const screen = await render(
      <Switch.Root size={size} aria-label="Setting">
        <Switch.Thumb data-testid="thumb" />
      </Switch.Root>
    )
    const root = screen.getByRole('switch'),
      thumb = screen.getByTestId('thumb').element()
    const width = size === 'sm' ? 24 : 32,
      height = size === 'sm' ? 14 : 18.4,
      diameter = size === 'sm' ? 12 : 16
    expect(root.element().getBoundingClientRect().width).toBe(width)
    expect(root.element().getBoundingClientRect().height).toBeCloseTo(height, 1)
    expect(thumb.getBoundingClientRect().width).toBe(diameter)
    for (const checked of [true, false, true, false]) {
      await root.click()
      await expect.element(root).toHaveAttribute('aria-checked', String(checked))
      await expect
        .poll(
          () => thumb.getBoundingClientRect().left - root.element().getBoundingClientRect().left
        )
        .toBeCloseTo(checked ? width - diameter - 1 : 1, 1)
    }
  }
)

it.each(['ltr', 'rtl'] as const)(
  'keeps both sizes inside the track through caller markup in %s',
  async (dir) => {
    const screen = await render(
      <div dir={dir} style={{ display: 'grid', gap: 40, padding: 24 }}>
        {(['default', 'sm'] as const).map((size) => (
          <Switch.Root key={size} size={size} aria-label={size} nativeButton render={<button />}>
            <span style={{ display: 'inline-flex' }}>
              <Switch.Thumb data-testid={size} />
            </span>
          </Switch.Root>
        ))}
      </div>
    )
    for (const size of ['default', 'sm'] as const) {
      const root = screen.getByRole('switch', { name: size }),
        thumb = screen.getByTestId(size).element()
      const diameter = size === 'sm' ? 12 : 16,
        width = size === 'sm' ? 24 : 32
      expect(root.element().getBoundingClientRect().width).toBe(width)
      expect(thumb.getBoundingClientRect().width).toBe(diameter)
      for (const checked of [true, false, true, false]) {
        await root.click()
        await expect.element(root).toHaveAttribute('aria-checked', String(checked))
        const expected = checked === (dir === 'ltr') ? width - diameter - 1 : 1
        await expect
          .poll(
            () => thumb.getBoundingClientRect().left - root.element().getBoundingClientRect().left
          )
          .toBeCloseTo(expected, 1)
        expect(thumb.getBoundingClientRect().top).toBeGreaterThanOrEqual(
          root.element().getBoundingClientRect().top
        )
        expect(thumb.getBoundingClientRect().bottom).toBeLessThanOrEqual(
          root.element().getBoundingClientRect().bottom
        )
      }
      // A real pointer position outside the visible track lands on its expanded hit area.
      await root.click({ position: { x: -5, y: 5 } })
      await expect.element(root).toHaveAttribute('aria-checked', 'true')
    }
  }
)

it.each(['ltr', 'rtl'] as const)(
  'supports independent thumb dimensions and logical travel overrides inside opposite %s ancestry',
  async (dir) => {
    const screen = await render(
      <div dir={dir === 'ltr' ? 'rtl' : 'ltr'} style={{ display: 'grid', gap: 40, padding: 24 }}>
        <Switch.Root dir={dir} aria-label="Custom travel" className="consumer-switch">
          <Switch.Thumb className="consumer-switch-thumb" data-testid="custom-travel" />
        </Switch.Root>
        <Switch.Root dir={dir} aria-label="Width only">
          <Switch.Thumb style={{ width: 14 }} data-testid="width-only" />
        </Switch.Root>
      </div>
    )
    for (const [name, id, diameter, travel] of [
      ['Custom travel', 'custom-travel', 18, 12],
      ['Width only', 'width-only', 14, 14]
    ] as const) {
      const root = screen.getByRole('switch', { name }),
        thumb = screen.getByTestId(id).element()
      expect(thumb.getBoundingClientRect().width).toBe(diameter)
      for (const checked of [true, false, true, false]) {
        await root.click()
        await expect.element(root).toHaveAttribute('aria-checked', String(checked))
        const initial = dir === 'ltr' ? 1 : 31 - diameter
        await expect
          .poll(
            () => thumb.getBoundingClientRect().left - root.element().getBoundingClientRect().left
          )
          .toBeCloseTo(initial + (checked ? travel * (dir === 'ltr' ? 1 : -1) : 0), 1)
      }
    }
  }
)

function ControlledSwitch() {
  const [checked, setChecked] = useState(false)
  return (
    <>
      <Switch.Root id="controlled" checked={checked} onCheckedChange={setChecked}>
        <Switch.Thumb />
      </Switch.Root>
      <label htmlFor="controlled">Controlled</label>
      <output>{checked ? 'Enabled' : 'Off'}</output>
    </>
  )
}

it('toggles uncontrolled and caller-controlled settings using pointer, label and keyboard', async () => {
  const screen = await render(
    <div style={{ display: 'grid', gap: 32 }}>
      <ControlledSwitch />
      <Switch.Root aria-label="Uncontrolled" defaultChecked>
        <Switch.Thumb />
      </Switch.Root>
    </div>
  )
  const controlled = screen.getByRole('switch', { name: 'Controlled', exact: true })
  await screen.getByText('Controlled', { exact: true }).click()
  await expect.element(controlled).toHaveAttribute('aria-checked', 'true')
  await expect.element(screen.getByRole('status')).toHaveTextContent('Enabled')
  await controlled.click()
  await expect.element(controlled).toHaveAttribute('aria-checked', 'false')
  for (const name of ['Controlled', 'Uncontrolled']) {
    const root = screen.getByRole('switch', { name, exact: true })
    await root.click()
    const current = root.element().getAttribute('aria-checked') === 'true'
    for (const key of [' ', '{Enter}']) {
      await userEvent.keyboard(key)
      await expect
        .element(root)
        .toHaveAttribute('aria-checked', String(key === ' ' ? !current : current))
    }
  }
})

it('keeps read-only and disabled settings unchanged while an enabled setting changes', async () => {
  const form = createRef<HTMLFormElement>(),
    disabledInput = createRef<HTMLInputElement>()
  const screen = await render(
    <form ref={form} style={{ display: 'grid', gap: 40 }}>
      <Switch.Root aria-label="Readonly" readOnly name="readonly" defaultChecked value="yes">
        <Switch.Thumb />
      </Switch.Root>
      <Switch.Root
        id="disabled-setting"
        disabled
        name="disabled"
        defaultChecked
        inputRef={disabledInput}
      >
        <Switch.Thumb />
      </Switch.Root>
      <label htmlFor="disabled-setting">Disabled</label>
      <Switch.Root aria-label="Enabled" name="enabled">
        <Switch.Thumb />
      </Switch.Root>
    </form>
  )
  const readonly = screen.getByRole('switch', { name: 'Readonly' }),
    disabled = screen.getByRole('switch', { name: 'Disabled' })
  await expect.element(readonly).toHaveAttribute('aria-readonly', 'true')
  await readonly.click()
  await userEvent.keyboard(' ')
  await expect.element(readonly).toHaveAttribute('aria-checked', 'true')
  await expect.element(disabled).toHaveAttribute('aria-disabled', 'true')
  expect(disabledInput.current?.disabled).toBe(true)
  // Real disabled pointer nonactivation is exercised by the static page test.
  await expect.element(disabled).toHaveAttribute('aria-checked', 'true')
  await screen.getByRole('switch', { name: 'Enabled' }).click()
  expect([...new FormData(form.current!).entries()]).toEqual([
    ['readonly', 'yes'],
    ['enabled', 'on']
  ])
})

it('honors change cancellation independently of an uncontrolled successful control', async () => {
  const screen = await render(
    <div style={{ display: 'grid', gap: 40 }}>
      <Switch.Root
        aria-label="Veto change"
        onCheckedChange={(_next, details) => {
          expect(details.reason).toBe('none')
          details.cancel()
        }}
      >
        <Switch.Thumb />
      </Switch.Root>
      <Switch.Root aria-label="Permit change">
        <Switch.Thumb />
      </Switch.Root>
    </div>
  )
  await screen.getByRole('switch', { name: 'Veto change' }).click()
  await expect
    .element(screen.getByRole('switch', { name: 'Veto change' }))
    .toHaveAttribute('aria-checked', 'false')
  await screen.getByRole('switch', { name: 'Permit change' }).click()
  await expect
    .element(screen.getByRole('switch', { name: 'Permit change' }))
    .toHaveAttribute('aria-checked', 'true')
})

it('honors a native handler veto independently of an uncontrolled successful control', async () => {
  const screen = await render(
    <div style={{ display: 'grid', gap: 40 }}>
      <Switch.Root aria-label="Veto native" onClick={(event) => event.preventBaseUIHandler()}>
        <Switch.Thumb />
      </Switch.Root>
      <Switch.Root aria-label="Permit native">
        <Switch.Thumb />
      </Switch.Root>
    </div>
  )
  await screen.getByRole('switch', { name: 'Veto native' }).click()
  await expect
    .element(screen.getByRole('switch', { name: 'Veto native' }))
    .toHaveAttribute('aria-checked', 'false')
  await screen.getByRole('switch', { name: 'Permit native' }).click()
  await expect
    .element(screen.getByRole('switch', { name: 'Permit native' }))
    .toHaveAttribute('aria-checked', 'true')
})

it('participates directly in Field naming, descriptions and required validation', async () => {
  const input = createRef<HTMLInputElement>(),
    actions = createRef<Field.Root.Actions>()
  const screen = await render(
    <Field.Root name="consent" actionsRef={actions}>
      <Field.Label>Consent</Field.Label>
      <Field.Description>Required for notifications</Field.Description>
      <Switch.Root required inputRef={input}>
        <Switch.Thumb />
      </Switch.Root>
      <Field.Error match="valueMissing">Enable notifications</Field.Error>
    </Field.Root>
  )
  const root = screen.getByRole('switch', { name: 'Consent' })
  await expect.element(root).toHaveAccessibleDescription('Required for notifications')
  expect(input.current?.name).toBe('consent')
  expect(input.current?.required).toBe(true)
  actions.current?.validate()
  await expect.element(root).toHaveAttribute('aria-invalid', 'true')
  await expect.element(screen.getByText('Enable notifications')).toBeVisible()
  await screen.getByText('Consent', { exact: true }).click()
  expect(input.current?.checked).toBe(true)
  actions.current?.validate()
  await expect.element(root).not.toHaveAttribute('aria-invalid', 'true')
})

it.each(['element', 'callback'] as const)(
  'preserves %s render, distinct refs, callbacks and caller children',
  async (mode) => {
    const root = createRef<HTMLElement>(),
      input = createRef<HTMLInputElement>(),
      thumb = createRef<HTMLSpanElement>()
    const events: string[] = [],
      states: boolean[] = []
    const screen = await render(
      <Switch.Root
        ref={root}
        inputRef={input}
        aria-label="Custom"
        nativeButton
        render={
          mode === 'element' ? (
            <button title="Root" />
          ) : (
            (props, state) => <button {...props} title={state.checked ? 'On' : 'Root'} />
          )
        }
        className={(state) => {
          states.push(state.checked)
          return 'caller-root'
        }}
        style={(state) => ({ borderRadius: state.checked ? 4 : 6 })}
        onClick={() => events.push('click')}
      >
        <span data-testid="owned" style={{ display: 'inline-flex' }}>
          <Switch.Thumb
            ref={thumb}
            title="Thumb"
            className={(state) => (state.checked ? 'caller-checked' : 'caller-thumb')}
            style={(state) => ({ opacity: state.checked ? 0.8 : 1 })}
            render={
              mode === 'element' ? (
                <span data-render="element" />
              ) : (
                (props) => <span {...props} data-render="callback" />
              )
            }
          />
        </span>
      </Switch.Root>
    )
    expect(root.current).toBe(screen.getByRole('switch').element())
    expect(root.current?.tagName).toBe('BUTTON')
    expect(input.current?.tagName).toBe('INPUT')
    expect(input.current).not.toBe(root.current)
    expect(input.current?.type).toBe('checkbox')
    expect(thumb.current?.parentElement).toBe(screen.getByTestId('owned').element())
    expect(thumb.current?.getAttribute('data-render')).toBe(mode)
    expect(root.current?.children).toHaveLength(1)
    expect(root.current?.classList.contains('caller-root')).toBe(true)
    await screen.getByRole('switch').click()
    expect(events).toEqual(['click'])
    expect(states).toContain(false)
    expect(states).toContain(true)
    expect(thumb.current?.classList.contains('caller-checked')).toBe(true)
    expect(getComputedStyle(root.current!).borderRadius).toBe('4px')
    expect(getComputedStyle(thumb.current!).opacity).toBe('0.8')
    expect(input.current?.checked).toBe(true)
  }
)

it.each(['light', 'dark'])(
  'allows earlier CSS, inline values and scoped theme tokens in %s',
  async (theme) => {
    document.documentElement.classList.toggle('dark', theme === 'dark')
    const scope: CSSProperties & {
      '--primary': string
      '--input': string
      '--background': string
      '--foreground': string
      '--primary-foreground': string
    } = {
      '--primary': 'rgb(20, 60, 90)',
      '--input': 'rgb(100, 110, 120)',
      '--background': 'rgb(240, 230, 220)',
      '--foreground': 'rgb(10, 20, 30)',
      '--primary-foreground': 'rgb(200, 210, 220)',
      fontFamily: 'monospace'
    }
    const screen = await render(
      <div style={{ ...scope, display: 'grid', gap: 40 }}>
        <Switch.Root aria-label="Tokens" defaultChecked>
          <Switch.Thumb data-testid="token-thumb" />
        </Switch.Root>
        <Switch.Root aria-label="Earlier" className="consumer-switch">
          <Switch.Thumb className="consumer-switch-thumb" data-testid="earlier-thumb" />
        </Switch.Root>
        <Switch.Root
          aria-label="Inline"
          style={{ width: 40, height: 22, backgroundColor: 'rgb(1, 2, 3)' }}
        >
          <Switch.Thumb style={{ width: 18, height: 18 }} data-testid="inline-thumb" />
        </Switch.Root>
        <Switch.Root aria-label="Invalid" aria-invalid="true">
          <Switch.Thumb />
        </Switch.Root>
        <Switch.Root aria-label="Hidden" hidden data-testid="hidden-root" />
        <Switch.Root aria-label="Hidden thumb">
          <Switch.Thumb hidden data-testid="hidden-thumb" />
        </Switch.Root>
      </div>
    )
    const tokens = screen.getByRole('switch', { name: 'Tokens' }),
      tokenThumb = screen.getByTestId('token-thumb').element()
    expect(getComputedStyle(tokens.element()).backgroundColor).toBe('rgb(20, 60, 90)')
    expect(getComputedStyle(tokens.element()).fontFamily).toBe('monospace')
    expect(getComputedStyle(tokenThumb).backgroundColor).toBe(
      theme === 'dark' ? 'rgb(200, 210, 220)' : 'rgb(240, 230, 220)'
    )
    expect(getComputedStyle(tokenThumb).pointerEvents).toBe('none')
    await tokens.click()
    await expect
      .poll(() => getComputedStyle(tokenThumb).backgroundColor)
      .toBe(theme === 'dark' ? 'rgb(10, 20, 30)' : 'rgb(240, 230, 220)')
    await userEvent.keyboard(' ')
    expect(getComputedStyle(tokens.element()).boxShadow).not.toBe('none')
    const earlier = screen.getByRole('switch', { name: 'Earlier' })
    for (const checked of [true, false]) {
      await earlier.click()
      await expect.element(earlier).toHaveAttribute('aria-checked', String(checked))
      expect(getComputedStyle(earlier.element()).backgroundColor).toBe('rgb(20, 60, 90)')
      expect(getComputedStyle(earlier.element()).borderRadius).toBe('5px')
      expect(getComputedStyle(screen.getByTestId('earlier-thumb').element()).borderRadius).toBe(
        '3px'
      )
    }
    expect(
      screen.getByRole('switch', { name: 'Inline' }).element().getBoundingClientRect().width
    ).toBe(40)
    expect(screen.getByTestId('inline-thumb').element().getBoundingClientRect().width).toBe(18)
    expect(
      getComputedStyle(screen.getByRole('switch', { name: 'Invalid' }).element()).boxShadow
    ).not.toBe('none')
    await expect.element(screen.getByTestId('hidden-root')).not.toBeVisible()
    await expect.element(screen.getByTestId('hidden-thumb')).not.toBeVisible()
  }
)

it('keeps read-only switches unchanged through direct and label activation', async () => {
  for (const Parts of [RawSwitch, Switch]) {
    const form = createRef<HTMLFormElement>(),
      readonlyInput = createRef<HTMLInputElement>(),
      enabledInput = createRef<HTMLInputElement>()
    const readonlyChanges: boolean[] = [],
      enabledChanges: boolean[] = []
    const screen = await render(
      <form ref={form} style={{ display: 'grid', gap: 40, padding: 24 }}>
        <Parts.Root
          id="probe-readonly"
          readOnly
          name="readonly"
          defaultChecked
          inputRef={readonlyInput}
          onCheckedChange={(next) => readonlyChanges.push(next)}
        >
          R
        </Parts.Root>
        <label htmlFor="probe-readonly">Readonly probe</label>
        <Parts.Root
          id="probe-enabled"
          name="enabled"
          defaultChecked
          inputRef={enabledInput}
          onCheckedChange={(next) => enabledChanges.push(next)}
        >
          E
        </Parts.Root>
        <label htmlFor="probe-enabled">Enabled probe</label>
      </form>
    )
    const readonly = screen.getByRole('switch', { name: 'Readonly probe', exact: true }),
      enabled = screen.getByRole('switch', { name: 'Enabled probe', exact: true })
    await expect.element(readonly).toHaveAttribute('aria-readonly', 'true')
    await readonly.click()
    await userEvent.keyboard(' ')
    await userEvent.keyboard('{Enter}')
    await expect.element(readonly).toHaveAttribute('aria-checked', 'true')
    expect(readonlyInput.current?.checked).toBe(true)
    expect(readonlyChanges).toEqual([])
    expect([...new FormData(form.current!).entries()]).toEqual([
      ['readonly', 'on'],
      ['enabled', 'on']
    ])
    await enabled.click()
    await expect.element(enabled).toHaveAttribute('aria-checked', 'false')
    await userEvent.keyboard(' ')
    await expect.element(enabled).toHaveAttribute('aria-checked', 'true')
    expect(enabledInput.current?.checked).toBe(true)
    expect(enabledChanges).toEqual([false, true])
    await screen.getByText('Readonly probe', { exact: true }).click()
    await expect.element(readonly).toHaveAttribute('aria-checked', 'true')
    expect(readonlyInput.current?.checked).toBe(true)
    expect(readonlyChanges).toEqual([])
    expect([...new FormData(form.current!).entries()]).toEqual([
      ['readonly', 'on'],
      ['enabled', 'on']
    ])
    await screen.getByText('Enabled probe', { exact: true }).click()
    await expect.element(enabled).toHaveAttribute('aria-checked', 'false')
    expect(enabledInput.current?.checked).toBe(false)
    expect(enabledChanges).toEqual([false, true, false])
    expect([...new FormData(form.current!).entries()]).toEqual([['readonly', 'on']])
    await screen.unmount()
  }
})

it('omits disabled switches and their fallback values from form submission', async () => {
  for (const Parts of [RawSwitch, Switch]) {
    const form = createRef<HTMLFormElement>()
    const screen = await render(
      <form ref={form}>
        <Parts.Root aria-label="Disabled fallback" name="fallback" disabled uncheckedValue="off" />
        <Parts.Root aria-label="Disabled checked" name="checked-disabled" disabled defaultChecked />
        <Parts.Root aria-label="Disabled empty" name="empty-disabled" disabled />
        <Parts.Root aria-label="Enabled checked" name="enabled" defaultChecked value="yes" />
        <Parts.Root aria-label="Enabled fallback" name="enabled-fallback" uncheckedValue="no">
          Toggle
        </Parts.Root>
      </form>
    )
    expect([...new FormData(form.current!).entries()]).toEqual([
      ['enabled', 'yes'],
      ['enabled-fallback', 'no']
    ])
    const enabled = screen.getByRole('switch', { name: 'Enabled fallback' })
    await expect.element(enabled).toBeVisible()
    expect(enabled.element().getBoundingClientRect().width).toBeGreaterThan(0)
    expect(enabled.element().getBoundingClientRect().height).toBeGreaterThan(0)
    await enabled.click()
    expect([...new FormData(form.current!).entries()]).toEqual([
      ['enabled', 'yes'],
      ['enabled-fallback', 'on']
    ])
    await screen.unmount()
  }
})
