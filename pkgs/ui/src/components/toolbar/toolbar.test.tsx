import '../../../fixtures/consumer/src/toolbar-consumer.css'
import { createRef, useState } from 'react'
import * as Public from '@cullenlabs/ui/toolbar'
import { Toolbar } from '@cullenlabs/ui/toolbar'
import { DirectionProvider, useDirection } from '@cullenlabs/ui/direction-provider'
import { Menu } from '@cullenlabs/ui/menu'
import '@cullenlabs/ui/styles.css'
import { render } from 'vitest-browser-react'
import { userEvent } from 'vitest/browser'

// Public parts are the consumer boundary; real SDK behavior and browser geometry are the oracle.
it('gives toolbar actions the canonical 36px target without injected parts', async () => {
  expect(Object.keys(Public)).toEqual(['Toolbar'])
  expect(Object.keys(Toolbar).sort()).toEqual([
    'Button',
    'Group',
    'Input',
    'Link',
    'Root',
    'Separator'
  ])
  const screen = await render(
    <Toolbar.Root aria-label="Editing">
      <Toolbar.Button>Save</Toolbar.Button>
    </Toolbar.Root>
  )
  const button = screen.getByRole('button', { name: 'Save' }).element()
  expect(button.getBoundingClientRect().height).toBe(36)
  expect(button.children).toHaveLength(0)
  for (const name of ['data-slot', 'variant', 'id']) expect(button.hasAttribute(name)).toBe(false)
  expect(screen.getByRole('toolbar').element().children).toHaveLength(1)
})

it.each(['horizontal', 'vertical'] as const)(
  'offers one Tab entry, %s arrows, wrapping and native Home/End nonnavigation',
  async (orientation) => {
    const screen = await render(
      <>
        <button>Before</button>
        <Toolbar.Root aria-label="Actions" orientation={orientation}>
          <Toolbar.Button>First</Toolbar.Button>
          <Toolbar.Button>Second</Toolbar.Button>
          <Toolbar.Button>Third</Toolbar.Button>
        </Toolbar.Root>
        <button>After</button>
      </>
    )
    const first = screen.getByRole('button', { name: 'First' }),
      second = screen.getByRole('button', { name: 'Second' }),
      third = screen.getByRole('button', { name: 'Third' })
    await screen.getByRole('button', { name: 'Before' }).click()
    await userEvent.tab()
    await expect.element(first).toHaveFocus()
    const next = orientation === 'horizontal' ? '{ArrowRight}' : '{ArrowDown}',
      previous = orientation === 'horizontal' ? '{ArrowLeft}' : '{ArrowUp}'
    await userEvent.keyboard(next)
    await expect.element(second).toHaveFocus()
    for (const key of ['{Home}', '{End}']) {
      await userEvent.keyboard(key)
      await expect.element(second).toHaveFocus()
    }
    await userEvent.keyboard(next)
    await expect.element(third).toHaveFocus()
    await userEvent.keyboard(next)
    await expect.element(first).toHaveFocus()
    await userEvent.keyboard(previous)
    await expect.element(third).toHaveFocus()
    await userEvent.tab()
    await expect.element(screen.getByRole('button', { name: 'After' })).toHaveFocus()
    await userEvent.tab({ shift: true })
    await expect.element(third).toHaveFocus()
  }
)

function DirectionReadout() {
  return <output>{useDirection()}</output>
}
it('uses explicit SDK direction independently of DOM direction and nested context', async () => {
  const screen = await render(
    <>
      <DirectionReadout />
      <DirectionProvider direction="rtl">
        <div dir="rtl">
          <DirectionReadout />
          <Toolbar.Root aria-label="RTL">
            <Toolbar.Button>First</Toolbar.Button>
            <Toolbar.Button>Second</Toolbar.Button>
            <Toolbar.Button>Third</Toolbar.Button>
          </Toolbar.Root>
          <DirectionProvider direction="ltr">
            <DirectionReadout />
          </DirectionProvider>
        </div>
      </DirectionProvider>
    </>
  )
  expect(
    screen
      .getByRole('status')
      .all()
      .map((item) => item.element().textContent)
  ).toEqual(['ltr', 'rtl', 'ltr'])
  await screen.getByRole('button', { name: 'Second' }).click()
  await userEvent.keyboard('{ArrowLeft}')
  await expect.element(screen.getByRole('button', { name: 'Third' })).toHaveFocus()
  await userEvent.keyboard('{ArrowRight}')
  await expect.element(screen.getByRole('button', { name: 'Second' })).toHaveFocus()
  await userEvent.keyboard('{ArrowRight}')
  await expect.element(screen.getByRole('button', { name: 'First' })).toHaveFocus()
})

