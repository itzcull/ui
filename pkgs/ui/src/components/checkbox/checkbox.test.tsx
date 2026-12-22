import '../../../fixtures/consumer/src/checkbox-consumer.css'
import { createRef, useState, type CSSProperties } from 'react'
import { userEvent } from 'vitest/browser'
import * as Public from '@cullenlabs/ui/checkbox'
import { CheckboxGroup } from '@cullenlabs/ui/checkbox-group'
import { Form } from '@cullenlabs/ui/form'
import { Field } from '@cullenlabs/ui/field'
import { render } from 'vitest-browser-react'
import { Checkbox } from '@cullenlabs/ui/checkbox'
import '@cullenlabs/ui/styles.css'

// Real public composition is the boundary: consumers own content and accessible interaction.
describe('Checkbox public composition', () => {
  it('exports only the installed parts and leaves content explicit', async () => {
    expect(Object.keys(Public)).toEqual(['Checkbox'])
    expect(Object.keys(Checkbox).sort()).toEqual(['Indicator', 'Root'])
    const screen = await render(<Checkbox.Root aria-label="Choice" />)
    const root = screen.getByRole('checkbox').element()
    expect(root.tagName).toBe('SPAN')
    expect(root.children).toHaveLength(0)
    expect(root.hasAttribute('data-slot')).toBe(false)
    expect(getComputedStyle(root).width).toBe('16px')
  })
})

it('toggles by pointer, Space and associated label, forwarding native details', async () => {
  const changes: { checked: boolean; reason: string; event: string }[] = []
  const input = createRef<HTMLInputElement>()
  const screen = await render(
    <>
      <label htmlFor="notify">Notifications</label>
      <Checkbox.Root
        id="notify"
        name="notify"
        inputRef={input}
        onCheckedChange={(checked, details) =>
          changes.push({ checked, reason: details.reason, event: details.event.type })
        }
      >
        <Checkbox.Indicator>✓</Checkbox.Indicator>
      </Checkbox.Root>
    </>
  )
  const box = screen.getByRole('checkbox', { name: 'Notifications' })
  expect(input.current?.id).toBe('notify')
  expect(box.element().id).not.toBe('notify')
  await box.click()
  await expect.element(box).toBeChecked()
  await userEvent.keyboard('[Space]')
  await expect.element(box).not.toBeChecked()
  await screen.getByText('Notifications', { exact: true }).click()
  await expect.element(box).toBeChecked()
  await expect.element(box).toHaveFocus()
  expect(changes).toEqual(
    [true, false, true].map((checked) => ({ checked, reason: 'none', event: 'click' }))
  )
})

it('honors independently canceled uncontrolled changes', async () => {
  const changes: boolean[] = []
  const screen = await render(
    <>
      <Checkbox.Root
        aria-label="Vetoed"
        onCheckedChange={(checked, details) => {
          changes.push(checked)
          details.cancel()
        }}
      />
      <Checkbox.Root aria-label="Permitted" />
    </>
  )
  await screen.getByRole('checkbox', { name: 'Vetoed' }).click()
  await expect.element(screen.getByRole('checkbox', { name: 'Vetoed' })).not.toBeChecked()
  expect(changes).toEqual([true])
  await screen.getByRole('checkbox', { name: 'Permitted' }).click()
  await expect.element(screen.getByRole('checkbox', { name: 'Permitted' })).toBeChecked()
})

it('honors independently prevented native handling without a change veto', async () => {
  let changes = 0
  const screen = await render(
    <>
      <Checkbox.Root
        aria-label="Prevented"
        onClick={(event) => event.preventBaseUIHandler()}
        onCheckedChange={() => changes++}
      />
      <Checkbox.Root aria-label="Allowed" />
    </>
  )
  await screen.getByRole('checkbox', { name: 'Prevented' }).click()
  await expect.element(screen.getByRole('checkbox', { name: 'Prevented' })).not.toBeChecked()
  expect(changes).toBe(0)
  await screen.getByRole('checkbox', { name: 'Allowed' }).click()
  await expect.element(screen.getByRole('checkbox', { name: 'Allowed' })).toBeChecked()
})

