import '../../../fixtures/consumer/src/menubar-consumer.css'
import { createRef, useState, type CSSProperties } from 'react'
import { DirectionProvider } from '@cullenlabs/ui/direction-provider'
import { page, userEvent } from 'vitest/browser'
import { render } from 'vitest-browser-react'
import * as Public from '@cullenlabs/ui/menubar'
import { Menubar } from '@cullenlabs/ui/menubar'
import { Menu } from '@cullenlabs/ui/menu'
import '@cullenlabs/ui/styles.css'

// The public composition is the contract: real menus, keyboard focus, state and consumer cascade.
function Actions({
  orientation = 'horizontal',
  loopFocus = true,
  disabled = false,
  ...props
}: Menubar.Props) {
  return (
    <Menubar
      {...props}
      aria-label="Editor"
      orientation={orientation}
      loopFocus={loopFocus}
      disabled={disabled}
    >
      {['File', 'Edit', 'Unavailable', 'View'].map((name) => (
        <Menu.Root key={name}>
          <Menu.Trigger disabled={name === 'Unavailable'}>{name}</Menu.Trigger>
          <Menu.Portal>
            <Menu.Positioner sideOffset={8} align="start">
              <Menu.Popup>
                <Menu.Item>{name} action</Menu.Item>
              </Menu.Popup>
            </Menu.Positioner>
          </Menu.Portal>
        </Menu.Root>
      ))}
    </Menubar>
  )
}

it('adds only base presentation to the explicit callable container', async () => {
  expect(Object.keys(Public)).toEqual(['Menubar'])
  expect('Root' in Menubar).toBe(false)
  const screen = await render(
    <Menubar aria-label="Empty bar">
      <span>Caller content</span>
    </Menubar>
  )
  const bar = screen.getByRole('menubar').element()
  expect(bar.tagName).toBe('DIV')
  expect(bar.children).toHaveLength(1)
  expect(bar.hasAttribute('data-slot')).toBe(false)
  expect(bar.querySelector('button, svg, [role="menu"]')).toBeNull()
  const css = getComputedStyle(bar)
  expect(css.display).toBe('flex')
  expect(css.height).toBe('36px')
  expect(css.padding).toBe('4px')
  expect(css.borderTopWidth).toBe('1px')
})

it.each(['horizontal', 'vertical'] as const)(
  'roves %s focus, skips disabled triggers and loops by default',
  async (orientation) => {
    const screen = await render(<Actions orientation={orientation} />)
    const file = screen.getByRole('menuitem', { name: 'File', exact: true })
    const edit = screen.getByRole('menuitem', { name: 'Edit', exact: true })
    const view = screen.getByRole('menuitem', { name: 'View', exact: true })
    await userEvent.tab()
    await expect.element(file).toHaveFocus()
    const next = orientation === 'horizontal' ? '{ArrowRight}' : '{ArrowDown}'
    const previous = orientation === 'horizontal' ? '{ArrowLeft}' : '{ArrowUp}'
    await userEvent.keyboard(next)
    await expect.element(edit).toHaveFocus()
    await expect.element(file).toHaveAttribute('tabindex', '-1')
    await userEvent.keyboard(next)
    await expect.element(view).toHaveFocus()
    await userEvent.keyboard(next)
    await expect.element(file).toHaveFocus()
    await userEvent.keyboard(previous)
    await expect.element(view).toHaveFocus()
    await expect.element(screen.getByRole('menu')).not.toBeInTheDocument()
    const bar = screen.getByRole('menubar').element().getBoundingClientRect()
    for (const trigger of [file, edit, view]) {
      const rect = trigger.element().getBoundingClientRect()
      expect(rect.top).toBeGreaterThanOrEqual(bar.top)
      expect(rect.bottom).toBeLessThanOrEqual(bar.bottom)
    }
  }
)

it('stops at the boundary when loopFocus is false and disables all triggers when requested', async () => {
  const screen = await render(<Actions loopFocus={false} />)
  await userEvent.tab()
  await userEvent.keyboard('{ArrowLeft}')
  await expect.element(screen.getByRole('menuitem', { name: 'File', exact: true })).toHaveFocus()
  await userEvent.keyboard('{ArrowRight}{ArrowRight}{ArrowRight}')
  await expect.element(screen.getByRole('menuitem', { name: 'View', exact: true })).toHaveFocus()
  await screen.rerender(<Actions disabled />)
  for (const name of ['File', 'Edit', 'Unavailable', 'View']) {
    await expect.element(screen.getByRole('menuitem', { name, exact: true })).toBeDisabled()
  }
})