it('stops at each endpoint when loopFocus is false', async () => {
  const screen = await render(
    <Toolbar.Root loopFocus={false}>
      <Toolbar.Button>First</Toolbar.Button>
      <Toolbar.Button>Middle</Toolbar.Button>
      <Toolbar.Button>Last</Toolbar.Button>
    </Toolbar.Root>
  )
  await screen.getByRole('button', { name: 'First' }).click()
  await userEvent.keyboard('{ArrowLeft}')
  await expect.element(screen.getByRole('button', { name: 'First' })).toHaveFocus()
  await userEvent.keyboard('{ArrowRight}{ArrowRight}{ArrowRight}')
  await expect.element(screen.getByRole('button', { name: 'Last' })).toHaveFocus()
})

function ActionToolbar() {
  const [saved, setSaved] = useState(0)
  return (
    <>
      <Toolbar.Root>
        <Toolbar.Button onClick={() => setSaved((value) => value + 1)}>Save</Toolbar.Button>
      </Toolbar.Root>
      <output>Saved {saved}</output>
    </>
  )
}
it('performs real caller actions through pointer, Space and Enter', async () => {
  const screen = await render(<ActionToolbar />)
  await screen.getByRole('button', { name: 'Save' }).click()
  await expect.element(screen.getByRole('status')).toHaveTextContent('Saved 1')
  await userEvent.keyboard(' ')
  await expect.element(screen.getByRole('status')).toHaveTextContent('Saved 2')
  await userEvent.keyboard('{Enter}')
  await expect.element(screen.getByRole('status')).toHaveTextContent('Saved 3')
})

it('honors a native toolbar keyboard-handler veto with an independent permitted control', async () => {
  const screen = await render(
    <>
      <Toolbar.Root aria-label="Veto" onKeyDown={(event) => event.preventBaseUIHandler()}>
        <Toolbar.Button>Veto first</Toolbar.Button>
        <Toolbar.Button>Veto second</Toolbar.Button>
      </Toolbar.Root>
      <Toolbar.Root aria-label="Permit">
        <Toolbar.Button>Permit first</Toolbar.Button>
        <Toolbar.Button>Permit second</Toolbar.Button>
      </Toolbar.Root>
    </>
  )
  await screen.getByRole('button', { name: 'Veto first' }).click()
  await userEvent.keyboard('{ArrowRight}')
  await expect.element(screen.getByRole('button', { name: 'Veto first' })).toHaveFocus()
  await screen.getByRole('button', { name: 'Permit first' }).click()
  await userEvent.keyboard('{ArrowRight}')
  await expect.element(screen.getByRole('button', { name: 'Permit second' })).toHaveFocus()
})

it.each(['root', 'group', 'item'] as const)(
  'keeps %s-disabled items reachable but inactive, skips explicitly nonfocusable items and permits enabled actions',
  async (scope) => {
    const actions: string[] = []
    const screen = await render(
      <>
        <button>Before</button>
        <Toolbar.Root disabled={scope === 'root'} aria-label="Disabled actions">
          <Toolbar.Group disabled={scope === 'group'}>
            <Toolbar.Button disabled={scope === 'item'} onClick={() => actions.push('disabled')}>
              Unavailable
            </Toolbar.Button>
            <Toolbar.Button
              disabled
              focusableWhenDisabled={false}
              onClick={() => actions.push('skipped')}
            >
              Skipped
            </Toolbar.Button>
          </Toolbar.Group>
          <Toolbar.Link href="#toolbar-help">Help remains a link</Toolbar.Link>
        </Toolbar.Root>
        <Toolbar.Root>
          <Toolbar.Button onClick={() => actions.push('enabled')}>Enabled</Toolbar.Button>
        </Toolbar.Root>
        <h2 id="toolbar-help">Toolbar help</h2>
      </>
    )
    await screen.getByRole('button', { name: 'Before' }).click()
    await userEvent.tab()
    const disabled = screen.getByRole('button', { name: 'Unavailable' })
    await expect.element(disabled).toHaveFocus()
    await expect.element(disabled).toHaveAttribute('aria-disabled', 'true')
    await userEvent.keyboard(' {Enter}')
    expect(actions).toEqual([])
    await userEvent.keyboard('{ArrowRight}')
    await expect.element(screen.getByRole('link')).toHaveFocus()
    expect(screen.getByRole('link').element().hasAttribute('aria-disabled')).toBe(false)
    await userEvent.tab()
    await userEvent.keyboard(' ')
    expect(actions).toEqual(['enabled'])
  }
)

