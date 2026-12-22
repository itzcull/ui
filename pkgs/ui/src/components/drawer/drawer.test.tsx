import '../../../fixtures/consumer/src/drawer-consumer.css'
import { createRef, useState, type CSSProperties } from 'react'
import { page, userEvent } from 'vitest/browser'
import { render } from 'vitest-browser-react'
import { Drawer } from '@cullenlabs/ui/drawer'
import '@cullenlabs/ui/styles.css'

// Public composition is the consumer boundary: real Base UI and browser CSS establish
// DOM ownership, accessibility, interaction and override behavior without SDK mocks.
function Conversation(props: Drawer.Root.Props) {
  return (
    <Drawer.Root {...props}>
      <Drawer.Trigger>Open conversation</Drawer.Trigger>
      <Drawer.Portal>
        <Drawer.Backdrop data-testid="backdrop" />
        <Drawer.Viewport>
          <Drawer.Popup initialFocus={true}>
            <Drawer.Title>Conversation</Drawer.Title>
            <Drawer.Description>Discuss a project.</Drawer.Description>
            <input aria-label="Message" />
            <Drawer.Close>Done</Drawer.Close>
          </Drawer.Popup>
        </Drawer.Viewport>
      </Drawer.Portal>
    </Drawer.Root>
  )
}

