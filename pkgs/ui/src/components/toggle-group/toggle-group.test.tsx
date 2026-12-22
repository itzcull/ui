import '../../../fixtures/consumer/src/toggle-group-consumer.css'
import { createRef, useState } from 'react'
import * as Public from '@cullenlabs/ui/toggle-group'
import { DirectionProvider, useDirection } from '@cullenlabs/ui/direction-provider'
import { Toolbar } from '@base-ui/react/toolbar'
import { ToggleGroup } from '@cullenlabs/ui/toggle-group'
import { Toggle } from '@cullenlabs/ui/toggle'
import '@cullenlabs/ui/styles.css'
import { render } from 'vitest-browser-react'
import { userEvent } from 'vitest/browser'

// The public boundary proves actual layout/interaction with the installed SDK, not private wiring.
it('exports only the callable and adds no children or metadata', async () => {
  expect(Object.keys(Public)).toEqual(['ToggleGroup'])
  const screen = await render(<ToggleGroup aria-label="Bare" />)
  const group = screen.getByRole('group').element()
  expect(group.children).toHaveLength(0)
  for (const attribute of ['data-slot', 'data-size', 'data-spacing', 'id'])
    expect(group.hasAttribute(attribute)).toBe(false)
})

function ControlledGroup({
  cancel = false,
  multiple = false
}: {
  cancel?: boolean
  multiple?: boolean
}) {
  const [value, setValue] = useState<string[]>(['one'])
  return (
    <>
      <ToggleGroup
        aria-label="Controlled"
        multiple={multiple}
        value={value}
        onValueChange={(next, details) => {
          if (cancel) details.cancel()
          if (!details.isCanceled) setValue(next)
        }}
      >
        <Toggle value="one">Controlled one</Toggle>
        <Toggle value="two">Controlled two</Toggle>
      </ToggleGroup>
      <output>{value.join(',') || 'empty'}</output>
    </>
  )
}

it.each([false, true])(
  'updates single/multiple selection with real controlled callers (multiple=%s)',
  async (multiple) => {
    const screen = await render(<ControlledGroup multiple={multiple} />)
    const one = screen.getByRole('button', { name: 'Controlled one' })
    const two = screen.getByRole('button', { name: 'Controlled two' })
    await two.click()
    await expect.element(two).toHaveAttribute('aria-pressed', 'true')
    await expect.element(one).toHaveAttribute('aria-pressed', String(multiple))
    await expect.element(screen.getByRole('status')).toHaveTextContent(multiple ? 'one,two' : 'two')
    await userEvent.keyboard(' ')
    await expect.element(two).toHaveAttribute('aria-pressed', 'false')
    await expect.element(screen.getByRole('status')).toHaveTextContent(multiple ? 'one' : 'empty')
    await userEvent.keyboard('{Enter}')
    await expect.element(two).toHaveAttribute('aria-pressed', 'true')
  }
)

it.each([false, true])(
  'updates uncontrolled selection and deselection (multiple=%s)',
  async (multiple) => {
    const changes: string[][] = []
    const screen = await render(
      <ToggleGroup
        defaultValue={['one']}
        multiple={multiple}
        onValueChange={(next, details) => {
          expect(details.reason).toBe('none')
          expect(details.event).toBeInstanceOf(MouseEvent)
          changes.push(next)
        }}
      >
        <Toggle value="one">One</Toggle>
        <Toggle value="two">Two</Toggle>
      </ToggleGroup>
    )
    const two = screen.getByRole('button', { name: 'Two' })
    await two.click()
    await expect.element(two).toHaveAttribute('aria-pressed', 'true')
    await expect
      .element(screen.getByRole('button', { name: 'One' }))
      .toHaveAttribute('aria-pressed', String(multiple))
    await two.click()
    await expect.element(two).toHaveAttribute('aria-pressed', 'false')
    expect(changes).toEqual(multiple ? [['one', 'two'], ['one']] : [['two'], []])
  }
)

