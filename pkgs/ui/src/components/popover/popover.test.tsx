import '../../../fixtures/consumer/src/popover-consumer.css'
import { createRef, useState, type CSSProperties, type ReactNode } from 'react'
import { render } from 'vitest-browser-react'
import { page, userEvent } from 'vitest/browser'
import { DirectionProvider } from '@cullenlabs/ui/direction-provider'
import { Popover } from '@cullenlabs/ui/popover'
import '@cullenlabs/ui/styles.css'

function Editor({
  children,
  ...props
}: Omit<Popover.Root.Props, 'children'> & { children?: ReactNode }) {
  return (
    <Popover.Root {...props}>
      <Popover.Trigger>Edit project</Popover.Trigger>
      <Popover.Portal>
        <Popover.Positioner>
          <Popover.Popup>
            <Popover.Title>Project settings</Popover.Title>
            <Popover.Description>Rename your project.</Popover.Description>
            <label>
              Project name
              <input name="project" defaultValue="Draft" />
            </label>
            {children}
            <Popover.Close>Done</Popover.Close>
          </Popover.Popup>
        </Popover.Positioner>
      </Popover.Portal>
    </Popover.Root>
  )
}

// The published composition is the consumer boundary; real Chromium and Base UI
// verify presentation without mocks or reimplementing interaction behavior.
describe('Popover public composition', () => {
  it('opens an editable, named popup with the base-maia surface at the native anchor', async () => {
    await render(
      <Popover.Root>
        <Popover.Trigger style={{ margin: 100 }}>Edit project</Popover.Trigger>
        <Popover.Portal>
          <Popover.Positioner sideOffset={4}>
            <Popover.Popup>
              <Popover.Title>Project settings</Popover.Title>
              <Popover.Description>Rename your project.</Popover.Description>
              <label>
                Project name
                <input defaultValue="Draft" />
              </label>
              <Popover.Close>Done</Popover.Close>
            </Popover.Popup>
          </Popover.Positioner>
        </Popover.Portal>
      </Popover.Root>
    )
    const trigger = page.getByRole('button', { name: 'Edit project' })
    await trigger.click()
    const popup = page.getByRole('dialog', { name: 'Project settings' })
    await expect.element(popup).toBeVisible()
    expect(getComputedStyle(popup.element()).width).toBe('288px')
    expect(getComputedStyle(popup.element()).display).toBe('flex')
    expect(getComputedStyle(popup.element()).padding).toBe('16px')
    await expect
      .poll(() =>
        Math.abs(
          popup.element().getBoundingClientRect().top -
            trigger.element().getBoundingClientRect().bottom -
            4
        )
      )
      .toBeLessThan(1)
    await page.getByRole('textbox', { name: 'Project name' }).fill('Published')
    await expect.element(page.getByRole('textbox')).toHaveValue('Published')
    await page.getByRole('button', { name: 'Done' }).click()
    await expect.element(popup).not.toBeInTheDocument()
    await expect.element(trigger).toHaveFocus()
  })

  it('exports precisely the installed parts and helpers, without extra compositions', async () => {
    expect(Object.keys(await import('@cullenlabs/ui/popover'))).toEqual(['Popover'])
    expect(Object.keys(Popover).sort()).toEqual(
      [
        'Root',
        'Trigger',
        'Portal',
        'Positioner',
        'Popup',
        'Arrow',
        'Backdrop',
        'Title',
        'Description',
        'Close',
        'Viewport',
        'createHandle',
        'Handle'
      ].sort()
    )
  })

  it('repeatedly opens and closes uncontrolled state by pointer, keyboard and outside press', async () => {
    await render(
      <>
        <Editor />
        <button>Outside</button>
      </>
    )
    const trigger = page.getByRole('button', { name: 'Edit project' })
    const popup = page.getByRole('dialog')
    await trigger.click()
    await expect.element(popup).toHaveAccessibleName('Project settings')
    await expect.element(popup).toHaveAccessibleDescription('Rename your project.')
    expect(popup.element().getAttribute('aria-labelledby')).toBe(
      page.getByRole('heading', { name: 'Project settings' }).element().id
    )
    expect(popup.element().getAttribute('aria-describedby')).toBe(
      page.getByText('Rename your project.').element().id
    )
    await trigger.click()
    await expect.element(popup).not.toBeInTheDocument()
    await trigger.click()
    await userEvent.keyboard('{Escape}')
    await expect.element(popup).not.toBeInTheDocument()
    await expect.element(trigger).toHaveFocus()
    for (const key of ['{Enter}', ' ']) {
      await userEvent.keyboard(key)
      await expect.element(popup).toBeVisible()
      await expect.element(page.getByRole('textbox')).toHaveFocus()
      await userEvent.keyboard('{Escape}')
      await expect.element(popup).not.toBeInTheDocument()
      await expect.element(trigger).toHaveFocus()
    }
    await trigger.click()
    await page.getByRole('button', { name: 'Outside' }).click()
    await expect.element(popup).not.toBeInTheDocument()
    await expect.element(page.getByRole('button', { name: 'Outside' })).toHaveFocus()
  })

  it('opens on opt-in hover, permits popup traversal and editing, and reopens after pointer dismissal', async () => {
    const changes: { open: boolean; reason: Popover.Root.ChangeEventReason }[] = []
    const completed: boolean[] = []
    function HoverEditor() {
      const [saved, setSaved] = useState('Not saved')
      return (
        <>
          <Popover.Root
            onOpenChange={(open, details) => changes.push({ open, reason: details.reason })}
            onOpenChangeComplete={(open) => completed.push(open)}
          >
            <Popover.Trigger openOnHover style={{ margin: 40 }}>
              Hover to edit
            </Popover.Trigger>
            <Popover.Portal>
              <Popover.Positioner>
                <Popover.Popup>
                  <Popover.Title>Hover project settings</Popover.Title>
                  <form
                    onSubmit={(event) => {
                      event.preventDefault()
                      setSaved(String(new FormData(event.currentTarget).get('project')))
                    }}
                  >
                    <label>
                      Hover project name
                      <input name="project" defaultValue="Draft" />
                    </label>
                    <button type="submit">Save hover project</button>
                  </form>
                  <Popover.Close>Close hover settings</Popover.Close>
                </Popover.Popup>
              </Popover.Positioner>
            </Popover.Portal>
          </Popover.Root>
          <output aria-label="Saved hover project">{saved}</output>
          <button style={{ display: 'block', marginTop: 400 }}>Outside hover editor</button>
        </>
      )
    }
    await render(<HoverEditor />)
    const trigger = page.getByRole('button', { name: 'Hover to edit', exact: true })
    const popup = page.getByRole('dialog', { name: 'Hover project settings', exact: true })
    const outside = page.getByRole('button', { name: 'Outside hover editor', exact: true })
    // Leave dismissal is a hover-only cycle: clicking a trigger can promote the
    // installed interaction to click-open, which has a different dismissal policy.
    for (let cycle = 0; cycle < 2; cycle++) {
      await trigger.hover()
      await expect.element(popup).toBeVisible()
      await expect.poll(() => completed.at(-1)).toBe(true)
      await popup.hover()
      await expect.element(popup).toHaveAttribute('data-open')
      await outside.hover()
      await expect.element(popup).not.toBeInTheDocument()
      await expect.poll(() => completed.at(-1)).toBe(false)
    }
    expect(changes).toEqual([
      { open: true, reason: 'trigger-hover' },
      { open: false, reason: 'trigger-hover' },
      { open: true, reason: 'trigger-hover' },
      { open: false, reason: 'trigger-hover' }
    ])

    await trigger.hover()
    await expect.element(popup).toBeVisible()
    await expect.poll(() => completed.at(-1)).toBe(true)
    const input = popup.getByRole('textbox', { name: 'Hover project name' })
    await input.hover()
    await expect.element(popup).toHaveAttribute('data-open')
    await input.click()
    await input.fill('Published by hover')
    await expect.element(input).toHaveValue('Published by hover')
    await popup.getByRole('button', { name: 'Save hover project' }).click()
    await expect
      .element(page.getByRole('status', { name: 'Saved hover project' }))
      .toHaveTextContent('Published by hover')
    await popup.getByRole('button', { name: 'Close hover settings' }).click()
    await expect.element(popup).not.toBeInTheDocument()
  })

  it('does not open on hover by default but still opens by click and keyboard', async () => {
    await render(<Editor />)
    const trigger = page.getByRole('button', { name: 'Edit project', exact: true })
    const popup = page.getByRole('dialog', { name: 'Project settings', exact: true })
    const triggerElement = trigger.element()
    await trigger.hover()
    const startedAt = performance.now()
    let observedOpening = false
    // Actively observe twice the installed 300ms delay without changing native
    // timing. Latch violations so later retries cannot hide an unwanted opening.
    await expect
      .poll(() => {
        observedOpening ||=
          popup.query() !== null ||
          triggerElement.hasAttribute('data-popup-open') ||
          triggerElement.getAttribute('aria-expanded') === 'true'
        return observedOpening || performance.now() - startedAt >= 600
      })
      .toBe(true)
    expect(observedOpening).toBe(false)
    await trigger.click()
    await expect.element(popup).toBeVisible()
    await expect.element(popup.getByRole('textbox', { name: 'Project name' })).toHaveFocus()
    await userEvent.keyboard('{Escape}')
    await expect.element(popup).not.toBeInTheDocument()
    await expect.element(trigger).toHaveFocus()
    for (const key of ['{Enter}', ' ']) {
      await userEvent.keyboard(key)
      await expect.element(popup).toBeVisible()
      await expect.element(popup.getByRole('textbox', { name: 'Project name' })).toHaveFocus()
      await userEvent.keyboard('{Escape}')
      await expect.element(popup).not.toBeInTheDocument()
      await expect.element(trigger).toHaveFocus()
    }
  })

  it('updates caller-controlled open state and submits edited form data', async () => {
    function Controlled() {
      const [open, setOpen] = useState(false)
      const [saved, setSaved] = useState('')
      return (
        <>
          <Popover.Root open={open} onOpenChange={setOpen}>
            <Popover.Trigger>Rename</Popover.Trigger>
            <Popover.Portal>
              <Popover.Positioner>
                <Popover.Popup>
                  <Popover.Title>Rename project</Popover.Title>
                  <form
                    onSubmit={(event) => {
                      event.preventDefault()
                      setSaved(String(new FormData(event.currentTarget).get('name')))
                      setOpen(false)
                    }}
                  >
                    <label>
                      Name
                      <input name="name" defaultValue="Draft" />
                    </label>
                    <button type="submit">Save</button>
                  </form>
                  <Popover.Close>Cancel</Popover.Close>
                </Popover.Popup>
              </Popover.Positioner>
            </Popover.Portal>
          </Popover.Root>
          <output aria-label="Saved name">{saved || 'Not saved'}</output>
          <output aria-label="Open state">{String(open)}</output>
        </>
      )
    }
    await render(<Controlled />)
    await page.getByRole('button', { name: 'Rename', exact: true }).click()
    await expect.element(page.getByRole('status', { name: 'Open state' })).toHaveTextContent('true')
    await page.getByRole('textbox', { name: 'Name' }).fill('Shipped')
    await page.getByRole('button', { name: 'Save', exact: true }).click()
    await expect
      .element(page.getByRole('status', { name: 'Saved name' }))
      .toHaveTextContent('Shipped')
    await expect.element(page.getByRole('dialog')).not.toBeInTheDocument()
    await page.getByRole('button', { name: 'Rename', exact: true }).click()
    await page.getByRole('button', { name: 'Cancel' }).click()
    await expect
      .element(page.getByRole('status', { name: 'Open state' }))
      .toHaveTextContent('false')
  })

  it('cancels an uncontrolled Root opening with an independent successful control', async () => {
    await render(
      <>
        <Popover.Root
          onOpenChange={(_, details) => {
            details.cancel()
          }}
        >
          <Popover.Trigger>Blocked root</Popover.Trigger>
          <Popover.Portal>
            <Popover.Positioner>
              <Popover.Popup aria-label="Blocked root popup" />
            </Popover.Positioner>
          </Popover.Portal>
        </Popover.Root>
        <Editor />
      </>
    )
    await page.getByRole('button', { name: 'Blocked root' }).click()
    await expect
      .element(page.getByRole('button', { name: 'Blocked root' }))
      .not.toHaveAttribute('data-popup-open')
    expect(page.getByRole('dialog', { name: 'Blocked root popup' }).query()).toBeNull()
    await page.getByRole('button', { name: 'Edit project' }).click()
    await expect.element(page.getByRole('dialog', { name: 'Project settings' })).toBeVisible()
    await page.getByRole('button', { name: 'Done' }).click()
    await expect.element(page.getByRole('dialog')).not.toBeInTheDocument()
  })

  it('vetoes the native Trigger handler with an independent successful control', async () => {
    await render(
      <>
        <Popover.Root>
          <Popover.Trigger
            onClick={(event) => {
              event.preventBaseUIHandler()
            }}
          >
            Blocked trigger
          </Popover.Trigger>
          <Popover.Portal>
            <Popover.Positioner>
              <Popover.Popup aria-label="Blocked trigger popup" />
            </Popover.Positioner>
          </Popover.Portal>
        </Popover.Root>
        <Editor />
      </>
    )
    await page.getByRole('button', { name: 'Blocked trigger' }).click()
    await expect
      .element(page.getByRole('button', { name: 'Blocked trigger' }))
      .not.toHaveAttribute('data-popup-open')
    expect(page.getByRole('dialog', { name: 'Blocked trigger popup' }).query()).toBeNull()
    await page.getByRole('button', { name: 'Edit project' }).click()
    await expect.element(page.getByRole('dialog', { name: 'Project settings' })).toBeVisible()
    await userEvent.keyboard('{Escape}')
    await expect.element(page.getByRole('dialog')).not.toBeInTheDocument()
  })

  it('renders only explicit parts in a custom portal and respects native hidden/keepMounted', async () => {
    const container = document.createElement('section')
    document.body.append(container)
    const screen = await render(
      <Popover.Root>
        <Popover.Trigger>Open explicit</Popover.Trigger>
        <Popover.Portal container={container} keepMounted>
          <Popover.Backdrop data-testid="backdrop" />
          <Popover.Positioner data-testid="positioner">
            <Popover.Popup data-testid="popup">Only caller text</Popover.Popup>
          </Popover.Positioner>
        </Popover.Portal>
      </Popover.Root>
    )
    await expect.element(page.getByTestId('popup')).not.toBeVisible()
    await expect.element(page.getByTestId('backdrop')).not.toBeVisible()
    await page.getByRole('button', { name: 'Open explicit' }).click()
    await expect.element(page.getByTestId('popup')).toBeVisible()
    const popup = page.getByTestId('popup').element()
    expect(container.contains(popup)).toBe(true)
    expect(popup.children).toHaveLength(0)
    expect(popup.hasAttribute('data-slot')).toBe(false)
    await userEvent.keyboard('{Escape}')
    await expect.element(page.getByTestId('popup')).not.toBeVisible()
    expect(page.getByTestId('popup').element()).toBe(popup)
    await screen.unmount()
    container.remove()
    await render(
      <Popover.Root defaultOpen>
        <Popover.Trigger>Hidden example</Popover.Trigger>
        <Popover.Portal>
          <Popover.Positioner>
            <Popover.Popup hidden data-testid="hidden">
              Hidden
            </Popover.Popup>
          </Popover.Positioner>
        </Popover.Portal>
      </Popover.Root>
    )
    await expect.element(page.getByTestId('hidden')).not.toBeVisible()
  })

  for (const modal of [true, 'trap-focus'] as const) {
    it(`keeps focus inside ${modal} mode with a caller Close`, async () => {
      await render(
        <>
          <Editor modal={modal} />
          <button>Outside mode</button>
        </>
      )
      await page.getByRole('button', { name: 'Edit project' }).click()
      await expect.element(page.getByRole('textbox')).toHaveFocus()
      await userEvent.tab()
      await expect.element(page.getByRole('button', { name: 'Done' })).toHaveFocus()
      await userEvent.tab()
      await expect.element(page.getByRole('textbox')).toHaveFocus()
      await userEvent.tab({ shift: true })
      await expect.element(page.getByRole('button', { name: 'Done' })).toHaveFocus()
      await userEvent.keyboard('{Enter}')
      await expect.element(page.getByRole('dialog')).not.toBeInTheDocument()
      await expect.element(page.getByRole('button', { name: 'Edit project' })).toHaveFocus()
    })
  }

  it('forwards explicit initial and final focus targets', async () => {
    const initial = createRef<HTMLInputElement>(),
      final = createRef<HTMLButtonElement>()
    await render(
      <>
        <button ref={final}>Return here</button>
        <Popover.Root>
          <Popover.Trigger>Focus editor</Popover.Trigger>
          <Popover.Portal>
            <Popover.Positioner>
              <Popover.Popup initialFocus={initial} finalFocus={() => final.current}>
                <Popover.Title>Focus settings</Popover.Title>
                <input aria-label="First" />
                <input aria-label="Chosen" ref={initial} />
                <Popover.Close>Done</Popover.Close>
              </Popover.Popup>
            </Popover.Positioner>
          </Popover.Portal>
        </Popover.Root>
      </>
    )
    await page.getByRole('button', { name: 'Focus editor' }).click()
    await expect.element(page.getByRole('textbox', { name: 'Chosen' })).toHaveFocus()
    await userEvent.keyboard('{Escape}')
    await expect.element(page.getByRole('button', { name: 'Return here' })).toHaveFocus()
  })

  it('forwards styled refs, render forms, events and static/state-callback presentation', async () => {
    const trigger = createRef<HTMLElement>(),
      popup = createRef<HTMLDivElement>(),
      positioner = createRef<HTMLDivElement>(),
      title = createRef<HTMLHeadingElement>(),
      description = createRef<HTMLParagraphElement>(),
      arrow = createRef<HTMLDivElement>(),
      close = createRef<HTMLButtonElement>(),
      portal = createRef<HTMLDivElement>(),
      backdrop = createRef<HTMLDivElement>()
    const events: string[] = []
    await render(
      <Popover.Root>
        <Popover.Trigger
          ref={(node: HTMLElement | null) => {
            trigger.current = node
          }}
          nativeButton={false}
          render={<span />}
          onClick={() => events.push('open')}
        >
          Custom trigger
        </Popover.Trigger>
        <Popover.Portal ref={portal}>
          <Popover.Backdrop ref={backdrop} />
          <Popover.Positioner
            ref={positioner}
            className={(state) => (state.open ? 'consumer-popover-positioner' : undefined)}
            style={(state) => ({ zIndex: state.open ? 73 : 0 })}
            render={(props, state) => <div {...props} data-render-side={state.side} />}
          >
            <Popover.Popup
              ref={popup}
              className={(state) => (state.open ? 'consumer-popover-popup' : undefined)}
              style={(state) => ({
                letterSpacing: state.open ? 2 : 0,
                transform: 'translateX(3px)'
              })}
              render={<section />}
            >
              <Popover.Title
                ref={title}
                className={() => 'consumer-popover-title'}
                style={() => ({ fontWeight: 600 })}
                render={<h3 />}
              >
                Custom title
              </Popover.Title>
              <Popover.Description
                ref={description}
                className="consumer-popover-description"
                style={() => ({ letterSpacing: 1 })}
                render={(props) => <p {...props} />}
              >
                Custom description
              </Popover.Description>
              <Popover.Arrow ref={arrow} style={{ width: 8, height: 8 }} />
              <Popover.Close ref={close} onClick={() => events.push('close')}>
                Done
              </Popover.Close>
            </Popover.Popup>
          </Popover.Positioner>
        </Popover.Portal>
      </Popover.Root>
    )
    await page.getByRole('button', { name: 'Custom trigger' }).click()
    await expect.element(page.getByRole('dialog', { name: 'Custom title' })).toBeVisible()
    expect(trigger.current?.tagName).toBe('SPAN')
    expect(popup.current?.tagName).toBe('SECTION')
    expect(title.current?.tagName).toBe('H3')
    expect(positioner.current?.style.position).toBe('absolute')
    expect(positioner.current?.style.transform).toContain('translate')
    expect(getComputedStyle(positioner.current!).zIndex).toBe('73')
    expect(getComputedStyle(popup.current!).transform).toBe('matrix(1, 0, 0, 1, 3, 0)')
    expect(getComputedStyle(popup.current!).letterSpacing).toBe('2px')
    expect(getComputedStyle(title.current!).fontWeight).toBe('600')
    expect(getComputedStyle(description.current!).letterSpacing).toBe('1px')
    expect(arrow.current?.style.position).toBe('absolute')
    expect(portal.current?.contains(popup.current)).toBe(true)
    expect(backdrop.current).toBeInstanceOf(HTMLDivElement)
    expect(close.current).toBeInstanceOf(HTMLButtonElement)
    for (const element of [
      popup.current!,
      positioner.current!,
      title.current!,
      description.current!
    ])
      expect(element.classList.length).toBeGreaterThan(1)
    await page.getByRole('button', { name: 'Done' }).click()
    expect(events).toEqual(['open', 'close'])
  })

  it('switches typed detached payloads and honors imperative close and manual unmount', async () => {
    const handle = Popover.createHandle<{ name: string }>()
    const actions = createRef<Popover.Root.Actions>()
    const completed: boolean[] = []
    await render(
      <>
        <Popover.Trigger id="alpha" handle={handle} payload={{ name: 'Alpha' }}>
          Alpha trigger
        </Popover.Trigger>
        <Popover.Trigger id="beta" handle={handle} payload={{ name: 'Beta' }}>
          Beta trigger
        </Popover.Trigger>
        <button onClick={() => handle.open('beta')}>Open Beta imperatively</button>
        <button onClick={() => actions.current?.unmount()}>Unmount retained popup</button>
        <Popover.Root
          handle={handle}
          actionsRef={actions}
          onOpenChangeComplete={(open) => completed.push(open)}
          onOpenChange={(open, details) => {
            if (!open) details.preventUnmountOnClose()
          }}
        >
          {({ payload }) => (
            <Popover.Portal>
              <Popover.Positioner
                style={{
                  width: 'var(--positioner-width, auto)',
                  height: 'var(--positioner-height, auto)'
                }}
              >
                <Popover.Popup aria-label="Payload editor">
                  <Popover.Viewport data-testid="viewport">
                    <p>{payload?.name}</p>
                  </Popover.Viewport>
                  <button onClick={() => actions.current?.close()}>Close via actions</button>
                  <button onClick={() => handle.close()}>Close via handle</button>
                </Popover.Popup>
              </Popover.Positioner>
            </Popover.Portal>
          )}
        </Popover.Root>
      </>
    )
    await page.getByRole('button', { name: 'Alpha trigger' }).click()
    await expect.element(page.getByTestId('viewport')).toHaveTextContent('Alpha')
    expect(handle.isOpen).toBe(true)
    await page.getByRole('button', { name: 'Beta trigger' }).click()
    await expect.element(page.getByTestId('viewport')).toHaveTextContent('Beta')
    await expect.poll(() => completed).toContain(true)
    await page.getByRole('button', { name: 'Close via actions' }).click()
    await expect
      .element(page.getByRole('dialog', { includeHidden: true }))
      .toHaveAttribute('data-closed')
    expect(handle.isOpen).toBe(false)
    await page.getByRole('button', { name: 'Unmount retained popup' }).click()
    await expect.element(page.getByRole('dialog', { includeHidden: true })).not.toBeInTheDocument()
    await expect.poll(() => completed).toContain(false)
    await page.getByRole('button', { name: 'Open Beta imperatively' }).click()
    await expect.element(page.getByTestId('viewport')).toHaveTextContent('Beta')
    await page.getByRole('button', { name: 'Close via handle' }).click()
    await expect
      .element(page.getByRole('dialog', { includeHidden: true }))
      .toHaveAttribute('data-closed')
    await page.getByRole('button', { name: 'Unmount retained popup' }).click()
    await expect.element(page.getByTestId('viewport')).not.toBeInTheDocument()
  })

  for (const direction of ['ltr', 'rtl'] as const) {
    for (const align of ['start', 'end'] as const) {
      it(`settles at the native desktop bottom/${align} placement in ${direction}`, async () => {
        const previousViewport = { width: window.innerWidth, height: window.innerHeight }
        await page.viewport(1280, 900)
        try {
          await render(
            <DirectionProvider direction={direction}>
              <div dir={direction}>
                <Popover.Root>
                  <Popover.Trigger style={{ position: 'fixed', left: 340, top: 120 }}>
                    Position anchor
                  </Popover.Trigger>
                  <Popover.Portal dir={direction}>
                    <Popover.Positioner
                      side="bottom"
                      align={align}
                      sideOffset={12}
                      collisionAvoidance={{ side: 'none', align: 'none' }}
                    >
                      <Popover.Popup aria-label="Placed popup">
                        <Popover.Close>Done</Popover.Close>
                      </Popover.Popup>
                    </Popover.Positioner>
                  </Popover.Portal>
                </Popover.Root>
              </div>
            </DirectionProvider>
          )
          const trigger = page.getByRole('button', { name: 'Position anchor' })
          await trigger.click()
          const popup = page.getByRole('dialog')
          await expect
            .poll(() =>
              Math.abs(
                popup.element().getBoundingClientRect().top -
                  trigger.element().getBoundingClientRect().bottom -
                  12
              )
            )
            .toBeLessThan(1)
          const rightAligned = (align === 'end') !== (direction === 'rtl')
          const edge = rightAligned ? 'right' : 'left'
          await expect
            .poll(() =>
              Math.abs(
                popup.element().getBoundingClientRect()[edge] -
                  trigger.element().getBoundingClientRect()[edge]
              )
            )
            .toBeLessThan(1)
          const bounds = popup.element().getBoundingClientRect()
          expect(bounds.left).toBeGreaterThanOrEqual(0)
          expect(bounds.right).toBeLessThanOrEqual(window.innerWidth)
          expect(bounds.bottom).toBeLessThanOrEqual(window.innerHeight)
          await page.getByRole('button', { name: 'Done' }).click()
        } finally {
          await page.viewport(previousViewport.width, previousViewport.height)
        }
      })
    }
  }

  it('flips at the viewport edge without substituting placement defaults', async () => {
    await render(
      <Popover.Root defaultOpen>
        <Popover.Trigger style={{ position: 'fixed', top: 0, left: 100 }}>
          Edge anchor
        </Popover.Trigger>
        <Popover.Portal>
          <Popover.Positioner side="top">
            <Popover.Popup aria-label="Collision popup">Content</Popover.Popup>
          </Popover.Positioner>
        </Popover.Portal>
      </Popover.Root>
    )
    const popup = page.getByRole('dialog')
    await expect.element(popup).toHaveAttribute('data-side', 'bottom')
    await expect
      .poll(() =>
        Math.abs(
          popup.element().getBoundingClientRect().top -
            page.getByRole('button', { name: 'Edge anchor' }).element().getBoundingClientRect()
              .bottom
        )
      )
      .toBeLessThan(1)
    expect(popup.element().getBoundingClientRect().left).toBeGreaterThanOrEqual(0)
  })

  for (const theme of ['light', 'dark']) {
    it(`lets earlier CSS, inline values, fonts and portal tokens override defaults in ${theme}`, async () => {
      document.documentElement.classList.toggle('dark', theme === 'dark')
      const screen = await render(
        <Popover.Root defaultOpen>
          <Popover.Trigger>Styled</Popover.Trigger>
          <Popover.Portal
            style={
              {
                '--popover': 'rgb(45, 65, 85)',
                '--popover-foreground': 'rgb(240, 245, 250)',
                fontFamily: 'monospace'
              } as CSSProperties
            }
          >
            <Popover.Positioner className="consumer-popover-positioner">
              <Popover.Popup className="consumer-popover-popup" style={{ borderRadius: 3 }}>
                <Popover.Title className="consumer-popover-title">Styles</Popover.Title>
                <Popover.Description className="consumer-popover-description">
                  Description
                </Popover.Description>
                <Popover.Close>Done</Popover.Close>
              </Popover.Popup>
            </Popover.Positioner>
          </Popover.Portal>
        </Popover.Root>
      )
      const popup = page.getByRole('dialog').element()
      expect(getComputedStyle(popup).padding).toBe('20px')
      expect(getComputedStyle(popup).fontSize).toBe('18px')
      expect(getComputedStyle(popup).borderRadius).toBe('3px')
      expect(getComputedStyle(popup).fontFamily).toBe('monospace')
      expect(getComputedStyle(popup).backgroundColor).toBe('rgb(45, 65, 85)')
      expect(getComputedStyle(popup).color).toBe('rgb(240, 245, 250)')
      expect(getComputedStyle(page.getByRole('heading').element()).fontSize).toBe('20px')
      expect(getComputedStyle(page.getByText('Description', { exact: true }).element()).color).toBe(
        'rgb(220, 230, 240)'
      )
      await screen.unmount()
      document.documentElement.classList.remove('dark')
    })
  }
})