describe('Drawer public composition', () => {
  it('supports form entry inside the virtual keyboard provider without adding visible structure', async () => {
    const screen = await render(
      <Drawer.Root>
        <Drawer.VirtualKeyboardProvider>
          <Drawer.Trigger>Open conversation</Drawer.Trigger>
          <Drawer.Portal>
            <Drawer.Viewport>
              <Drawer.Popup>
                <Drawer.Title>Conversation</Drawer.Title>
                <Drawer.Content>
                  <input aria-label="Message" />
                </Drawer.Content>
                <Drawer.Close>Done</Drawer.Close>
              </Drawer.Popup>
            </Drawer.Viewport>
          </Drawer.Portal>
        </Drawer.VirtualKeyboardProvider>
      </Drawer.Root>
    )
    expect(screen.container.children).toHaveLength(1)
    await screen.getByRole('button', { name: 'Open conversation' }).click()
    await page.getByRole('textbox', { name: 'Message' }).fill('Project update')
    await expect
      .element(page.getByRole('textbox', { name: 'Message' }))
      .toHaveValue('Project update')
    await page.getByRole('button', { name: 'Done' }).click()
    await expect.element(page.getByRole('dialog')).not.toBeInTheDocument()
  })

  it('renders only requested parts in the caller-selected portal container', async () => {
    const container = document.createElement('section')
    document.body.append(container)
    const screen = await render(
      <Drawer.Root defaultOpen modal={false}>
        <Drawer.Portal container={container}>
          <Drawer.Popup initialFocus={true}>
            <Drawer.Title>Explicit conversation</Drawer.Title>
          </Drawer.Popup>
        </Drawer.Portal>
      </Drawer.Root>
    )
    const popup = page.getByRole('dialog').element()
    expect(popup.querySelector('button, svg, [data-slot]')).toBeNull()
    expect(popup.children).toHaveLength(1)
    expect(container.contains(popup)).toBe(true)
    expect(container.querySelectorAll('[data-base-ui-portal]')).toHaveLength(1)
    expect(container.querySelector('[data-open]:not([role=dialog])')).toBeNull()
    await screen.unmount()
    container.remove()
  })

  it('labels a modal, traps keyboard focus, closes on Escape and returns focus to its trigger', async () => {
    const changes: Drawer.Root.ChangeEventReason[] = []
    const screen = await render(
      <Conversation onOpenChange={(_, details) => changes.push(details.reason)} />
    )
    const trigger = screen.getByRole('button', { name: 'Open conversation' })
    await trigger.click()
    const popup = page.getByRole('dialog', { name: 'Conversation' })
    await expect.element(popup).toHaveAccessibleDescription('Discuss a project.')
    expect(screen.container.contains(popup.element())).toBe(false)
    await expect.element(page.getByRole('textbox')).toHaveFocus()
    await userEvent.tab({ shift: true })
    await expect.element(page.getByRole('button', { name: 'Done' })).toHaveFocus()
    await userEvent.tab()
    await expect.element(page.getByRole('textbox')).toHaveFocus()
    await userEvent.keyboard('{Escape}')
    await expect.element(popup).not.toBeInTheDocument()
    await expect.element(trigger).toHaveFocus()
    expect(changes).toEqual(['trigger-press', 'escape-key'])
  })

  it('dismisses on outside press unless the caller disables pointer dismissal', async () => {
    const screen = await render(<Conversation />)
    await screen.getByRole('button', { name: 'Open conversation' }).click()
    await page.getByTestId('backdrop').click({ position: { x: 5, y: 5 } })
    await expect.element(page.getByRole('dialog')).not.toBeInTheDocument()
    await screen.rerender(<Conversation disablePointerDismissal />)
    await screen.getByRole('button', { name: 'Open conversation' }).click()
    await page.getByTestId('backdrop').click({ position: { x: 5, y: 5 } })
    await expect.element(page.getByRole('dialog')).toBeVisible()
    await page.getByRole('button', { name: 'Done' }).click()
    await expect.element(page.getByRole('dialog')).not.toBeInTheDocument()
  })

  it('honors controlled state updates when opening and closing', async () => {
    function Controlled() {
      const [open, setOpen] = useState(false)
      return <Conversation open={open} onOpenChange={setOpen} />
    }
    await render(<Controlled />)
    const trigger = page.getByRole('button', { name: 'Open conversation' })
    await trigger.click()
    await expect.element(page.getByRole('dialog')).toBeVisible()
    await userEvent.keyboard('{Escape}')
    await expect.element(page.getByRole('dialog')).not.toBeInTheDocument()
    await trigger.click()
    await expect.element(page.getByRole('dialog')).toBeVisible()
    await page.getByRole('button', { name: 'Done' }).click()
    await expect.element(page.getByRole('dialog')).not.toBeInTheDocument()
  })

  it('cancels Escape through Root event details without controlled state masking dismissal', async () => {
    await render(
      <Conversation
        onOpenChange={(_, details) => {
          if (details.reason === 'escape-key') details.cancel()
        }}
      />
    )
    const trigger = page.getByRole('button', { name: 'Open conversation' })
    // The modal hides outside content from role queries while it remains open.
    const triggerElement = trigger.element()
    await trigger.click()
    await expect.element(page.getByRole('dialog')).toBeVisible()
    await userEvent.keyboard('{Escape}')
    await expect.element(triggerElement).toHaveAttribute('aria-expanded', 'true')
    await expect.element(page.getByRole('dialog')).toBeVisible()
    await page.getByRole('button', { name: 'Done' }).click()
    await expect.element(page.getByRole('dialog')).not.toBeInTheDocument()
    await expect.element(trigger).toHaveAttribute('aria-expanded', 'false')
  })

  it('lets a trigger cancel its own upstream handler without a cancelling Root', async () => {
    await render(
      <Drawer.Root>
        <Drawer.Trigger onClick={(event) => event.preventBaseUIHandler()}>
          Cancelled opener
        </Drawer.Trigger>
        <Drawer.Trigger>Working opener</Drawer.Trigger>
        <Drawer.Portal>
          <Drawer.Popup initialFocus={true}>
            <Drawer.Title>Independent cancellation</Drawer.Title>
            <Drawer.Close>Done</Drawer.Close>
          </Drawer.Popup>
        </Drawer.Portal>
      </Drawer.Root>
    )
    await page.getByRole('button', { name: 'Working opener' }).click()
    await expect.element(page.getByRole('dialog')).toBeVisible()
    await page.getByRole('button', { name: 'Done' }).click()
    await expect.element(page.getByRole('dialog')).not.toBeInTheDocument()
    await page.getByRole('button', { name: 'Cancelled opener' }).click()
    await expect.element(page.getByRole('dialog')).not.toBeInTheDocument()
  })

  it('preserves refs, both render forms and class/style callbacks on explicit parts', async () => {
    const popup = createRef<HTMLDivElement>()
    const backdrop = createRef<HTMLDivElement>()
    const viewport = createRef<HTMLDivElement>()
    const title = createRef<HTMLHeadingElement>()
    const description = createRef<HTMLParagraphElement>()
    const trigger = createRef<HTMLButtonElement>()
    const close = createRef<HTMLButtonElement>()
    const portal = createRef<HTMLDivElement>()
    await render(
      <Drawer.Root>
        <Drawer.Trigger
          ref={trigger}
          render={<button />}
          className={(state) => (state.open ? 'trigger-open' : 'trigger-closed')}
          style={(state) => ({ letterSpacing: state.open ? 2 : 1 })}
        >
          Callbacks
        </Drawer.Trigger>
        <Drawer.Portal ref={portal} className={() => 'portal-callback'}>
          <Drawer.Backdrop
            ref={backdrop}
            className={(state) => (state.open ? 'backdrop-callback' : undefined)}
            style={() => ({ opacity: 0.8 })}
            render={<div />}
          />
          <Drawer.Viewport
            ref={viewport}
            className={(state) => (state.open ? 'viewport-callback' : undefined)}
            style={() => ({ padding: 27 })}
          >
            <Drawer.Popup
              ref={popup}
              className={(state) => (state.open ? 'popup-callback' : undefined)}
              style={(state) => ({ padding: state.open ? 31 : 0 })}
              render={(props, state) => <div {...props} data-nested={String(state.nested)} />}
            >
              <Drawer.Title
                ref={title}
                render={<h3 />}
                className={() => 'title-callback'}
                style={() => ({ fontSize: 21 })}
              >
                Callbacks dialog
              </Drawer.Title>
              <Drawer.Description
                ref={description}
                className={() => 'description-callback'}
                style={() => ({ fontSize: 17 })}
              >
                Forwarded description
              </Drawer.Description>
              <Drawer.Close
                ref={close}
                className={(state) => (state.disabled ? undefined : 'close-callback')}
                style={() => ({ letterSpacing: 3 })}
              >
                Done
              </Drawer.Close>
            </Drawer.Popup>
          </Drawer.Viewport>
        </Drawer.Portal>
      </Drawer.Root>
    )
    await page.getByRole('button', { name: 'Callbacks', exact: true }).click()
    for (const [ref, name] of [
      [popup, 'popup'],
      [backdrop, 'backdrop'],
      [viewport, 'viewport'],
      [title, 'title'],
      [description, 'description']
    ] as const) {
      expect(ref.current?.classList.contains(`${name}-callback`)).toBe(true)
      expect(ref.current?.classList.length).toBeGreaterThan(1)
    }
    expect(popup.current?.parentElement).toBe(viewport.current)
    expect(portal.current?.contains(backdrop.current)).toBe(true)
    expect(popup.current?.getAttribute('data-nested')).toBe('false')
    expect(title.current?.tagName).toBe('H3')
    expect(getComputedStyle(popup.current!).padding).toBe('31px')
    expect(getComputedStyle(viewport.current!).padding).toBe('27px')
    expect(getComputedStyle(title.current!).fontSize).toBe('21px')
    expect(getComputedStyle(description.current!).fontSize).toBe('17px')
    expect(getComputedStyle(close.current!).letterSpacing).toBe('3px')
    expect(trigger.current?.className).toBe('trigger-open')
    expect(getComputedStyle(trigger.current!).letterSpacing).toBe('2px')
    expect(popup.current?.querySelector('[data-slot], svg')).toBeNull()
  })

  it('connects detached payload triggers and imperative handle/actions without losing lifecycle policy', async () => {
    const handle = Drawer.createHandle<{ project: string }>()
    const actions = createRef<Drawer.Root.Actions>()
    const completed: boolean[] = []
    await render(
      <>
        <Drawer.Trigger handle={handle} payload={{ project: 'Atlas' }}>
          Inspect Atlas
        </Drawer.Trigger>
        <Drawer.Root
          handle={handle}
          actionsRef={actions}
          onOpenChange={(open, details) => {
            if (!open) details.preventUnmountOnClose()
          }}
          onOpenChangeComplete={(open) => completed.push(open)}
        >
          {({ payload }) => (
            <Drawer.Portal>
              <Drawer.Popup initialFocus={true}>
                <Drawer.Title>{payload?.project}</Drawer.Title>
                <Drawer.Close>Done</Drawer.Close>
              </Drawer.Popup>
            </Drawer.Portal>
          )}
        </Drawer.Root>
      </>
    )
    await page.getByRole('button', { name: 'Inspect Atlas' }).click()
    await expect.element(page.getByRole('dialog', { name: 'Atlas' })).toBeVisible()
    expect(handle.isOpen).toBe(true)
    await expect.poll(() => completed.includes(true)).toBe(true)
    actions.current?.close()
    await expect.poll(() => handle.isOpen).toBe(false)
    expect(document.querySelector('[role=dialog]')).toBeInTheDocument()
    actions.current?.unmount()
    await expect.poll(() => document.querySelector('[role=dialog]')).toBeNull()
    await expect.poll(() => completed.includes(false)).toBe(true)
  })

  it('honors preventUnmountOnClose independently of actionsRef and preserves the draft on reopen', async () => {
    await render(
      <Drawer.Root
        onOpenChange={(open, details) => {
          if (!open) details.preventUnmountOnClose()
        }}
      >
        <Drawer.Trigger>Open retained lifecycle</Drawer.Trigger>
        <Drawer.Portal>
          <Drawer.Viewport>
            <Drawer.Popup data-testid="prevented-unmount">
              <Drawer.Title>Retained lifecycle</Drawer.Title>
              <input aria-label="Lifecycle draft" />
              <Drawer.Close>Close retained lifecycle</Drawer.Close>
            </Drawer.Popup>
          </Drawer.Viewport>
        </Drawer.Portal>
      </Drawer.Root>
    )
    await page.getByRole('button', { name: 'Open retained lifecycle' }).click()
    await page.getByRole('textbox', { name: 'Lifecycle draft' }).fill('Kept without actions')
    await page.getByRole('button', { name: 'Close retained lifecycle' }).click()
    await expect.element(page.getByTestId('prevented-unmount')).toHaveAttribute('data-closed', '')
    expect(page.getByTestId('prevented-unmount').element()).toBeInTheDocument()
    await page.getByRole('button', { name: 'Open retained lifecycle' }).click()
    await expect
      .element(page.getByRole('textbox', { name: 'Lifecycle draft' }))
      .toHaveValue('Kept without actions')
  })

  it('opens with an imperative payload when no detached trigger is registered', async () => {
    const handle = new Drawer.Handle<{ project: string }>()
    await render(
      <Drawer.Root handle={handle}>
        {({ payload }) => (
          <Drawer.Portal>
            <Drawer.Popup initialFocus={true}>
              <Drawer.Title>{payload?.project}</Drawer.Title>
              <Drawer.Close>Done</Drawer.Close>
            </Drawer.Popup>
          </Drawer.Portal>
        )}
      </Drawer.Root>
    )
    handle.openWithPayload({ project: 'Orion' })
    await expect.element(page.getByRole('dialog', { name: 'Orion' })).toBeVisible()
    handle.close()
    await expect.element(page.getByRole('dialog')).not.toBeInTheDocument()
  })

  it.each([
    [false, false],
    [true, false],
    [false, true],
    [true, true]
  ])(
    'keeps focus targets and mounted content with Viewport=%s and dark=%s',
    async (withViewport, dark) => {
      document.documentElement.classList.toggle('dark', dark)
      const input = createRef<HTMLInputElement>()
      const final = createRef<HTMLButtonElement>()
      const content = (
        <Drawer.Popup initialFocus={input} finalFocus={final} data-testid="kept-popup">
          <Drawer.Title>Retained dialog</Drawer.Title>
          <button>First action</button>
          <input ref={input} aria-label="Chosen field" />
          <Drawer.Close>Done</Drawer.Close>
        </Drawer.Popup>
      )
      await render(
        <>
          <button ref={final}>Return here</button>
          <Drawer.Root>
            <Drawer.Trigger disabled>Unavailable</Drawer.Trigger>
            <Drawer.Trigger>Open retained dialog</Drawer.Trigger>
            <Drawer.Portal keepMounted>
              {withViewport ? (
                <Drawer.Viewport data-testid="kept-viewport">{content}</Drawer.Viewport>
              ) : (
                content
              )}
            </Drawer.Portal>
          </Drawer.Root>
        </>
      )
      await expect.element(page.getByTestId('kept-popup')).not.toBeVisible()
      if (withViewport) await expect.element(page.getByTestId('kept-viewport')).not.toBeVisible()
      await expect.element(page.getByRole('button', { name: 'Unavailable' })).toBeDisabled()
      await page.getByRole('button', { name: 'Open retained dialog' }).click()
      await expect.element(page.getByRole('textbox', { name: 'Chosen field' })).toHaveFocus()
      await page.getByRole('textbox', { name: 'Chosen field' }).fill('Retained')
      await page.getByRole('button', { name: 'Done' }).click()
      await expect.element(page.getByRole('button', { name: 'Return here' })).toHaveFocus()
      await expect.element(page.getByTestId('kept-popup')).not.toBeVisible()
      if (withViewport) await expect.element(page.getByTestId('kept-viewport')).not.toBeVisible()
      expect(input.current?.value).toBe('Retained')
      await page.getByRole('button', { name: 'Open retained dialog' }).click()
      await expect
        .element(page.getByRole('textbox', { name: 'Chosen field' }))
        .toHaveValue('Retained')
      await page.getByRole('button', { name: 'Done' }).click()
    }
  )

  it('allows outside interaction for a nonmodal dialog and forwards its dismissal', async () => {
    let outsideActivations = 0
    await render(
      <>
        <button onClick={() => outsideActivations++}>Outside action</button>
        <Drawer.Root defaultOpen modal={false}>
          <Drawer.Portal>
            <Drawer.Viewport>
              <Drawer.Popup initialFocus={false}>
                <Drawer.Title>Nonmodal conversation</Drawer.Title>
                <Drawer.Close>Done</Drawer.Close>
              </Drawer.Popup>
            </Drawer.Viewport>
          </Drawer.Portal>
        </Drawer.Root>
      </>
    )
    await expect.element(page.getByRole('dialog')).toBeVisible()
    await page.getByRole('button', { name: 'Outside action' }).click()
    expect(outsideActivations).toBe(1)
    await expect.element(page.getByRole('dialog')).not.toBeInTheDocument()
  })

  it('keeps nested dialogs independently labelled and closes only the topmost dialog', async () => {
    await render(
      <Drawer.Root>
        <Drawer.Trigger>Open parent</Drawer.Trigger>
        <Drawer.Portal>
          <Drawer.Backdrop />
          <Drawer.Popup initialFocus={true}>
            <Drawer.Title>Parent</Drawer.Title>
            <Drawer.Root>
              <Drawer.Trigger>Open child</Drawer.Trigger>
              <Drawer.Portal>
                <Drawer.Backdrop forceRender />
                <Drawer.Popup initialFocus={true}>
                  <Drawer.Title>Child</Drawer.Title>
                  <Drawer.Close>Close child</Drawer.Close>
                </Drawer.Popup>
              </Drawer.Portal>
            </Drawer.Root>
            <Drawer.Close>Close parent</Drawer.Close>
          </Drawer.Popup>
        </Drawer.Portal>
      </Drawer.Root>
    )
    await page.getByRole('button', { name: 'Open parent' }).click()
    await page.getByRole('button', { name: 'Open child' }).click()
    await expect.element(page.getByRole('dialog', { name: 'Child' })).toBeVisible()
    await userEvent.keyboard('{Escape}')
    await expect.element(page.getByRole('dialog', { name: 'Child' })).not.toBeInTheDocument()
    await expect.element(page.getByRole('dialog', { name: 'Parent' })).toBeVisible()
    await expect.element(page.getByRole('button', { name: 'Open child' })).toHaveFocus()
    await userEvent.keyboard('{Escape}')
    await expect.element(page.getByRole('dialog')).not.toBeInTheDocument()
    await expect.element(page.getByRole('button', { name: 'Open parent' })).toHaveFocus()
  })

  for (const dark of [false, true]) {
    it(`allows earlier CSS, inline and scoped tokens across portals in ${dark ? 'dark' : 'light'} theme`, async () => {
      document.documentElement.classList.toggle('dark', dark)
      const popup = createRef<HTMLDivElement>()
      const screen = await render(
        <Drawer.Root defaultOpen>
          <Drawer.Portal style={{ '--muted-foreground': 'rgb(100, 20, 30)' } as CSSProperties}>
            <Drawer.Backdrop className="consumer-drawer-backdrop" data-testid="styled-backdrop" />
            <Drawer.Viewport className="consumer-drawer-viewport" data-testid="styled-viewport">
              <Drawer.Popup
                ref={popup}
                className="consumer-drawer-popup"
                style={{ borderRadius: 9 }}
              >
                <Drawer.Title className="consumer-drawer-title">Overrides</Drawer.Title>
                <Drawer.Description>Scoped token</Drawer.Description>
                <Drawer.Description className="consumer-drawer-description">
                  CSS override
                </Drawer.Description>
                <Drawer.Close>Done</Drawer.Close>
              </Drawer.Popup>
            </Drawer.Viewport>
          </Drawer.Portal>
        </Drawer.Root>
      )
      expect(getComputedStyle(popup.current!).padding).toBe('32px')
      expect(getComputedStyle(popup.current!).backgroundColor).toBe('rgb(12, 34, 56)')
      expect(getComputedStyle(popup.current!).borderRadius).toBe('9px')
      expect(getComputedStyle(page.getByRole('heading').element()).fontSize).toBe('22px')
      expect(getComputedStyle(page.getByText('Scoped token').element()).color).toBe(
        'rgb(100, 20, 30)'
      )
      expect(getComputedStyle(page.getByText('CSS override').element()).color).toBe(
        'rgb(170, 180, 190)'
      )
      expect(getComputedStyle(page.getByTestId('styled-viewport').element()).padding).toBe('40px')
      expect(getComputedStyle(page.getByTestId('styled-backdrop').element()).backgroundColor).toBe(
        'rgba(10, 20, 30, 0.4)'
      )
      await screen.unmount()
      document.documentElement.classList.remove('dark')
    })
  }
})