it('honors uncontrolled group cancellation with a successful control', async () => {
  const attempts: string[][] = []
  const screen = await render(
    <>
      <ToggleGroup
        defaultValue={['one']}
        onValueChange={(next, details) => {
          attempts.push(next)
          details.cancel()
        }}
      >
        <Toggle value="one">Canceled one</Toggle>
        <Toggle value="two">Canceled two</Toggle>
      </ToggleGroup>
      <ToggleGroup>
        <Toggle value="allowed">Allowed</Toggle>
      </ToggleGroup>
    </>
  )
  await screen.getByRole('button', { name: 'Canceled two' }).click()
  expect(attempts).toEqual([['two']])
  await expect
    .element(screen.getByRole('button', { name: 'Canceled two' }))
    .toHaveAttribute('aria-pressed', 'false')
  await expect
    .element(screen.getByRole('button', { name: 'Canceled one' }))
    .toHaveAttribute('aria-pressed', 'true')
  await screen.getByRole('button', { name: 'Allowed' }).click()
  await expect
    .element(screen.getByRole('button', { name: 'Allowed' }))
    .toHaveAttribute('aria-pressed', 'true')
})

it('honors controlled group cancellation with a successful updating caller', async () => {
  const screen = await render(
    <>
      <ControlledGroup cancel />
      <ToggleGroup>
        <Toggle value="allowed">Allowed</Toggle>
      </ToggleGroup>
    </>
  )
  await screen.getByRole('button', { name: 'Allowed' }).click()
  await expect
    .element(screen.getByRole('button', { name: 'Allowed' }))
    .toHaveAttribute('aria-pressed', 'true')
  await screen.getByRole('button', { name: 'Controlled two' }).click()
  await expect
    .element(screen.getByRole('button', { name: 'Controlled two' }))
    .toHaveAttribute('aria-pressed', 'false')
  await expect.element(screen.getByRole('status')).toHaveTextContent('one')
})

it('lets a group keyboard handler veto native focus movement independently of selection', async () => {
  const screen = await render(
    <ToggleGroup
      onKeyDown={(event) => {
        if (event.key === 'ArrowRight') event.preventBaseUIHandler()
      }}
    >
      <Toggle value="one">One</Toggle>
      <Toggle value="two">Two</Toggle>
      <Toggle value="three">Three</Toggle>
    </ToggleGroup>
  )
  const one = screen.getByRole('button', { name: 'One' })
  await one.click()
  await userEvent.keyboard('{ArrowLeft}')
  await expect.element(screen.getByRole('button', { name: 'Three' })).toHaveFocus()
  await userEvent.keyboard(' ')
  await expect
    .element(screen.getByRole('button', { name: 'Three' }))
    .toHaveAttribute('aria-pressed', 'true')
  await one.click()
  await userEvent.keyboard('{ArrowRight}')
  await expect.element(one).toHaveFocus()
})

it.each([false, true])(
  'supports Home/End, disabled skipping and loopFocus=%s',
  async (loopFocus) => {
    const screen = await render(
      <ToggleGroup loopFocus={loopFocus}>
        <Toggle value="one">One</Toggle>
        <Toggle value="skip" disabled>
          Skip
        </Toggle>
        <Toggle value="three">Three</Toggle>
      </ToggleGroup>
    )
    const one = screen.getByRole('button', { name: 'One' }),
      three = screen.getByRole('button', { name: 'Three' })
    await one.click()
    await userEvent.keyboard('{ArrowRight}')
    await expect.element(three).toHaveFocus()
    await userEvent.keyboard('{ArrowRight}')
    await expect.element(loopFocus ? one : three).toHaveFocus()
    await userEvent.keyboard('{Home}')
    await expect.element(one).toHaveFocus()
    await userEvent.keyboard('{End}')
    await expect.element(three).toHaveFocus()
    await userEvent.keyboard('{ArrowLeft}')
    await expect.element(one).toHaveFocus()
    await expect.element(screen.getByRole('button', { name: 'Skip' })).toBeDisabled()
  }
)

