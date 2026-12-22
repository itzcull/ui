import '../../../fixtures/consumer/src/dialog-consumer.css'
import { createRef, useState, type CSSProperties } from 'react'
import { page, userEvent } from 'vitest/browser'
import { render } from 'vitest-browser-react'
import { Dialog } from '@cullenlabs/ui/dialog'
import '@cullenlabs/ui/styles.css'

// Public composition is the consumer boundary: real Base UI and browser CSS establish
// DOM ownership, accessibility, interaction and override behavior without SDK mocks.
function Conversation(props: Dialog.Root.Props) {
  return (
    <Dialog.Root {...props}>
      <Dialog.Trigger>Open conversation</Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Backdrop data-testid="backdrop" />
        <Dialog.Popup>
          <Dialog.Title>Conversation</Dialog.Title>
          <Dialog.Description>Discuss a project.</Dialog.Description>
          <input aria-label="Message" />
          <Dialog.Close>Done</Dialog.Close>
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  )
}

describe('Dialog public composition', () => {
  it('renders only requested parts in the caller-selected portal container', async () => {
    const container = document.createElement('section')
    document.body.append(container)
    const screen = await render(
      <Dialog.Root defaultOpen modal={false}>
        <Dialog.Portal container={container}>
          <Dialog.Popup>
            <Dialog.Title>Explicit conversation</Dialog.Title>
          </Dialog.Popup>
        </Dialog.Portal>
      </Dialog.Root>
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
    const changes: Dialog.Root.ChangeEventReason[] = []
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
      <Dialog.Root>
        <Dialog.Trigger onClick={(event) => event.preventBaseUIHandler()}>
          Cancelled opener
        </Dialog.Trigger>
        <Dialog.Trigger>Working opener</Dialog.Trigger>
        <Dialog.Portal>
          <Dialog.Popup>
            <Dialog.Title>Independent cancellation</Dialog.Title>
            <Dialog.Close>Done</Dialog.Close>
          </Dialog.Popup>
        </Dialog.Portal>
      </Dialog.Root>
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
      <Dialog.Root>
        <Dialog.Trigger
          ref={trigger}
          render={<button />}
          className={(state) => (state.open ? 'trigger-open' : 'trigger-closed')}
          style={(state) => ({ letterSpacing: state.open ? 2 : 1 })}
        >
          Callbacks
        </Dialog.Trigger>
        <Dialog.Portal ref={portal} className={() => 'portal-callback'}>
          <Dialog.Backdrop
            ref={backdrop}
            className={(state) => (state.open ? 'backdrop-callback' : undefined)}
            style={() => ({ opacity: 0.8 })}
            render={<div />}
          />
          <Dialog.Viewport
            ref={viewport}
            className={(state) => (state.open ? 'viewport-callback' : undefined)}
            style={() => ({ padding: 27 })}
          >
            <Dialog.Popup
              ref={popup}
              className={(state) => (state.open ? 'popup-callback' : undefined)}
              style={(state) => ({ padding: state.open ? 31 : 0 })}
              render={(props, state) => <div {...props} data-nested={String(state.nested)} />}
            >
              <Dialog.Title
                ref={title}
                render={<h3 />}
                className={() => 'title-callback'}
                style={() => ({ fontSize: 21 })}
              >
                Callbacks dialog
              </Dialog.Title>
              <Dialog.Description
                ref={description}
                className={() => 'description-callback'}
                style={() => ({ fontSize: 17 })}
              >
                Forwarded description
              </Dialog.Description>
              <Dialog.Close
                ref={close}
                className={(state) => (state.disabled ? undefined : 'close-callback')}
                style={() => ({ letterSpacing: 3 })}
              >
                Done
              </Dialog.Close>
            </Dialog.Popup>
          </Dialog.Viewport>
        </Dialog.Portal>
      </Dialog.Root>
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
    const handle = Dialog.createHandle<{ project: string }>()
    const actions = createRef<Dialog.Root.Actions>()
    const completed: boolean[] = []
    await render(
      <>
        <Dialog.Trigger handle={handle} payload={{ project: 'Atlas' }}>
          Inspect Atlas
        </Dialog.Trigger>
        <Dialog.Root
          handle={handle}
          actionsRef={actions}
          onOpenChange={(open, details) => {
            if (!open) details.preventUnmountOnClose()
          }}
          onOpenChangeComplete={(open) => completed.push(open)}
        >
          {({ payload }) => (
            <Dialog.Portal>
              <Dialog.Popup>
                <Dialog.Title>{payload?.project}</Dialog.Title>
                <Dialog.Close>Done</Dialog.Close>
              </Dialog.Popup>
            </Dialog.Portal>
          )}
        </Dialog.Root>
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

  it('opens with an imperative payload when no detached trigger is registered', async () => {
    const handle = new Dialog.Handle<{ project: string }>()
    await render(
      <Dialog.Root handle={handle}>
        {({ payload }) => (
          <Dialog.Portal>
            <Dialog.Popup>
              <Dialog.Title>{payload?.project}</Dialog.Title>
              <Dialog.Close>Done</Dialog.Close>
            </Dialog.Popup>
          </Dialog.Portal>
        )}
      </Dialog.Root>
    )
    handle.openWithPayload({ project: 'Orion' })
    await expect.element(page.getByRole('dialog', { name: 'Orion' })).toBeVisible()
    handle.close()
    await expect.element(page.getByRole('dialog')).not.toBeInTheDocument()
  })

  it.each([false, true])(
    'keeps focus targets and mounted content with Viewport=%s',
    async (withViewport) => {
      const input = createRef<HTMLInputElement>()
      const final = createRef<HTMLButtonElement>()
      const content = (
        <Dialog.Popup initialFocus={input} finalFocus={final} data-testid="kept-popup">
          <Dialog.Title>Retained dialog</Dialog.Title>
          <button>First action</button>
          <input ref={input} aria-label="Chosen field" />
          <Dialog.Close>Done</Dialog.Close>
        </Dialog.Popup>
      )
      await render(
        <>
          <button ref={final}>Return here</button>
          <Dialog.Root>
            <Dialog.Trigger disabled>Unavailable</Dialog.Trigger>
            <Dialog.Trigger>Open retained dialog</Dialog.Trigger>
            <Dialog.Portal keepMounted>
              {withViewport ? (
                <Dialog.Viewport data-testid="kept-viewport">{content}</Dialog.Viewport>
              ) : (
                content
              )}
            </Dialog.Portal>
          </Dialog.Root>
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
        <Dialog.Root defaultOpen modal={false}>
          <Dialog.Portal>
            <Dialog.Popup initialFocus={false}>
              <Dialog.Title>Nonmodal conversation</Dialog.Title>
              <Dialog.Close>Done</Dialog.Close>
            </Dialog.Popup>
          </Dialog.Portal>
        </Dialog.Root>
      </>
    )
    await expect.element(page.getByRole('dialog')).toBeVisible()
    await page.getByRole('button', { name: 'Outside action' }).click()
    expect(outsideActivations).toBe(1)
    await expect.element(page.getByRole('dialog')).not.toBeInTheDocument()
  })

  it('keeps nested dialogs independently labelled and closes only the topmost dialog', async () => {
    await render(
      <Dialog.Root>
        <Dialog.Trigger>Open parent</Dialog.Trigger>
        <Dialog.Portal>
          <Dialog.Backdrop />
          <Dialog.Popup>
            <Dialog.Title>Parent</Dialog.Title>
            <Dialog.Root>
              <Dialog.Trigger>Open child</Dialog.Trigger>
              <Dialog.Portal>
                <Dialog.Backdrop forceRender />
                <Dialog.Popup>
                  <Dialog.Title>Child</Dialog.Title>
                  <Dialog.Close>Close child</Dialog.Close>
                </Dialog.Popup>
              </Dialog.Portal>
            </Dialog.Root>
            <Dialog.Close>Close parent</Dialog.Close>
          </Dialog.Popup>
        </Dialog.Portal>
      </Dialog.Root>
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
        <Dialog.Root defaultOpen>
          <Dialog.Portal style={{ '--muted-foreground': 'rgb(100, 20, 30)' } as CSSProperties}>
            <Dialog.Backdrop className="consumer-dialog-backdrop" data-testid="styled-backdrop" />
            <Dialog.Viewport className="consumer-dialog-viewport" data-testid="styled-viewport">
              <Dialog.Popup
                ref={popup}
                className="consumer-dialog-popup"
                style={{ borderRadius: 9 }}
              >
                <Dialog.Title className="consumer-dialog-title">Overrides</Dialog.Title>
                <Dialog.Description>Scoped token</Dialog.Description>
                <Dialog.Description className="consumer-dialog-description">
                  CSS override
                </Dialog.Description>
                <Dialog.Close>Done</Dialog.Close>
              </Dialog.Popup>
            </Dialog.Viewport>
          </Dialog.Portal>
        </Dialog.Root>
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