it('opens by keyboard, switches menus with arrows and returns focus after Escape and selection', async () => {
  const screen = await render(<Actions />)
  await userEvent.tab()
  await userEvent.keyboard('{ArrowDown}')
  await expect.element(screen.getByRole('menuitem', { name: 'File action' })).toHaveFocus()
  await userEvent.keyboard('{ArrowRight}')
  await expect.element(screen.getByRole('menuitem', { name: 'Edit action' })).toBeVisible()
  await userEvent.keyboard('{Escape}')
  await expect.element(screen.getByRole('menuitem', { name: 'Edit', exact: true })).toHaveFocus()
  await userEvent.keyboard('{ArrowDown}{Enter}')
  await expect.element(screen.getByRole('menu')).not.toBeInTheDocument()
  await expect.element(screen.getByRole('menuitem', { name: 'Edit', exact: true })).toHaveFocus()
})

it('switches on pointer hover only after a menu has opened', async () => {
  const screen = await render(<Actions />)
  const file = screen.getByRole('menuitem', { name: 'File', exact: true })
  const edit = screen.getByRole('menuitem', { name: 'Edit', exact: true })
  await file.hover()
  await expect.element(file).toHaveAttribute('aria-expanded', 'false')
  await file.click()
  await expect.element(screen.getByRole('menuitem', { name: 'File action' })).toBeVisible()
  await edit.hover()
  await expect.element(screen.getByRole('menuitem', { name: 'Edit action' })).toBeVisible()
  await expect.element(file).toHaveAttribute('aria-expanded', 'false')
  await screen.getByRole('menuitem', { name: 'Edit action' }).click()
  await expect.element(edit).toHaveFocus()
})

it('preserves div refs, both render forms, native events and exact state callbacks through open and close', async () => {
  const ref = createRef<HTMLDivElement>()
  const states: Menubar.State[] = []
  const styleCallback = (state: Menubar.State) => ({ letterSpacing: state.hasSubmenuOpen ? 2 : 1 })
  let forwardedStyle: unknown
  let clicks = 0
  const screen = await render(
    <>
      <Menubar
        ref={ref}
        aria-label="Callbacks"
        modal={false}
        orientation="vertical"
        className={(state) => {
          states.push(state)
          return 'consumer-menubar'
        }}
        style={styleCallback}
        render={(props, state) => {
          forwardedStyle = props.style
          return <div {...props} data-caller-open={state.hasSubmenuOpen} />
        }}
        onClick={() => clicks++}
      >
        <Menu.Root>
          <Menu.Trigger>Callback file</Menu.Trigger>
          <Menu.Portal>
            <Menu.Positioner side="right" sideOffset={8}>
              <Menu.Popup>
                <Menu.Item>Callback action</Menu.Item>
              </Menu.Popup>
            </Menu.Positioner>
          </Menu.Portal>
        </Menu.Root>
      </Menubar>
      <Menubar aria-label="Element render" render={<section />} style={{ padding: 13 }}>
        <span>Explicit child</span>
      </Menubar>
    </>
  )
  expect(forwardedStyle).toEqual({ letterSpacing: 1 })
  expect(ref.current).toBe(screen.getByRole('menubar', { name: 'Callbacks' }).element())
  expect(ref.current!.children).toHaveLength(1)
  expect(states.at(-1)).toEqual({ orientation: 'vertical', modal: false, hasSubmenuOpen: false })
  await screen.getByRole('menuitem', { name: 'Callback file' }).click()
  await expect
    .poll(() => states.at(-1))
    .toEqual({ orientation: 'vertical', modal: false, hasSubmenuOpen: true })
  expect(getComputedStyle(ref.current!).letterSpacing).toBe('2px')
  expect(ref.current).toHaveAttribute('data-has-submenu-open', '')
  expect(ref.current).toHaveAttribute('data-caller-open', 'true')
  await userEvent.keyboard('{Escape}')
  await expect.poll(() => states.at(-1)?.hasSubmenuOpen).toBe(false)
  expect(getComputedStyle(ref.current!).letterSpacing).toBe('1px')
  expect(clicks).toBe(1)
  const element = screen.getByRole('menubar', { name: 'Element render' }).element()
  expect(element.tagName).toBe('SECTION')
  expect(element.children).toHaveLength(1)
  expect(getComputedStyle(element).padding).toBe('13px')
})

