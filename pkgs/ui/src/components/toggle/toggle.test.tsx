import '../../../fixtures/consumer/src/toggle-consumer.css'
import { createRef, useState, type CSSProperties } from 'react'
import { Toggle as RawToggle } from '@base-ui/react/toggle'
import { ToggleGroup } from '@base-ui/react/toggle-group'
import * as Public from '@cullenlabs/ui/toggle'
import { Toggle } from '@cullenlabs/ui/toggle'
import '@cullenlabs/ui/styles.css'
import { render } from 'vitest-browser-react'
import { userEvent } from 'vitest/browser'

// Consumers depend on the public callable and computed browser presentation, not recipe classes.
it('gives a standalone toggle the default 36px target', async () => {
  const screen = await render(<Toggle>Bold</Toggle>)
  expect(
    screen.getByRole('button', { name: 'Bold' }).element().getBoundingClientRect().height
  ).toBe(36)
})
it('exports a single callable without injecting composition or metadata', async () => {
  expect(Object.keys(Public)).toEqual(['Toggle'])
  const screen = await render(<Toggle aria-label="Bare" variant="outline" size="sm" />)
  const button = screen.getByRole('button').element()
  expect(button.children).toHaveLength(0)
  for (const name of ['data-slot', 'data-size', 'data-icon', 'variant', 'size', 'id'])
    expect(button.hasAttribute(name)).toBe(false)
})
function ControlledToggle() {
  const [pressed, setPressed] = useState(false)
  return (
    <>
      <Toggle pressed={pressed} onPressedChange={setPressed}>
        Controlled
      </Toggle>
      <output>{pressed ? 'On' : 'Off'}</output>
    </>
  )
}
it('repeatedly toggles controlled and uncontrolled buttons with pointer, Space and Enter', async () => {
  const screen = await render(
    <>
      <ControlledToggle />
      <Toggle defaultPressed>Uncontrolled</Toggle>
    </>
  )
  for (const name of ['Controlled', 'Uncontrolled']) {
    const button = screen.getByRole('button', { name, exact: true })
    let pressed = name === 'Uncontrolled'
    await expect.element(button).toHaveAttribute('aria-pressed', String(pressed))
    for (let cycle = 0; cycle < 2; cycle++) {
      await button.click()
      pressed = !pressed
      await expect.element(button).toHaveAttribute('aria-pressed', String(pressed))
      for (const key of [' ', '{Enter}']) {
        await userEvent.keyboard(key)
        pressed = !pressed
        await expect.element(button).toHaveAttribute('aria-pressed', String(pressed))
        await expect.element(button).toHaveFocus()
      }
    }
  }
  await expect.element(screen.getByRole('status')).toHaveTextContent('Off')
})
it('honors standalone change cancellation independently of a successful control', async () => {
  const changes: boolean[] = []
  const screen = await render(
    <>
      <Toggle
        onPressedChange={(next, details) => {
          changes.push(next)
          expect(details.reason).toBe('none')
          details.cancel()
        }}
      >
        Veto change
      </Toggle>
      <Toggle>Permit change</Toggle>
    </>
  )
  await screen.getByRole('button', { name: 'Veto change' }).click()
  expect(changes).toEqual([true])
  await expect
    .element(screen.getByRole('button', { name: 'Veto change' }))
    .toHaveAttribute('aria-pressed', 'false')
  await screen.getByRole('button', { name: 'Permit change' }).click()
  await expect
    .element(screen.getByRole('button', { name: 'Permit change' }))
    .toHaveAttribute('aria-pressed', 'true')
})
it('honors native handler veto independently of a successful control', async () => {
  const screen = await render(
    <>
      <Toggle onClick={(event) => event.preventBaseUIHandler()}>Veto native</Toggle>
      <Toggle>Permit native</Toggle>
    </>
  )
  await screen.getByRole('button', { name: 'Veto native' }).click()
  await expect
    .element(screen.getByRole('button', { name: 'Veto native' }))
    .toHaveAttribute('aria-pressed', 'false')
  await screen.getByRole('button', { name: 'Permit native' }).click()
  await expect
    .element(screen.getByRole('button', { name: 'Permit native' }))
    .toHaveAttribute('aria-pressed', 'true')
})
it('retains native disabled focus exclusion alongside an enabled control', async () => {
  const screen = await render(
    <>
      <button>Before</button>
      <Toggle disabled defaultPressed>
        Disabled
      </Toggle>
      <Toggle>Enabled</Toggle>
    </>
  )
  const disabled = screen.getByRole('button', { name: 'Disabled' })
  expect(disabled.element()).toBeInstanceOf(HTMLButtonElement)
  await expect.element(disabled).toBeDisabled()
  expect(getComputedStyle(disabled.element()).opacity).toBe('0.5')
  await screen.getByRole('button', { name: 'Before' }).click()
  await userEvent.tab()
  await expect.element(screen.getByRole('button', { name: 'Enabled' })).toHaveFocus()
  await userEvent.keyboard(' ')
  await expect
    .element(screen.getByRole('button', { name: 'Enabled' }))
    .toHaveAttribute('aria-pressed', 'true')
  await expect.element(disabled).toHaveAttribute('aria-pressed', 'true')
})
it('matches installed nonparticipation in native forms despite supplied type and form', async () => {
  for (const Component of [RawToggle, Toggle]) {
    const form = createRef<HTMLFormElement>()
    const submissions: string[] = []
    const screen = await render(
      <form
        id="format-form"
        ref={form}
        onSubmit={(event) => {
          event.preventDefault()
          submissions.push('submitted')
        }}
      >
        <input name="text" defaultValue="Draft" />
        <Component name="format" value="bold" type="submit" form="elsewhere">
          Format
        </Component>
        <button type="submit">Submit</button>
      </form>
    )
    const button = screen.getByRole('button', { name: 'Format' })
    await expect.element(button).toHaveAttribute('type', 'button')
    expect(button.element().hasAttribute('form')).toBe(false)
    for (const pressed of [true, false]) {
      await button.click()
      await expect.element(button).toHaveAttribute('aria-pressed', String(pressed))
      expect([...new FormData(form.current!).entries()]).toEqual([['text', 'Draft']])
      expect(submissions).toEqual([])
    }
    await screen.getByRole('button', { name: 'Submit', exact: true }).click()
    expect(submissions).toEqual(['submitted'])
    await screen.unmount()
  }
})
it.each(['element', 'callback'] as const)(
  'preserves %s render, button refs, state callbacks and caller children',
  async (mode) => {
    const ref = createRef<HTMLButtonElement>(),
      changes: boolean[] = []
    const screen = await render(
      <Toggle
        ref={ref}
        title="Caller"
        render={
          mode === 'element' ? (
            <button data-render="element" />
          ) : (
            (props, state) => (
              <button
                {...props}
                data-render="callback"
                title={state.pressed ? 'Pressed' : 'Caller'}
              />
            )
          )
        }
        className={(state) => (state.pressed ? 'pressed-class' : 'initial-class')}
        style={(state) => ({ borderRadius: state.pressed ? 4 : 8 })}
        onPressedChange={(next) => changes.push(next)}
      >
        <svg aria-hidden="true" className="consumer-toggle-icon" viewBox="0 0 24 24">
          <path d="M4 12h16" />
        </svg>
        Custom
      </Toggle>
    )
    const button = screen.getByRole('button', { name: 'Custom' })
    expect(ref.current).toBe(button.element())
    expect(ref.current?.children).toHaveLength(1)
    expect(ref.current?.getAttribute('data-render')).toBe(mode)
    expect(getComputedStyle(ref.current!).height).toBe('36px')
    expect(getComputedStyle(ref.current!.firstElementChild!).width).toBe('24px')
    await expect.element(button).toHaveClass('initial-class')
    await button.click()
    await expect.element(button).toHaveClass('pressed-class')
    expect(getComputedStyle(ref.current!).borderRadius).toBe('4px')
    expect(changes).toEqual([true])
  }
)
it('keeps explicit value selection and keyboard navigation with installed ToggleGroup', async () => {
  const screen = await render(
    <ToggleGroup defaultValue={['bold']} aria-label="Formatting">
      <Toggle value="bold">Bold</Toggle>
      <Toggle value="italic">Italic</Toggle>
    </ToggleGroup>
  )
  const bold = screen.getByRole('button', { name: 'Bold' }),
    italic = screen.getByRole('button', { name: 'Italic' })
  await expect.element(bold).toHaveAttribute('aria-pressed', 'true')
  await bold.click()
  await expect.element(bold).toHaveAttribute('aria-pressed', 'false')
  await userEvent.keyboard('{ArrowRight}')
  await expect.element(italic).toHaveFocus()
  await userEvent.keyboard(' ')
  await expect.element(italic).toHaveAttribute('aria-pressed', 'true')
  await expect.element(bold).toHaveAttribute('aria-pressed', 'false')
})
it.each(['light', 'dark'])(
  'supports both variants, all sizes, native state colors and consumer overrides in %s',
  async (theme) => {
    document.documentElement.classList.toggle('dark', theme === 'dark')
    const scope: CSSProperties & {
      '--muted': string
      '--foreground': string
      '--input': string
      '--ring': string
      '--destructive': string
    } = {
      '--muted': 'rgb(100, 110, 120)',
      '--foreground': 'rgb(10, 20, 30)',
      '--input': 'rgb(70, 80, 90)',
      '--ring': 'rgb(30, 90, 120)',
      '--destructive': 'rgb(180, 20, 30)',
      fontFamily: 'monospace'
    }
    const screen = await render(
      <div style={scope}>
        {(['default', 'outline'] as const).map((variant) =>
          (['default', 'sm', 'lg'] as const).map((size) => (
            <Toggle
              key={`${variant}-${size}`}
              variant={variant}
              size={size}
            >{`${variant} ${size}`}</Toggle>
          ))
        )}
        <Toggle className="consumer-toggle">Earlier</Toggle>
        <Toggle style={{ height: 52, paddingInline: 24, backgroundColor: 'rgb(1, 2, 3)' }}>
          Inline
        </Toggle>
        <Toggle aria-invalid="true" variant="outline">
          Invalid
        </Toggle>
        <Toggle hidden data-testid="hidden">
          Hidden
        </Toggle>
      </div>
    )
    for (const variant of ['default', 'outline'])
      for (const [size, height, padding] of [
        ['default', 36, 12],
        ['sm', 32, 12],
        ['lg', 40, 16]
      ] as const) {
        const button = screen.getByRole('button', { name: `${variant} ${size}`, exact: true }),
          element = button.element()
        expect(getComputedStyle(element).height).toBe(`${height}px`)
        expect(getComputedStyle(element).minWidth).toBe(`${height}px`)
        expect(getComputedStyle(element).paddingInlineStart).toBe(`${padding}px`)
        expect(getComputedStyle(element).fontFamily).toBe('monospace')
        expect(getComputedStyle(element).backgroundColor).toBe('rgba(0, 0, 0, 0)')
        if (variant === 'outline')
          expect(getComputedStyle(element).borderTopColor).toBe('rgb(70, 80, 90)')
        await button.hover()
        await expect
          .poll(() => getComputedStyle(element).backgroundColor)
          .toBe('rgb(100, 110, 120)')
        await button.click()
        await screen.getByRole('button', { name: 'Inline', exact: true }).hover()
        await expect
          .poll(() => getComputedStyle(element).backgroundColor)
          .toBe('rgb(100, 110, 120)')
        await userEvent.keyboard(' ')
        await expect.element(button).toHaveAttribute('aria-pressed', 'false')
        expect(getComputedStyle(element).boxShadow).not.toBe('none')
      }
    const earlier = screen.getByRole('button', { name: 'Earlier' })
    expect(getComputedStyle(earlier.element()).height).toBe('48px')
    expect(getComputedStyle(earlier.element()).paddingInlineStart).toBe('20px')
    expect(getComputedStyle(earlier.element()).borderRadius).toBe('5px')
    await earlier.click()
    await expect
      .poll(() => getComputedStyle(earlier.element()).backgroundColor)
      .toBe('rgb(90, 40, 70)')
    expect(
      getComputedStyle(screen.getByRole('button', { name: 'Inline', exact: true }).element()).height
    ).toBe('52px')
    expect(
      getComputedStyle(screen.getByRole('button', { name: 'Invalid', exact: true }).element())
        .borderTopColor
    ).toBe('rgb(180, 20, 30)')
    await expect.element(screen.getByTestId('hidden')).not.toBeVisible()
  }
)
it.each(['ltr', 'rtl'] as const)(
  'uses caller-owned icon metadata for logical spacing in %s',
  async (dir) => {
    const screen = await render(
      <div dir={dir}>
        {(['default', 'sm', 'lg'] as const).map((size) => (
          <Toggle key={size} size={size} aria-label={size}>
            <svg data-icon="inline-start" data-testid={size} aria-hidden="true" />
            Label
          </Toggle>
        ))}
      </div>
    )
    for (const [size, padding] of [
      ['default', 10],
      ['sm', 8],
      ['lg', 12]
    ] as const) {
      const css = getComputedStyle(screen.getByRole('button', { name: size }).element())
      expect(css.paddingInlineStart).toBe(`${padding}px`)
      expect(dir === 'rtl' ? css.paddingRight : css.paddingLeft).toBe(`${padding}px`)
      expect(getComputedStyle(screen.getByTestId(size).element()).width).toBe('16px')
    }
  }
)