it('keeps controlled checked and mixed state separate and ignores disabled/readOnly interaction', async () => {
  function Example() {
    const [checked, setChecked] = useState(false)
    const [mixed, setMixed] = useState(true)
    return (
      <>
        <Checkbox.Root
          aria-label="Controlled"
          checked={checked}
          indeterminate={mixed}
          onCheckedChange={(next) => {
            setChecked(next)
            setMixed(false)
          }}
        >
          <Checkbox.Indicator>{mixed ? '−' : '✓'}</Checkbox.Indicator>
        </Checkbox.Root>
        <Checkbox.Root aria-label="Disabled" disabled defaultChecked />
        <Checkbox.Root aria-label="Read only" readOnly />
      </>
    )
  }
  const screen = await render(<Example />)
  const box = screen.getByRole('checkbox', { name: 'Controlled' })
  await expect.element(box).toHaveAttribute('aria-checked', 'mixed')
  await expect.element(screen.getByText('−')).toBeVisible()
  await box.click()
  await expect.element(box).toBeChecked()
  await expect.element(screen.getByText('✓')).toBeVisible()
  await screen.getByRole('checkbox', { name: 'Read only' }).click()
  await userEvent.keyboard('[Space]')
  await expect.element(screen.getByRole('checkbox', { name: 'Read only' })).not.toBeChecked()
  const disabled = screen.getByRole('checkbox', { name: 'Disabled' })
  await expect.element(disabled).toHaveAttribute('data-disabled')
  // A DOM click attempts activation even though accessibility tooling rejects disabled clicks.
  disabled.element().dispatchEvent(new MouseEvent('click', { bubbles: true }))
  await expect.element(disabled).toBeChecked()
})

it('forwards render forms, refs, callback classes/styles and caller events on both parts', async () => {
  const rootRef = createRef<HTMLElement>()
  const inputRef = createRef<HTMLInputElement>()
  const indicatorRef = createRef<HTMLSpanElement>()
  let rootClicks = 0
  let indicatorClicks = 0
  const screen = await render(
    <Checkbox.Root
      ref={rootRef}
      inputRef={inputRef}
      aria-label="Custom"
      defaultChecked
      nativeButton
      render={<button type="button" />}
      onClick={() => rootClicks++}
      className={(state) => `root-${state.checked}`}
      style={(state) => ({ width: state.checked ? 44 : 36 })}
    >
      <Checkbox.Indicator
        ref={indicatorRef}
        keepMounted
        className={(state) => `indicator-${state.checked}`}
        style={(state) => ({ color: state.checked ? 'rgb(1, 2, 3)' : 'rgb(4, 5, 6)' })}
        render={(props, state) => (
          <em {...props} data-transition={state.transitionStatus ?? 'settled'} />
        )}
        onClick={() => indicatorClicks++}
      >
        Mark
      </Checkbox.Indicator>
    </Checkbox.Root>
  )
  expect(rootRef.current?.tagName).toBe('BUTTON')
  expect(inputRef.current?.type).toBe('checkbox')
  expect(indicatorRef.current?.tagName).toBe('EM')
  await expect.element(screen.getByText('Mark')).toHaveClass('indicator-true')
  expect(getComputedStyle(indicatorRef.current!).color).toBe('rgb(1, 2, 3)')
  await screen.getByText('Mark').click()
  expect(rootClicks).toBe(1)
  expect(indicatorClicks).toBe(1)
  await expect.element(screen.getByRole('checkbox')).toHaveClass('root-false')
  expect(getComputedStyle(rootRef.current!).width).toBe('36px')
  expect(indicatorRef.current?.classList.contains('indicator-false')).toBe(true)
  await expect.poll(() => indicatorRef.current?.dataset.transition).toBe('settled')
})

it('leaves Indicator mounting upstream-owned and hides a retained unchecked mark by state', async () => {
  const screen = await render(
    <div style={{ display: 'grid', gap: 40 }}>
      <Checkbox.Root aria-label="Mounted">
        <Checkbox.Indicator>Transient mark</Checkbox.Indicator>
      </Checkbox.Root>
      <Checkbox.Root aria-label="Retained">
        <Checkbox.Indicator keepMounted>Retained mark</Checkbox.Indicator>
      </Checkbox.Root>
    </div>
  )
  await expect.element(screen.getByText('Transient mark')).not.toBeInTheDocument()
  await expect.element(screen.getByText('Retained mark')).toBeInTheDocument()
  await expect.element(screen.getByText('Retained mark')).not.toBeVisible()
  expect(screen.getByText('Retained mark').element().hasAttribute('hidden')).toBe(false)
  for (const name of ['Mounted', 'Retained']) await screen.getByRole('checkbox', { name }).click()
  await expect.element(screen.getByText('Transient mark')).toBeVisible()
  await expect.element(screen.getByText('Retained mark')).toBeVisible()
  for (const name of ['Mounted', 'Retained']) await screen.getByRole('checkbox', { name }).click()
  await expect.element(screen.getByText('Transient mark')).not.toBeInTheDocument()
  await expect.element(screen.getByText('Retained mark')).toBeInTheDocument()
  await expect.element(screen.getByText('Retained mark')).not.toBeVisible()
})