it.each(['light', 'dark'])(
  'lets earlier CSS, inline styles and inherited tokens win in %s while preserving hidden',
  async (theme) => {
    document.documentElement.classList.toggle('dark', theme === 'dark')
    const tokens: CSSProperties & { '--border': string } = {
      '--border': 'rgb(12, 34, 56)',
      fontFamily: 'monospace',
      color: 'rgb(45, 67, 89)'
    }
    await render(
      <div style={tokens}>
        <Menubar aria-label="Default tokens">
          <span>Inherited content</span>
        </Menubar>
        <Menubar aria-label="Earlier CSS" className="consumer-menubar" />
        <Menubar aria-label="Inline" style={{ height: 57, padding: 11, borderRadius: 3 }} />
        <Menubar hidden data-testid="hidden" />
      </div>
    )
    const base = getComputedStyle(page.getByRole('menubar', { name: 'Default tokens' }).element())
    expect(base.borderTopColor).toBe('rgb(12, 34, 56)')
    expect(base.fontFamily).toBe('monospace')
    expect(base.color).toBe('rgb(45, 67, 89)')
    const css = getComputedStyle(page.getByRole('menubar', { name: 'Earlier CSS' }).element())
    expect(css.height).toBe('48px')
    expect(css.padding).toBe('7px')
    expect(css.borderRadius).toBe('2px')
    expect(css.backgroundColor).toBe('rgb(230, 240, 250)')
    expect(css.color).toBe('rgb(20, 60, 90)')
    const inline = getComputedStyle(page.getByRole('menubar', { name: 'Inline' }).element())
    expect(inline.height).toBe('57px')
    expect(inline.padding).toBe('11px')
    await expect.element(page.getByTestId('hidden')).not.toBeVisible()
    expect(page.getByTestId('hidden').element().getBoundingClientRect().height).toBe(0)
  }
)

it('preserves Menu open cancellation independently from permitted uncontrolled menus', async () => {
  const changes: boolean[] = []
  const screen = await render(
    <Menubar aria-label="Policy">
      <Menu.Root
        onOpenChange={(open, details) => {
          changes.push(open)
          details.cancel()
        }}
      >
        <Menu.Trigger>Vetoed</Menu.Trigger>
        <Menu.Portal>
          <Menu.Positioner>
            <Menu.Popup>
              <Menu.Item>Blocked action</Menu.Item>
            </Menu.Popup>
          </Menu.Positioner>
        </Menu.Portal>
      </Menu.Root>
      <Menu.Root>
        <Menu.Trigger>Permitted</Menu.Trigger>
        <Menu.Portal>
          <Menu.Positioner>
            <Menu.Popup>
              <Menu.Item>Allowed action</Menu.Item>
            </Menu.Popup>
          </Menu.Positioner>
        </Menu.Portal>
      </Menu.Root>
    </Menubar>
  )
  await screen.getByRole('menuitem', { name: 'Vetoed', exact: true }).click()
  await expect
    .element(screen.getByRole('menuitem', { name: 'Vetoed', exact: true }))
    .toHaveAttribute('aria-expanded', 'false')
  expect(changes).toEqual([true])
  await screen.getByRole('menuitem', { name: 'Permitted', exact: true }).click()
  await expect.element(screen.getByRole('menuitem', { name: 'Allowed action' })).toBeVisible()
  await screen.getByRole('menuitem', { name: 'Allowed action' }).click()
  await expect
    .element(screen.getByRole('menuitem', { name: 'Permitted', exact: true }))
    .toHaveFocus()
})

it('preserves item preventBaseUIHandler without blocking an independent permitted action', async () => {
  const screen = await render(
    <Menubar>
      <Menu.Root>
        <Menu.Trigger>Actions</Menu.Trigger>
        <Menu.Portal>
          <Menu.Positioner>
            <Menu.Popup>
              <Menu.Item onClick={(event) => event.preventBaseUIHandler()}>Stay here</Menu.Item>
              <Menu.Item>Finish</Menu.Item>
            </Menu.Popup>
          </Menu.Positioner>
        </Menu.Portal>
      </Menu.Root>
    </Menubar>
  )
  await screen.getByRole('menuitem', { name: 'Actions', exact: true }).click()
  await screen.getByRole('menuitem', { name: 'Stay here' }).click()
  await expect
    .element(screen.getByRole('menuitem', { name: 'Actions', exact: true }))
    .toHaveAttribute('aria-expanded', 'true')
  await screen.getByRole('menuitem', { name: 'Finish' }).click()
  await expect
    .element(screen.getByRole('menuitem', { name: 'Actions', exact: true }))
    .toHaveAttribute('aria-expanded', 'false')
})