function DirectionReadout() {
  return <output>{useDirection()}</output>
}
it('uses caller DirectionProvider for three-item RTL keyboard direction', async () => {
  const screen = await render(
    <DirectionProvider direction="rtl">
      <div dir="rtl">
        <DirectionReadout />
        <ToggleGroup>
          <Toggle value="one">One</Toggle>
          <Toggle value="two">Two</Toggle>
          <Toggle value="three">Three</Toggle>
        </ToggleGroup>
      </div>
    </DirectionProvider>
  )
  await expect.element(screen.getByRole('status')).toHaveTextContent('rtl')
  await screen.getByRole('button', { name: 'One' }).click()
  await userEvent.keyboard('{ArrowLeft}')
  await expect.element(screen.getByRole('button', { name: 'Two' })).toHaveFocus()
  await userEvent.keyboard('{ArrowRight}')
  await expect.element(screen.getByRole('button', { name: 'One' })).toHaveFocus()
})

it.each([false, true])(
  'inherits disability from group or native Toolbar (toolbar=%s)',
  async (toolbar) => {
    const children = (
      <ToggleGroup
        disabled={!toolbar}
        className={(state) => (state.disabled ? 'disabled-group' : undefined)}
      >
        <Toggle value="one">Unavailable</Toggle>
      </ToggleGroup>
    )
    const screen = await render(
      <>
        <button>Before</button>
        {toolbar ? <Toolbar.Root disabled>{children}</Toolbar.Root> : children}
        <ToggleGroup>
          <Toggle value="enabled">Enabled</Toggle>
        </ToggleGroup>
      </>
    )
    await expect.element(screen.getByRole('group').first()).toHaveClass('disabled-group')
    await expect.element(screen.getByRole('button', { name: 'Unavailable' })).toBeDisabled()
    await screen.getByRole('button', { name: 'Before' }).click()
    await userEvent.tab()
    await expect.element(screen.getByRole('button', { name: 'Enabled' })).toHaveFocus()
    await userEvent.keyboard(' ')
    await expect
      .element(screen.getByRole('button', { name: 'Enabled' }))
      .toHaveAttribute('aria-pressed', 'true')
  }
)

it.each(['element', 'callback'] as const)(
  'preserves %s render, refs, children, native events and class state',
  async (mode) => {
    const ref = createRef<HTMLDivElement>(),
      renderRef = createRef<HTMLDivElement>()
    const events: Event[] = []
    const screen = await render(
      <ToggleGroup
        ref={ref}
        title="Caller"
        multiple
        orientation="vertical"
        render={
          mode === 'element' ? (
            <div ref={renderRef} data-render="element" />
          ) : (
            (props, state) => <div {...props} data-render={state.orientation} />
          )
        }
        className={(state) =>
          state.multiple && state.orientation === 'vertical' ? 'consumer-toggle-group' : undefined
        }
        style={{ padding: 9 }}
        onClick={(event) => events.push(event.nativeEvent)}
      >
        <Toggle value="one">
          <span>Caller child</span>
        </Toggle>
      </ToggleGroup>
    )
    const group = screen.getByRole('group').element()
    expect(ref.current).toBe(group)
    if (mode === 'element') expect(renderRef.current).toBe(group)
    expect(group.children).toHaveLength(1)
    expect(group.getAttribute('data-render')).toBe(mode === 'element' ? mode : 'vertical')
    expect(getComputedStyle(group).padding).toBe('9px')
    expect(getComputedStyle(group).gap).toBe('12px')
    await screen.getByRole('button', { name: 'Caller child' }).click()
    expect(events).toHaveLength(1)
    await expect.element(screen.getByRole('button')).toHaveAttribute('aria-pressed', 'true')
  }
)