it('participates in Field labels, descriptions, inherited disability and required Form validation', async () => {
  const screen = await render(
    <Form>
      <Field.Root name="terms">
        <Field.Label>Accept terms</Field.Label>
        <Checkbox.Root required value="accepted">
          <Checkbox.Indicator>✓</Checkbox.Indicator>
        </Checkbox.Root>
        <Field.Description>Required agreement</Field.Description>
        <Field.Error match="valueMissing">Accept before continuing</Field.Error>
      </Field.Root>
      <Field.Root disabled>
        <Field.Label>Locked field</Field.Label>
        <Checkbox.Root />
      </Field.Root>
      <button type="submit">Submit</button>
    </Form>
  )
  const terms = screen.getByRole('checkbox', { name: 'Accept terms' })
  await expect.element(terms).toHaveAccessibleDescription('Required agreement')
  await expect
    .element(screen.getByRole('checkbox', { name: 'Locked field' }))
    .toHaveAttribute('data-disabled')
  await screen.getByRole('button', { name: 'Submit' }).click()
  await expect.element(screen.getByText('Accept before continuing')).toBeVisible()
  await expect.element(terms).toHaveAttribute('aria-invalid', 'true')
  await terms.click()
  await expect.element(screen.getByText('Accept before continuing')).not.toBeInTheDocument()
  await expect.element(terms).toHaveAttribute('data-dirty')
})

it('submits native checked and unchecked values without extra visible controls', async () => {
  const form = createRef<HTMLFormElement>()
  const screen = await render(
    <form ref={form}>
      <Checkbox.Root name="updates" value="yes" uncheckedValue="no" aria-label="Updates" />
      <Checkbox.Root name="omitted" aria-label="Omitted" />
      <Checkbox.Root name="locked" disabled defaultChecked aria-label="Locked" />
    </form>
  )
  expect(Array.from(new FormData(form.current!).entries())).toEqual([['updates', 'no']])
  await screen.getByRole('checkbox', { name: 'Updates' }).click()
  expect(Array.from(new FormData(form.current!).entries())).toEqual([['updates', 'yes']])
})

it('supports a parent Checkbox with the raw group collaborator without exporting a group', async () => {
  function Example() {
    const [value, setValue] = useState(['email'])
    return (
      <CheckboxGroup
        style={{ display: 'grid', gap: 32 }}
        allValues={['email', 'sms']}
        value={value}
        onValueChange={setValue}
      >
        <Checkbox.Root parent aria-label="All updates">
          <Checkbox.Indicator>Parent</Checkbox.Indicator>
        </Checkbox.Root>
        <Checkbox.Root value="email" aria-label="Email" />
        <Checkbox.Root value="sms" aria-label="SMS" />
      </CheckboxGroup>
    )
  }
  const screen = await render(<Example />)
  const parent = screen.getByRole('checkbox', { name: 'All updates' })
  await expect.element(parent).toHaveAttribute('data-parent')
  await expect.element(parent).toHaveAttribute('aria-checked', 'mixed')
  await parent.click()
  await expect.element(screen.getByRole('checkbox', { name: 'Email' })).toBeChecked()
  await expect.element(screen.getByRole('checkbox', { name: 'SMS' })).toBeChecked()
  await expect.element(parent).toBeChecked()
})