it('preserves native text editing, caret movement, form submission and boundary arrow hand-off', async () => {
  const submitted: FormDataEntryValue[] = [],
    changed: string[] = []
  const screen = await render(
    <form
      onSubmit={(event) => {
        event.preventDefault()
        submitted.push(new FormData(event.currentTarget).get('query')!)
      }}
    >
      <Toolbar.Root aria-label="Search" loopFocus={false}>
        <Toolbar.Button>Previous</Toolbar.Button>
        <Toolbar.Input
          aria-label="Query"
          name="query"
          size={12}
          defaultValue="Draft"
          onChange={(event) => changed.push(event.currentTarget.value)}
        />
      </Toolbar.Root>
      <button type="submit">Submit</button>
    </form>
  )
  await screen.getByRole('button', { name: 'Previous' }).click()
  await userEvent.keyboard('{ArrowRight}')
  const input = screen.getByRole('textbox', { name: 'Query' })
  await expect.element(input).toHaveFocus()
  await userEvent.keyboard('Report')
  await expect.element(input).toHaveValue('Report')
  await userEvent.keyboard('{ArrowLeft}')
  expect((input.element() as HTMLInputElement).selectionStart).toBe(5)
  await expect.element(input).toHaveFocus()
  await userEvent.keyboard('{Home}')
  expect((input.element() as HTMLInputElement).selectionStart).toBe(0)
  await userEvent.keyboard('{End}')
  expect((input.element() as HTMLInputElement).selectionStart).toBe(6)
  await userEvent.keyboard('{Home}{ArrowLeft}')
  await expect.element(screen.getByRole('button', { name: 'Previous' })).toHaveFocus()
  await screen.getByRole('button', { name: 'Submit' }).click()
  expect(submitted).toEqual(['Report'])
  expect(changed.at(-1)).toBe('Report')
})

it.each([true, false])(
  'preserves disabled native input keyboard policy with focusableWhenDisabled=%s',
  async (focusableWhenDisabled) => {
    const screen = await render(
      <Toolbar.Root>
        <Toolbar.Button>First</Toolbar.Button>
        <Toolbar.Input
          disabled
          focusableWhenDisabled={focusableWhenDisabled}
          aria-label="Unavailable input"
          defaultValue="Fixed"
        />
        <Toolbar.Button>Last</Toolbar.Button>
      </Toolbar.Root>
    )
    await screen.getByRole('button', { name: 'First' }).click()
    await userEvent.keyboard('{ArrowRight}')
    if (focusableWhenDisabled) {
      await expect.element(screen.getByRole('textbox')).toHaveFocus()
      await userEvent.keyboard('Changed')
      await expect.element(screen.getByRole('textbox')).toHaveValue('Fixed')
      await userEvent.keyboard('{ArrowRight}')
    }
    await expect.element(screen.getByRole('button', { name: 'Last' })).toHaveFocus()
  }
)