it('does not serialize group selection as form values', async () => {
  const ref = createRef<HTMLFormElement>()
  const screen = await render(
    <form ref={ref}>
      <input name="draft" defaultValue="text" />
      <ToggleGroup multiple defaultValue={['one']}>
        <Toggle value="one" name="format">
          One
        </Toggle>
        <Toggle value="two" name="format">
          Two
        </Toggle>
      </ToggleGroup>
    </form>
  )
  await screen.getByRole('button', { name: 'Two' }).click()
  expect([...new FormData(ref.current!).entries()]).toEqual([['draft', 'text']])
})

it.each(['light', 'dark'])(
  'allows earlier CSS, inline gap, scoped tokens and caller joined geometry in %s',
  async (theme) => {
    document.documentElement.classList.toggle('dark', theme === 'dark')
    const screen = await render(
      <div className="consumer-toggle-group-scope">
        <ToggleGroup aria-label="Earlier" className="consumer-toggle-group">
          <Toggle value="one">Earlier one</Toggle>
          <Toggle value="two">Earlier two</Toggle>
        </ToggleGroup>
        <ToggleGroup aria-label="Inline" style={{ gap: 20, padding: 7 }}>
          <Toggle value="one">Inline one</Toggle>
          <Toggle value="two">Inline two</Toggle>
        </ToggleGroup>
        {(['horizontal', 'vertical'] as const).map((orientation) => (
          <ToggleGroup
            key={orientation}
            aria-label={orientation}
            orientation={orientation}
            className="consumer-toggle-group-joined"
          >
            <Toggle variant="outline" size="sm" value="one">
              {orientation} one
            </Toggle>
            <Toggle variant="outline" size="sm" value="two">
              {orientation} two
            </Toggle>
            <Toggle variant="outline" size="sm" value="three">
              {orientation} three
            </Toggle>
          </ToggleGroup>
        ))}
        <ToggleGroup hidden data-testid="hidden">
          <Toggle value="hidden">Hidden</Toggle>
        </ToggleGroup>
      </div>
    )
    expect(getComputedStyle(screen.getByRole('group', { name: 'Earlier' }).element()).gap).toBe(
      '12px'
    )
    expect(getComputedStyle(screen.getByRole('group', { name: 'Inline' }).element()).gap).toBe(
      '20px'
    )
    for (const orientation of ['horizontal', 'vertical']) {
      const one = screen.getByRole('button', { name: `${orientation} one` }),
        two = screen.getByRole('button', { name: `${orientation} two` })
      const a = one.element().getBoundingClientRect(),
        b = two.element().getBoundingClientRect()
      expect(orientation === 'horizontal' ? a.right : a.bottom).toBe(
        orientation === 'horizontal' ? b.left : b.top
      )
      expect(getComputedStyle(one.element()).height).toBe('32px')
      expect(getComputedStyle(one.element()).fontFamily).toBe('monospace')
      expect(getComputedStyle(two.element()).borderRadius).toBe('0px')
      expect(
        orientation === 'horizontal'
          ? getComputedStyle(two.element()).borderInlineStartWidth
          : getComputedStyle(two.element()).borderTopWidth
      ).toBe('0px')
      await one.click()
      await userEvent.keyboard(orientation === 'horizontal' ? '{ArrowRight}' : '{ArrowDown}')
      await expect.element(two).toHaveFocus()
      expect(getComputedStyle(two.element()).boxShadow).not.toBe('none')
      await userEvent.keyboard(' ')
      await expect
        .poll(() => getComputedStyle(two.element()).backgroundColor)
        .toBe('rgb(210, 225, 240)')
    }
    await expect.element(screen.getByTestId('hidden')).not.toBeVisible()
  }
)
it('lays out a vertical group as a fit-content column with zero default gap', async () => {
  const screen = await render(
    <ToggleGroup orientation="vertical" aria-label="Layout">
      <Toggle value="one">One</Toggle>
      <Toggle value="two">Two</Toggle>
    </ToggleGroup>
  )
  const css = getComputedStyle(screen.getByRole('group').element())
  expect(css.display).toBe('flex')
  expect(css.flexDirection).toBe('column')
  expect(css.gap).toBe('0px')
})