it.each(['light', 'dark'])(
  'preserves defaults, hidden, focus and earlier consumer overrides in %s',
  async (theme) => {
    document.documentElement.classList.toggle('dark', theme === 'dark')
    try {
      const scope: CSSProperties & { '--primary': string; '--primary-foreground': string } = {
        '--primary': 'rgb(10, 20, 30)',
        '--primary-foreground': 'rgb(210, 220, 230)'
      }
      const screen = await render(
        <>
          <Checkbox.Root aria-label="Default" />
          <Checkbox.Root aria-label="Invalid" aria-invalid />
          <Checkbox.Root aria-label="Disabled style" disabled />
          <Checkbox.Root hidden data-testid="hidden-root" />
          <Checkbox.Root defaultChecked aria-label="Hidden indicator">
            <Checkbox.Indicator hidden>Hidden mark</Checkbox.Indicator>
          </Checkbox.Root>
          <div style={scope}>
            <Checkbox.Root defaultChecked aria-label="Scoped">
              <Checkbox.Indicator>Token mark</Checkbox.Indicator>
            </Checkbox.Root>
          </div>
          <Checkbox.Root aria-label="Inline" style={{ width: 40, background: 'rgb(50, 60, 70)' }} />
          {['unchecked', 'checked', 'mixed', 'disabled', 'invalid'].map((state) => (
            <Checkbox.Root
              key={state}
              aria-label={`CSS ${state}`}
              defaultChecked={state === 'checked' || state === 'disabled' || state === 'invalid'}
              indeterminate={state === 'mixed'}
              disabled={state === 'disabled'}
              aria-invalid={state === 'invalid' || undefined}
              className="consumer-checkbox-root"
            >
              <Checkbox.Indicator className="consumer-checkbox-indicator">
                <svg className="consumer-checkbox-icon" aria-label={`${state} icon`} />
              </Checkbox.Indicator>
            </Checkbox.Root>
          ))}
        </>
      )
      const base = screen.getByRole('checkbox', { name: 'Default', exact: true })
      expect(getComputedStyle(base.element()).borderRadius).toBe('6px')
      expect(getComputedStyle(base.element(), '::after').left).toBe('-12px')
      expect(
        getComputedStyle(screen.getByRole('checkbox', { name: 'Disabled style' }).element()).opacity
      ).toBe('0.5')
      expect(
        getComputedStyle(screen.getByRole('checkbox', { name: 'Invalid', exact: true }).element())
          .boxShadow
      ).not.toBe('none')
      await userEvent.keyboard('[Tab]')
      base.element().focus()
      await expect.poll(() => getComputedStyle(base.element()).boxShadow).not.toBe('none')
      await expect.element(screen.getByTestId('hidden-root')).not.toBeVisible()
      await expect.element(screen.getByText('Hidden mark')).not.toBeVisible()
      await expect
        .poll(
          () =>
            getComputedStyle(screen.getByRole('checkbox', { name: 'Scoped' }).element())
              .backgroundColor
        )
        .toBe('rgb(10, 20, 30)')
      expect(getComputedStyle(screen.getByText('Token mark').element()).color).toBe(
        'rgb(210, 220, 230)'
      )
      expect(
        getComputedStyle(screen.getByRole('checkbox', { name: 'Inline' }).element()).width
      ).toBe('40px')
      for (const state of ['unchecked', 'checked', 'mixed', 'disabled', 'invalid']) {
        const box = screen.getByRole('checkbox', { name: `CSS ${state}` })
        const style = getComputedStyle(box.element())
        expect(style.width).toBe('32px')
        expect(style.height).toBe('28px')
        expect(style.borderRadius).toBe('2px')
        expect(style.backgroundColor).toBe('rgb(12, 34, 56)')
        expect(style.borderTopColor).toBe('rgb(40, 50, 60)')
        expect(style.opacity).toBe('0.8')
        expect(style.boxShadow).toBe('none')
        if (state !== 'unchecked') {
          expect(getComputedStyle(box.element().firstElementChild!).color).toBe('rgb(80, 90, 100)')
          expect(getComputedStyle(screen.getByLabelText(`${state} icon`).element()).width).toBe(
            '14px'
          )
        }
      }
      const css = screen.getByRole('checkbox', { name: 'CSS unchecked' })
      css.element().focus()
      await css.click()
      await expect.element(css).toBeChecked()
      expect(getComputedStyle(css.element()).backgroundColor).toBe('rgb(12, 34, 56)')
      expect(getComputedStyle(css.element()).boxShadow).toBe('none')
    } finally {
      document.documentElement.classList.remove('dark')
    }
  }
)

it('lets callers synchronize controlled form reset and subsequent submitted values', async () => {
  const form = createRef<HTMLFormElement>()
  function Example() {
    const [checked, setChecked] = useState(true)
    return (
      <form ref={form} onReset={() => setChecked(true)}>
        <Checkbox.Root
          aria-label="Reset preference"
          name="preference"
          value="yes"
          uncheckedValue="no"
          checked={checked}
          onCheckedChange={setChecked}
        />
        <button type="reset">Reset preferences</button>
      </form>
    )
  }
  const screen = await render(<Example />)
  const checkbox = screen.getByRole('checkbox')
  await checkbox.click()
  expect(new FormData(form.current!).get('preference')).toBe('no')
  await screen.getByRole('button').click()
  await expect.element(checkbox).toBeChecked()
  expect(new FormData(form.current!).get('preference')).toBe('yes')
  await checkbox.click()
  await expect.element(checkbox).not.toBeChecked()
  expect(new FormData(form.current!).get('preference')).toBe('no')
})

it('retains the installed uncontrolled reset observation rather than silently adding synchronization', async () => {
  const input = createRef<HTMLInputElement>()
  const screen = await render(
    <form>
      <Checkbox.Root aria-label="Native reset" inputRef={input} defaultChecked />
      <button type="reset">Native reset</button>
    </form>
  )
  await screen.getByRole('checkbox').click()
  await screen.getByRole('button').click()
  await expect.element(screen.getByRole('checkbox')).not.toBeChecked()
  expect(input.current?.checked).toBe(true)
})