it.each(['element', 'callback'] as const)(
  'retains %s rendering, refs, events, children and native class states on all six parts',
  async (mode) => {
    const root = createRef<HTMLDivElement>(),
      group = createRef<HTMLDivElement>(),
      button = createRef<HTMLButtonElement>(),
      link = createRef<HTMLAnchorElement>(),
      input = createRef<HTMLInputElement>(),
      separator = createRef<HTMLDivElement>()
    const states = new Map<string, unknown>(),
      events: string[] = []
    const className = (name: string) => (state: unknown) => {
      states.set(name, state)
      return `caller-${name}`
    }
    const screen = await render(
      <Toolbar.Root
        ref={root}
        aria-label="Custom"
        className={className('root')}
        style={{ padding: 11 }}
        render={
          mode === 'element' ? (
            <div data-render="element" />
          ) : (
            (props) => <div {...props} data-render="callback" />
          )
        }
        onClick={() => events.push('root')}
      >
        <Toolbar.Group
          ref={group}
          className={className('group')}
          style={(state) => ({ gap: state.disabled ? 1 : 9 })}
          render={mode === 'element' ? <div /> : (props) => <div {...props} />}
          onClick={() => events.push('group')}
        >
          <Toolbar.Button
            ref={button}
            className={className('button')}
            style={{ borderRadius: 4 }}
            render={mode === 'element' ? <button /> : (props) => <button {...props} />}
            onClick={() => events.push('button')}
          >
            <span>Custom action</span>
          </Toolbar.Button>
          <Toolbar.Link
            ref={link}
            href="#custom-destination"
            className={className('link')}
            style={{ padding: 7 }}
            render={mode === 'element' ? <a /> : (props) => <a {...props} />}
            onClick={() => events.push('link')}
          >
            Custom link
          </Toolbar.Link>
        </Toolbar.Group>
        <Toolbar.Separator
          ref={separator}
          className={className('separator')}
          style={(state) => ({ opacity: state.orientation === 'vertical' ? 0.7 : 1 })}
          render={mode === 'element' ? <div /> : (props) => <div {...props} />}
          onClick={() => events.push('separator')}
        />
        <Toolbar.Input
          ref={input}
          aria-label="Custom input"
          className={className('input')}
          style={{ width: 100 }}
          render={mode === 'element' ? <input /> : (props) => <input {...props} />}
          onChange={() => events.push('input')}
        />
      </Toolbar.Root>
    )
    for (const [name, ref, tag] of [
      ['root', root, 'DIV'],
      ['group', group, 'DIV'],
      ['button', button, 'BUTTON'],
      ['link', link, 'A'],
      ['input', input, 'INPUT'],
      ['separator', separator, 'DIV']
    ] as const) {
      expect(ref.current?.tagName).toBe(tag)
      expect(ref.current?.classList.contains(`caller-${name}`)).toBe(true)
      expect(states.get(name)).toEqual(
        name === 'separator'
          ? { orientation: 'vertical' }
          : name === 'link'
            ? { orientation: 'horizontal' }
            : name === 'button' || name === 'input'
              ? { orientation: 'horizontal', disabled: false, focusable: true }
              : { orientation: 'horizontal', disabled: false }
      )
    }
    expect(root.current?.dataset.render).toBe(mode)
    expect(getComputedStyle(group.current!).gap).toBe('9px')
    expect(getComputedStyle(button.current!).borderRadius).toBe('4px')
    expect(button.current?.children).toHaveLength(1)
    await screen.getByRole('button').click()
    expect(events).toEqual(['button', 'group', 'root'])
    await screen.getByRole('textbox').fill('Editable')
    expect(events).toContain('input')
    await screen.getByRole('link').click()
    expect(events).toContain('link')
    await screen.getByRole('separator').click()
    expect(events).toContain('separator')
  }
)

it('composes an explicit public Menu trigger without injecting a menu', async () => {
  const actions: string[] = []
  const screen = await render(
    <Toolbar.Root>
      <Menu.Root>
        <Toolbar.Button render={<Menu.Trigger />}>More</Toolbar.Button>
        <Menu.Portal>
          <Menu.Positioner>
            <Menu.Popup>
              <Menu.Item onClick={() => actions.push('exported')}>Export</Menu.Item>
            </Menu.Popup>
          </Menu.Positioner>
        </Menu.Portal>
      </Menu.Root>
    </Toolbar.Root>
  )
  await screen.getByRole('button', { name: 'More' }).click()
  await screen.getByRole('menuitem', { name: 'Export' }).click()
  expect(actions).toEqual(['exported'])
  await expect.element(screen.getByRole('menu')).not.toBeInTheDocument()
})