describe('Drawer-specific composition', () => {
  it('reports Provider activity without adding nodes and preserves Content refs, rendering, callbacks and native hidden', async () => {
    const content = createRef<HTMLDivElement>()
    const indent = createRef<HTMLDivElement>()
    const background = createRef<HTMLDivElement>()
    const screen = await render(
      <Drawer.Provider>
        <Drawer.IndentBackground ref={background} />
        <Drawer.Indent ref={indent}>
          <Drawer.Root>
            <Drawer.Trigger>Open provider drawer</Drawer.Trigger>
            <Drawer.Portal keepMounted>
              <Drawer.Backdrop />
              <Drawer.Viewport>
                <Drawer.Popup>
                  <Drawer.Title>Provider drawer</Drawer.Title>
                  <Drawer.Content
                    ref={content}
                    className={() => 'consumer-drawer-content'}
                    style={() => ({ letterSpacing: 2 })}
                    render={(props) => <section {...props} />}
                  >
                    <input aria-label="Persistent draft" />
                  </Drawer.Content>
                  <Drawer.Content hidden data-testid="hidden-content">
                    Hidden content
                  </Drawer.Content>
                  <Drawer.Close>Close provider drawer</Drawer.Close>
                </Drawer.Popup>
              </Drawer.Viewport>
            </Drawer.Portal>
          </Drawer.Root>
        </Drawer.Indent>
      </Drawer.Provider>
    )
    expect(screen.container.children).toHaveLength(2)
    expect(indent.current?.hasAttribute('data-active')).toBe(false)
    for (let cycle = 0; cycle < 2; cycle++) {
      await page.getByRole('button', { name: 'Open provider drawer' }).click()
      await expect.poll(() => indent.current?.hasAttribute('data-active')).toBe(true)
      expect(background.current?.hasAttribute('data-active')).toBe(true)
      expect(content.current?.tagName).toBe('SECTION')
      expect(getComputedStyle(content.current!).padding).toBe('19px')
      expect(getComputedStyle(content.current!).letterSpacing).toBe('2px')
      expect(content.current?.classList.length).toBeGreaterThan(1)
      await expect.element(page.getByTestId('hidden-content')).not.toBeVisible()
      await page.getByRole('textbox', { name: 'Persistent draft' }).fill('Retained draft')
      await page.getByRole('button', { name: 'Close provider drawer' }).click()
      await expect.poll(() => indent.current?.hasAttribute('data-active')).toBe(false)
      await expect.element(page.getByRole('dialog')).not.toBeInTheDocument()
    }
  })

  it.each([false, 'trap-focus'] as const)(
    'allows actual outside pointer interaction in modal=%s without a visible Backdrop',
    async (modal) => {
      let activations = 0
      await render(
        <>
          <button onClick={() => activations++}>Outside viewport action</button>
          <Drawer.Root defaultOpen modal={modal} disablePointerDismissal>
            <Drawer.Portal>
              <Drawer.Viewport>
                <Drawer.Popup style={{ height: 150 }}>
                  <Drawer.Title>Pointer layers</Drawer.Title>
                  <Drawer.Close>Close layers</Drawer.Close>
                </Drawer.Popup>
              </Drawer.Viewport>
            </Drawer.Portal>
          </Drawer.Root>
        </>
      )
      // trap-focus hides outside accessibility nodes, but permits pointer events.
      const outside = Array.from(document.querySelectorAll('button')).find(
        (button) => button.textContent === 'Outside viewport action'
      )!
      await userEvent.click(outside)
      expect(activations).toBe(1)
      await expect.element(page.getByRole('dialog')).toBeVisible()
      await page.getByRole('button', { name: 'Close layers' }).click()
      await expect.element(page.getByRole('dialog')).not.toBeInTheDocument()
    }
  )
})
