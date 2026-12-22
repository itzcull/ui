import '../../../fixtures/consumer/src/alert-dialog-consumer.css'
import { createRef, useState, type CSSProperties } from 'react'
import { page, userEvent } from 'vitest/browser'
import { render } from 'vitest-browser-react'
import { AlertDialog } from '@cullenlabs/ui/alert-dialog'
import '@cullenlabs/ui/styles.css'

// Public composition is the consumer boundary: real Base UI and browser CSS establish
// DOM ownership, accessibility, interaction and override behavior without SDK mocks.
function Conversation(props: AlertDialog.Root.Props) {
  return (
    <AlertDialog.Root {...props}>
      <AlertDialog.Trigger>Open conversation</AlertDialog.Trigger>
      <AlertDialog.Portal>
        <AlertDialog.Backdrop data-testid="backdrop" />
        <AlertDialog.Popup>
          <AlertDialog.Title>Conversation</AlertDialog.Title>
          <AlertDialog.Description>Discuss a project.</AlertDialog.Description>
          <input aria-label="Message" />
          <AlertDialog.Close>Done</AlertDialog.Close>
        </AlertDialog.Popup>
      </AlertDialog.Portal>
    </AlertDialog.Root>
  )
}

describe('AlertDialog public composition', () => {
  it('renders only requested parts in the caller-selected portal container', async () => {
    const container = document.createElement('section')
    document.body.append(container)
    const screen = await render(
      <AlertDialog.Root defaultOpen>
        <AlertDialog.Portal container={container}>
          <AlertDialog.Popup>
            <AlertDialog.Title>Explicit conversation</AlertDialog.Title>
          </AlertDialog.Popup>
        </AlertDialog.Portal>
      </AlertDialog.Root>
    )
    const popup = page.getByRole('alertdialog').element()
    expect(popup.querySelector('button, svg, [data-slot]')).toBeNull()
    expect(popup.children).toHaveLength(1)
    expect(container.contains(popup)).toBe(true)
    expect(container.querySelectorAll('[data-base-ui-portal]')).toHaveLength(1)
    await screen.unmount()
    container.remove()
  })

  it('labels a modal, traps keyboard focus, closes on Escape and returns focus to its trigger', async () => {
    const changes: AlertDialog.Root.ChangeEventReason[] = []
    const screen = await render(
      <Conversation onOpenChange={(_, details) => changes.push(details.reason)} />
    )
    const trigger = screen.getByRole('button', { name: 'Open conversation' })
    await trigger.click()
    const popup = page.getByRole('alertdialog', { name: 'Conversation' })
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

  it('blocks outside interaction and pointer dismissal without a consumer policy', async () => {
    let outsideActivations = 0
    await render(
      <>
        <button onClick={() => outsideActivations++}>Outside action</button>
        <Conversation />
      </>
    )
    const outside = page.getByRole('button', { name: 'Outside action' }).element()
    const trigger = page.getByRole('button', { name: 'Open conversation' }).element()
    await page.getByRole('button', { name: 'Open conversation' }).click()
    await page.getByTestId('backdrop').click({ position: { x: 5, y: 5 } })
    await expect.element(trigger).toHaveAttribute('aria-expanded', 'true')
    await expect.element(page.getByRole('alertdialog')).toBeVisible()
    expect(outsideActivations).toBe(0)
    expect(outside.closest('[aria-hidden="true"], [inert]')).not.toBeNull()
    await page.getByRole('button', { name: 'Done' }).click()
    await page.getByRole('button', { name: 'Outside action' }).click()
    expect(outsideActivations).toBe(1)
  })

  it('honors controlled state updates when opening and closing', async () => {
    function Controlled() {
      const [open, setOpen] = useState(false)
      return <Conversation open={open} onOpenChange={setOpen} />
    }
    await render(<Controlled />)
    const trigger = page.getByRole('button', { name: 'Open conversation' })
    await trigger.click()
    await expect.element(page.getByRole('alertdialog')).toBeVisible()
    await userEvent.keyboard('{Escape}')
    await expect.element(page.getByRole('alertdialog')).not.toBeInTheDocument()
    await trigger.click()
    await expect.element(page.getByRole('alertdialog')).toBeVisible()
    await page.getByRole('button', { name: 'Done' }).click()
    await expect.element(page.getByRole('alertdialog')).not.toBeInTheDocument()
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
    await expect.element(page.getByRole('alertdialog')).toBeVisible()
    await userEvent.keyboard('{Escape}')
    await expect.element(triggerElement).toHaveAttribute('aria-expanded', 'true')
    await expect.element(page.getByRole('alertdialog')).toBeVisible()
    await page.getByRole('button', { name: 'Done' }).click()
    await expect.element(page.getByRole('alertdialog')).not.toBeInTheDocument()
    await expect.element(trigger).toHaveAttribute('aria-expanded', 'false')
  })

  it('lets a trigger cancel its own upstream handler without a cancelling Root', async () => {
    await render(
      <AlertDialog.Root>
        <AlertDialog.Trigger onClick={(event) => event.preventBaseUIHandler()}>
          Cancelled opener
        </AlertDialog.Trigger>
        <AlertDialog.Trigger>Working opener</AlertDialog.Trigger>
        <AlertDialog.Portal>
          <AlertDialog.Popup>
            <AlertDialog.Title>Independent cancellation</AlertDialog.Title>
            <AlertDialog.Close>Done</AlertDialog.Close>
          </AlertDialog.Popup>
        </AlertDialog.Portal>
      </AlertDialog.Root>
    )
    await page.getByRole('button', { name: 'Working opener' }).click()
    await expect.element(page.getByRole('alertdialog')).toBeVisible()
    await page.getByRole('button', { name: 'Done' }).click()
    await expect.element(page.getByRole('alertdialog')).not.toBeInTheDocument()
    await page.getByRole('button', { name: 'Cancelled opener' }).click()
    await expect.element(page.getByRole('alertdialog')).not.toBeInTheDocument()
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
      <AlertDialog.Root>
        <AlertDialog.Trigger
          ref={trigger}
          render={<button />}
          className={(state) => (state.open ? 'trigger-open' : 'trigger-closed')}
          style={(state) => ({ letterSpacing: state.open ? 2 : 1 })}
        >
          Callbacks
        </AlertDialog.Trigger>
        <AlertDialog.Portal ref={portal} className={() => 'portal-callback'}>
          <AlertDialog.Backdrop
            ref={backdrop}
            className={(state) => (state.open ? 'backdrop-callback' : undefined)}
            style={() => ({ opacity: 0.8 })}
            render={<div />}
          />
          <AlertDialog.Viewport
            ref={viewport}
            className={(state) => (state.open ? 'viewport-callback' : undefined)}
            style={() => ({ padding: 27 })}
          >
            <AlertDialog.Popup
              ref={popup}
              className={(state) => (state.open ? 'popup-callback' : undefined)}
              style={(state) => ({ padding: state.open ? 31 : 0 })}
              render={(props, state) => <div {...props} data-nested={String(state.nested)} />}
            >
              <AlertDialog.Title
                ref={title}
                render={<h3 />}
                className={() => 'title-callback'}
                style={() => ({ fontSize: 21 })}
              >
                Callbacks dialog
              </AlertDialog.Title>
              <AlertDialog.Description
                ref={description}
                className={() => 'description-callback'}
                style={() => ({ fontSize: 17 })}
              >
                Forwarded description
              </AlertDialog.Description>
              <AlertDialog.Close
                ref={close}
                className={(state) => (state.disabled ? undefined : 'close-callback')}
                style={() => ({ letterSpacing: 3 })}
              >
                Done
              </AlertDialog.Close>
            </AlertDialog.Popup>
          </AlertDialog.Viewport>
        </AlertDialog.Portal>
      </AlertDialog.Root>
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
    const handle = AlertDialog.createHandle<{ project: string }>()
    const actions = createRef<AlertDialog.Root.Actions>()
    const completed: boolean[] = []
    await render(
      <>
        <AlertDialog.Trigger handle={handle} payload={{ project: 'Atlas' }}>
          Inspect Atlas
        </AlertDialog.Trigger>
        <AlertDialog.Root
          handle={handle}
          actionsRef={actions}
          onOpenChange={(open, details) => {
            if (!open) details.preventUnmountOnClose()
          }}
          onOpenChangeComplete={(open) => completed.push(open)}
        >
          {({ payload }) => (
            <AlertDialog.Portal>
              <AlertDialog.Popup>
                <AlertDialog.Title>{payload?.project}</AlertDialog.Title>
                <AlertDialog.Close>Done</AlertDialog.Close>
              </AlertDialog.Popup>
            </AlertDialog.Portal>
          )}
        </AlertDialog.Root>
      </>
    )
    await page.getByRole('button', { name: 'Inspect Atlas' }).click()
    await expect.element(page.getByRole('alertdialog', { name: 'Atlas' })).toBeVisible()
    expect(handle.isOpen).toBe(true)
    await expect.poll(() => completed.includes(true)).toBe(true)
    actions.current?.close()
    await expect.poll(() => handle.isOpen).toBe(false)
    expect(document.querySelector('[role=alertdialog]')).toBeInTheDocument()
    actions.current?.unmount()
    await expect.poll(() => document.querySelector('[role=alertdialog]')).toBeNull()
    await expect.poll(() => completed.includes(false)).toBe(true)
  })

  it('opens with an imperative payload when no detached trigger is registered', async () => {
    const handle = AlertDialog.createHandle<{ project: string }>()
    await render(
      <AlertDialog.Root handle={handle}>
        {({ payload }) => (
          <AlertDialog.Portal>
            <AlertDialog.Popup>
              <AlertDialog.Title>{payload?.project}</AlertDialog.Title>
              <AlertDialog.Close>Done</AlertDialog.Close>
            </AlertDialog.Popup>
          </AlertDialog.Portal>
        )}
      </AlertDialog.Root>
    )
    handle.openWithPayload({ project: 'Orion' })
    await expect.element(page.getByRole('alertdialog', { name: 'Orion' })).toBeVisible()
    handle.close()
    await expect.element(page.getByRole('alertdialog')).not.toBeInTheDocument()
  })

  it.each([false, true])(
    'keeps focus targets and mounted content with Viewport=%s',
    async (withViewport) => {
      const input = createRef<HTMLInputElement>()
      const final = createRef<HTMLButtonElement>()
      const content = (
        <AlertDialog.Popup initialFocus={input} finalFocus={final} data-testid="kept-popup">
          <AlertDialog.Title>Retained dialog</AlertDialog.Title>
          <button>First action</button>
          <input ref={input} aria-label="Chosen field" />
          <AlertDialog.Close>Done</AlertDialog.Close>
        </AlertDialog.Popup>
      )
      await render(
        <>
          <button ref={final}>Return here</button>
          <AlertDialog.Root>
            <AlertDialog.Trigger disabled>Unavailable</AlertDialog.Trigger>
            <AlertDialog.Trigger>Open retained dialog</AlertDialog.Trigger>
            <AlertDialog.Portal keepMounted>
              {withViewport ? (
                <AlertDialog.Viewport data-testid="kept-viewport">{content}</AlertDialog.Viewport>
              ) : (
                content
              )}
            </AlertDialog.Portal>
          </AlertDialog.Root>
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

  it('keeps nested dialogs independently labelled and closes only the topmost dialog', async () => {
    await render(
      <AlertDialog.Root>
        <AlertDialog.Trigger>Open parent</AlertDialog.Trigger>
        <AlertDialog.Portal>
          <AlertDialog.Backdrop />
          <AlertDialog.Popup>
            <AlertDialog.Title>Parent</AlertDialog.Title>
            <AlertDialog.Root>
              <AlertDialog.Trigger>Open child</AlertDialog.Trigger>
              <AlertDialog.Portal>
                <AlertDialog.Backdrop forceRender />
                <AlertDialog.Popup>
                  <AlertDialog.Title>Child</AlertDialog.Title>
                  <AlertDialog.Close>Close child</AlertDialog.Close>
                </AlertDialog.Popup>
              </AlertDialog.Portal>
            </AlertDialog.Root>
            <AlertDialog.Close>Close parent</AlertDialog.Close>
          </AlertDialog.Popup>
        </AlertDialog.Portal>
      </AlertDialog.Root>
    )
    await page.getByRole('button', { name: 'Open parent' }).click()
    await page.getByRole('button', { name: 'Open child' }).click()
    await expect.element(page.getByRole('alertdialog', { name: 'Child' })).toBeVisible()
    await userEvent.keyboard('{Escape}')
    await expect.element(page.getByRole('alertdialog', { name: 'Child' })).not.toBeInTheDocument()
    await expect.element(page.getByRole('alertdialog', { name: 'Parent' })).toBeVisible()
    await expect.element(page.getByRole('button', { name: 'Open child' })).toHaveFocus()
    await userEvent.keyboard('{Escape}')
    await expect.element(page.getByRole('alertdialog')).not.toBeInTheDocument()
    await expect.element(page.getByRole('button', { name: 'Open parent' })).toHaveFocus()
  })

  it('inherits live Root sizing across a portal while nested Roots reset independently', async () => {
    function SizedConfirmation() {
      const [size, setSize] = useState<AlertDialog.Root.Props['size']>('sm')
      return (
        <AlertDialog.Root size={size}>
          <AlertDialog.Trigger>Open sized confirmation</AlertDialog.Trigger>
          <AlertDialog.Portal>
            <AlertDialog.Popup data-testid="sized-parent">
              <AlertDialog.Title>Sized parent</AlertDialog.Title>
              <button onClick={() => setSize(size === 'sm' ? undefined : 'sm')}>Toggle size</button>
              <AlertDialog.Root>
                <AlertDialog.Trigger>Open child</AlertDialog.Trigger>
                <AlertDialog.Portal>
                  <AlertDialog.Popup data-testid="sized-child">
                    <AlertDialog.Title>Default child</AlertDialog.Title>
                    <AlertDialog.Close>Cancel child</AlertDialog.Close>
                  </AlertDialog.Popup>
                </AlertDialog.Portal>
              </AlertDialog.Root>
              <AlertDialog.Close>Cancel parent</AlertDialog.Close>
            </AlertDialog.Popup>
          </AlertDialog.Portal>
        </AlertDialog.Root>
      )
    }
    await render(<SizedConfirmation />)
    await page.getByRole('button', { name: 'Open sized confirmation' }).click()
    const parent = page.getByTestId('sized-parent').element()
    const defaultWidth = matchMedia('(min-width: 40rem)').matches ? '448px' : '320px'
    expect(getComputedStyle(parent).maxWidth).toBe('320px')
    await page.getByRole('button', { name: 'Open child' }).click()
    expect(getComputedStyle(page.getByTestId('sized-child').element()).maxWidth).toBe(defaultWidth)
    expect(getComputedStyle(parent).maxWidth).toBe('320px')
    await page.getByRole('button', { name: 'Cancel child' }).click()
    await page.getByRole('button', { name: 'Toggle size' }).click()
    await expect.poll(() => getComputedStyle(parent).maxWidth).toBe(defaultWidth)
    await page.getByRole('button', { name: 'Toggle size' }).click()
    await expect.poll(() => getComputedStyle(parent).maxWidth).toBe('320px')
    expect(parent.hasAttribute('size')).toBe(false)
    expect(parent.querySelector('[size], [data-size], [data-slot]')).toBeNull()
    await page.getByRole('button', { name: 'Cancel parent' }).click()
  })

  for (const dark of [false, true]) {
    it(`allows earlier CSS, inline and scoped tokens across portals in ${dark ? 'dark' : 'light'} theme`, async () => {
      document.documentElement.classList.toggle('dark', dark)
      const popup = createRef<HTMLDivElement>()
      const screen = await render(
        <AlertDialog.Root defaultOpen>
          <AlertDialog.Portal style={{ '--muted-foreground': 'rgb(100, 20, 30)' } as CSSProperties}>
            <AlertDialog.Backdrop
              className="consumer-alert-dialog-backdrop"
              data-testid="styled-backdrop"
            />
            <AlertDialog.Viewport
              className="consumer-alert-dialog-viewport"
              data-testid="styled-viewport"
            >
              <AlertDialog.Popup
                ref={popup}
                className="consumer-alert-dialog-popup"
                style={{ borderRadius: 9 }}
              >
                <AlertDialog.Title className="consumer-alert-dialog-title">
                  Overrides
                </AlertDialog.Title>
                <AlertDialog.Description>Scoped token</AlertDialog.Description>
                <AlertDialog.Description className="consumer-alert-dialog-description">
                  CSS override
                </AlertDialog.Description>
                <AlertDialog.Close>Done</AlertDialog.Close>
              </AlertDialog.Popup>
            </AlertDialog.Viewport>
          </AlertDialog.Portal>
        </AlertDialog.Root>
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