it('preserves RTL, Home/End and ordinary Tab exit without opening a menu', async () => {
  const screen = await render(
    <>
      <DirectionProvider direction="rtl">
        <div dir="rtl">
          <Actions modal={false} />
        </div>
      </DirectionProvider>
      <button>After bar</button>
    </>
  )
  await userEvent.tab()
  await expect.element(screen.getByRole('menuitem', { name: 'File', exact: true })).toHaveFocus()
  await userEvent.keyboard('{ArrowLeft}')
  await expect.element(screen.getByRole('menuitem', { name: 'Edit', exact: true })).toHaveFocus()
  await userEvent.keyboard('{End}')
  await expect.element(screen.getByRole('menuitem', { name: 'View', exact: true })).toHaveFocus()
  await userEvent.keyboard('{Home}')
  await expect.element(screen.getByRole('menuitem', { name: 'File', exact: true })).toHaveFocus()
  await userEvent.tab()
  await expect.element(screen.getByRole('button', { name: 'After bar' })).toHaveFocus()
  await expect.element(screen.getByRole('menu')).not.toBeInTheDocument()
})

it('allows the caller to veto a keyboard move without suppressing other native moves', async () => {
  const screen = await render(
    <Actions
      onKeyDown={(event) => {
        if (event.key === 'ArrowRight') event.preventBaseUIHandler()
      }}
    />
  )
  await userEvent.tab()
  await userEvent.keyboard('{ArrowRight}')
  await expect.element(screen.getByRole('menuitem', { name: 'File', exact: true })).toHaveFocus()
  await userEvent.keyboard('{End}')
  await expect.element(screen.getByRole('menuitem', { name: 'View', exact: true })).toHaveFocus()
})

it('retains cancellation in a caller-controlled Menu while allowing external open and native close', async () => {
  function ControlledMenu() {
    const [open, setOpen] = useState(false)
    return (
      <>
        <button onClick={() => setOpen(true)}>Open externally</button>
        <Menubar modal={false}>
          <Menu.Root
            open={open}
            onOpenChange={(next, details) => {
              if (next) details.cancel()
              if (!details.isCanceled) setOpen(next)
            }}
          >
            <Menu.Trigger>Controlled file</Menu.Trigger>
            <Menu.Portal>
              <Menu.Positioner>
                <Menu.Popup>
                  <Menu.Item>Complete</Menu.Item>
                </Menu.Popup>
              </Menu.Positioner>
            </Menu.Portal>
          </Menu.Root>
        </Menubar>
      </>
    )
  }
  const screen = await render(<ControlledMenu />)
  const trigger = screen.getByRole('menuitem', { name: 'Controlled file' })
  await trigger.click()
  await expect.element(trigger).toHaveAttribute('aria-expanded', 'false')
  await screen.getByRole('button', { name: 'Open externally' }).click()
  await expect.element(screen.getByRole('menuitem', { name: 'Complete' })).toBeVisible()
  await userEvent.keyboard('{Escape}')
  await expect.element(trigger).toHaveAttribute('aria-expanded', 'false')
  await expect.element(trigger).toHaveFocus()
})

it('lets an earlier caller stylesheet override defaults and retains native default state', async () => {
  const stylesheet = document.createElement('style')
  stylesheet.textContent = '.earlier-menubar { height: 61px; padding: 9px; border-radius: 3px; }'
  document.head.prepend(stylesheet)
  const states: Menubar.State[] = []
  try {
    const screen = await render(
      <Menubar
        className={(state) => {
          states.push(state)
          return 'earlier-menubar'
        }}
      >
        <span>Caller child</span>
      </Menubar>
    )
    const css = getComputedStyle(screen.getByRole('menubar').element())
    expect(css.height).toBe('61px')
    expect(css.padding).toBe('9px')
    expect(css.borderRadius).toBe('3px')
    expect(states.at(-1)).toEqual({ orientation: 'horizontal', modal: true, hasSubmenuOpen: false })
  } finally {
    stylesheet.remove()
  }
})