it.each(['light', 'dark'])(
  'keeps default axis geometry and earlier CSS, inline and scoped token overrides in %s',
  async (theme) => {
    document.documentElement.classList.toggle('dark', theme === 'dark')
    const screen = await render(
      <div className="consumer-toolbar-scope">
        <Toolbar.Root aria-label="Horizontal">
          <Toolbar.Group>
            <Toolbar.Button>Default</Toolbar.Button>
            <Toolbar.Link href="#help">Help</Toolbar.Link>
          </Toolbar.Group>
          <Toolbar.Separator data-testid="vertical-line" />
          <Toolbar.Input aria-label="Entry" style={{ width: 100 }} />
        </Toolbar.Root>
        <Toolbar.Root aria-label="Vertical" orientation="vertical">
          <Toolbar.Button>Top</Toolbar.Button>
          <Toolbar.Separator data-testid="horizontal-line" />
          <Toolbar.Button>Bottom</Toolbar.Button>
          <Toolbar.Separator
            orientation="vertical"
            data-testid="explicit-line"
            style={{ height: 24 }}
          />
        </Toolbar.Root>
        <Toolbar.Root className="consumer-toolbar" aria-label="Overrides">
          <Toolbar.Button className="consumer-toolbar-action">Earlier</Toolbar.Button>
          <Toolbar.Button style={{ height: 52, borderRadius: 3 }}>Inline</Toolbar.Button>
          <Toolbar.Input aria-label="Earlier input" className="consumer-toolbar-input" />
          <Toolbar.Separator className="consumer-toolbar-separator" />
        </Toolbar.Root>
        <Toolbar.Root hidden data-testid="hidden-root">
          <Toolbar.Button>Hidden root child</Toolbar.Button>
        </Toolbar.Root>
        <Toolbar.Root>
          <Toolbar.Group hidden data-testid="hidden-group" />
          <Toolbar.Button hidden data-testid="hidden-button" />
          <Toolbar.Link hidden data-testid="hidden-link" />
          <Toolbar.Input hidden data-testid="hidden-input" />
          <Toolbar.Separator hidden data-testid="hidden-separator" />
        </Toolbar.Root>
      </div>
    )
    const vertical = screen.getByTestId('vertical-line'),
      horizontal = screen.getByTestId('horizontal-line'),
      explicit = screen.getByTestId('explicit-line')
    for (const line of [vertical, explicit]) {
      await expect.element(line).toHaveAttribute('aria-orientation', 'vertical')
      expect(line.element().getBoundingClientRect().width).toBe(1)
      expect(line.element().getBoundingClientRect().height).toBeGreaterThanOrEqual(24)
    }
    await expect.element(horizontal).toHaveAttribute('aria-orientation', 'horizontal')
    expect(horizontal.element().getBoundingClientRect().height).toBe(1)
    expect(horizontal.element().getBoundingClientRect().width).toBeGreaterThan(20)
    const action = screen.getByRole('button', { name: 'Default', exact: true })
    expect(getComputedStyle(action.element()).fontFamily).toBe('monospace')
    expect(getComputedStyle(action.element()).borderColor).toBe('rgb(70, 80, 90)')
    await action.click()
    await userEvent.keyboard(' ')
    expect(getComputedStyle(action.element()).boxShadow).not.toBe('none')
    const earlier = screen.getByRole('button', { name: 'Earlier', exact: true }).element()
    expect(getComputedStyle(earlier).height).toBe('48px')
    expect(getComputedStyle(earlier).borderRadius).toBe('5px')
    expect(getComputedStyle(screen.getByRole('toolbar', { name: 'Overrides' }).element()).gap).toBe(
      '12px'
    )
    expect(
      getComputedStyle(screen.getByRole('textbox', { name: 'Earlier input' }).element()).width
    ).toBe('90px')
    expect(getComputedStyle(screen.getByRole('button', { name: 'Inline' }).element()).height).toBe(
      '52px'
    )
    for (const part of ['root', 'group', 'button', 'link', 'input', 'separator'])
      await expect.element(screen.getByTestId(`hidden-${part}`)).not.toBeVisible()
  }
)
