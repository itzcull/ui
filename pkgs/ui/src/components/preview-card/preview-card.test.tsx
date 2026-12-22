import '../../../fixtures/consumer/src/preview-card-consumer.css'
import { createRef, useState } from 'react'
import { render } from 'vitest-browser-react'
import { page, userEvent } from 'vitest/browser'
import { PreviewCard as Upstream } from '@base-ui/react/preview-card'
import { DirectionProvider } from '@cullenlabs/ui/direction-provider'
import { PreviewCard } from '@cullenlabs/ui/preview-card'
import '@cullenlabs/ui/styles.css'

// Exercise the public consumer boundary with the real SDK and real pointer.
// Defaults must not become an instant tooltip or a click-open dialog.
describe('PreviewCard link previews', () => {
  it('opens after native hover delay, remains readable across traversal, closes on leave and reopens', async () => {
    let openedAt = 0
    let closedAt = 0
    await render(
      <>
        <PreviewCard.Root
          onOpenChange={(open) => {
            if (open) openedAt = performance.now()
            else closedAt = performance.now()
          }}
        >
          <PreviewCard.Trigger href="#project-details">Project Atlas</PreviewCard.Trigger>
          <PreviewCard.Portal>
            <PreviewCard.Positioner sideOffset={4}>
              <PreviewCard.Popup data-testid="preview">
                Atlas maps community walking routes.
              </PreviewCard.Popup>
            </PreviewCard.Positioner>
          </PreviewCard.Portal>
        </PreviewCard.Root>
        <button style={{ position: 'fixed', right: 20, bottom: 20 }}>Away from preview</button>
        <section id="project-details" style={{ marginTop: '110vh' }}>
          <h2>Atlas project details</h2>
          <p>Explore community walking routes and contribute a new route.</p>
        </section>
      </>
    )
    const trigger = page.getByRole('link', { name: 'Project Atlas' })
    const popup = page.getByTestId('preview')
    const startedAt = performance.now()
    await trigger.hover()
    expect(openedAt).toBe(0)
    await expect.element(popup).toBeVisible()
    expect(openedAt - startedAt).toBeGreaterThanOrEqual(500)
    await expect.poll(() => getComputedStyle(popup.element()).opacity).toBe('1')
    await popup.hover()
    await expect.element(popup).toHaveAttribute('data-open')
    await expect.element(popup).toHaveTextContent('Atlas maps community walking routes.')
    const leftAt = performance.now()
    await page.getByRole('button', { name: 'Away from preview' }).hover()
    expect(closedAt).toBe(0)
    await expect.element(popup).not.toBeInTheDocument()
    expect(closedAt - leftAt).toBeGreaterThanOrEqual(250)
    await trigger.hover()
    await expect.element(popup).toBeVisible()
    await expect.poll(() => getComputedStyle(popup.element()).width).toBe('288px')
    await expect.poll(() => getComputedStyle(popup.element()).padding).toBe('16px')
  })
})

function Preview({
  root,
  trigger,
  popup
}: {
  root?: PreviewCard.Root.Props
  trigger?: PreviewCard.Trigger.Props
  popup?: PreviewCard.Popup.Props
}) {
  return (
    <PreviewCard.Root {...root}>
      <PreviewCard.Trigger href="#details" {...trigger}>
        Project preview
      </PreviewCard.Trigger>
      <PreviewCard.Portal>
        <PreviewCard.Positioner sideOffset={4}>
          <PreviewCard.Popup data-testid="popup" {...popup}>
            Route project summary
          </PreviewCard.Popup>
        </PreviewCard.Positioner>
      </PreviewCard.Portal>
      <section id="details">
        <h2>Route project details</h2>
        <p>Community routes and field notes.</p>
      </section>
    </PreviewCard.Root>
  )
}

describe('PreviewCard native caller contracts', () => {
  it('exposes only installed runtime names and aliases unstyled parts/helpers', async () => {
    expect(Object.keys(await import('@cullenlabs/ui/preview-card'))).toEqual(['PreviewCard'])
    expect(Object.keys(PreviewCard).sort()).toEqual(Object.keys(Upstream).sort())
    for (const part of [
      'Root',
      'Trigger',
      'Portal',
      'Arrow',
      'Backdrop',
      'Viewport',
      'Handle',
      'createHandle'
    ] as const) {
      expect(PreviewCard[part]).toBe(Upstream[part])
    }
  })

  it('delays keyboard previews natively, leaves focus on the link and dismisses with Escape', async () => {
    let openedAt = 0
    await render(
      <Preview
        root={{
          onOpenChange: (open) => {
            if (open) openedAt = performance.now()
          }
        }}
      />
    )
    const start = performance.now()
    await userEvent.tab()
    const link = page.getByRole('link', { name: 'Project preview' })
    await expect.element(link).toHaveFocus()
    expect(openedAt).toBe(0)
    await expect.element(page.getByTestId('popup')).toBeVisible()
    expect(openedAt - start).toBeGreaterThanOrEqual(500)
    expect(link.element().hasAttribute('aria-expanded')).toBe(false)
    expect(page.getByTestId('popup').element().hasAttribute('role')).toBe(false)
    await userEvent.keyboard('{Escape}')
    await expect.element(page.getByTestId('popup')).not.toBeInTheDocument()
    await expect.element(link).toHaveFocus()
  })

  it('lets controlled callers update open state after focus and Escape', async () => {
    function Controlled() {
      const [open, setOpen] = useState(false)
      return (
        <>
          <Preview root={{ open, onOpenChange: setOpen }} trigger={{ delay: 0 }} />
          <output>{open ? 'Preview open' : 'Preview closed'}</output>
        </>
      )
    }
    await render(<Controlled />)
    await userEvent.tab()
    await expect.element(page.getByText('Preview open', { exact: true })).toBeVisible()
    await userEvent.keyboard('{Escape}')
    await expect.element(page.getByText('Preview closed', { exact: true })).toBeVisible()
    await expect.element(page.getByTestId('popup')).not.toBeInTheDocument()
  })

  it('cancels Root Escape dismissal with a successful outside-press control', async () => {
    await render(
      <>
        <Preview
          root={{
            onOpenChange: (_, details) => {
              if (details.reason === 'escape-key') details.cancel()
            }
          }}
          trigger={{ delay: 0 }}
        />
        <button>Outside dismissal</button>
      </>
    )
    await userEvent.tab()
    await expect.element(page.getByTestId('popup')).toBeVisible()
    await userEvent.keyboard('{Escape}')
    await expect.element(page.getByTestId('popup')).toHaveAttribute('data-open')
    await page.getByRole('button', { name: 'Outside dismissal' }).click()
    await expect.element(page.getByTestId('popup')).not.toBeInTheDocument()
  })

  it('vetoes the genuine Trigger focus handler with an independently successful focus control', async () => {
    await render(
      <>
        <Preview
          root={{}}
          trigger={{ delay: 0, onFocus: (event) => event.preventBaseUIHandler() }}
          popup={{ 'aria-label': 'Vetoed preview' }}
        />
        <PreviewCard.Root>
          <PreviewCard.Trigger href="#details" delay={0}>
            Allowed preview
          </PreviewCard.Trigger>
          <PreviewCard.Portal>
            <PreviewCard.Positioner>
              <PreviewCard.Popup data-testid="allowed">Allowed route summary</PreviewCard.Popup>
            </PreviewCard.Positioner>
          </PreviewCard.Portal>
        </PreviewCard.Root>
      </>
    )
    await userEvent.tab()
    await expect.element(page.getByRole('link', { name: 'Project preview' })).toHaveFocus()
    expect(page.getByTestId('popup').query()).toBeNull()
    await userEvent.tab()
    await expect.element(page.getByTestId('allowed')).toBeVisible()
    expect(page.getByTestId('popup').query()).toBeNull()
  })

  it('supports detached typed payloads, default trigger selection and real handle actions', async () => {
    const handle = PreviewCard.createHandle<{ name: string }>()
    const closeReasons: PreviewCard.Root.ChangeEventReason[] = []
    await render(
      <>
        <PreviewCard.Trigger
          id="atlas"
          handle={handle}
          payload={{ name: 'Atlas' }}
          href="#atlas-details"
        >
          Atlas
        </PreviewCard.Trigger>
        <PreviewCard.Trigger
          id="orion"
          handle={handle}
          payload={{ name: 'Orion' }}
          href="#orion-details"
        >
          Orion
        </PreviewCard.Trigger>
        <PreviewCard.Root
          handle={handle}
          defaultOpen
          defaultTriggerId="atlas"
          onOpenChange={(open, details) => {
            if (!open) closeReasons.push(details.reason)
          }}
        >
          {({ payload }) => (
            <PreviewCard.Portal>
              <PreviewCard.Positioner>
                <PreviewCard.Popup data-testid="shared">
                  {payload?.name} route summary
                </PreviewCard.Popup>
              </PreviewCard.Positioner>
            </PreviewCard.Portal>
          )}
        </PreviewCard.Root>
        <section id="atlas-details">
          <h2>Atlas routes</h2>
          <p>Walking routes for local communities.</p>
        </section>
        <section id="orion-details">
          <h2>Orion routes</h2>
          <p>Night-sky routes for local communities.</p>
        </section>
      </>
    )
    await expect.element(page.getByTestId('shared')).toHaveTextContent('Atlas route summary')
    expect(handle.isOpen).toBe(true)
    handle.open('orion')
    await expect.element(page.getByTestId('shared')).toHaveTextContent('Orion route summary')
    await expect
      .element(page.getByRole('link', { name: 'Orion', exact: true }))
      .toHaveAttribute('data-popup-open')
    // Call the public action without pointer/focus dismissal competing with it.
    handle.close()
    await expect.element(page.getByTestId('shared')).not.toBeInTheDocument()
    expect(handle.isOpen).toBe(false)
    expect(closeReasons).toEqual(['imperative-action'])
  })

  it('lets callers defer unmount after actions.close and complete manual removal', async () => {
    const actions = createRef<PreviewCard.Root.Actions>()
    const completed: boolean[] = []
    const closeReasons: PreviewCard.Root.ChangeEventReason[] = []
    await render(
      <>
        <Preview
          root={{
            actionsRef: actions,
            defaultOpen: true,
            onOpenChangeComplete: (open) => completed.push(open),
            onOpenChange: (open, details) => {
              if (!open) {
                closeReasons.push(details.reason)
                details.preventUnmountOnClose()
              }
            }
          }}
        />
      </>
    )
    await expect.poll(() => completed.includes(true)).toBe(true)
    // No outside press: only the imperative action can close this preview.
    actions.current?.close()
    await expect.element(page.getByTestId('popup')).toHaveAttribute('data-closed')
    await expect.poll(() => getComputedStyle(page.getByTestId('popup').element()).opacity).toBe('0')
    expect(closeReasons).toEqual(['imperative-action'])
    expect(completed.includes(false)).toBe(false)
    actions.current?.unmount()
    await expect.element(page.getByTestId('popup')).not.toBeInTheDocument()
    expect(completed.includes(false)).toBe(true)
  })

  it('preserves portal container, keepMounted, refs, both render forms and explicit parts', async () => {
    const container = document.createElement('section')
    document.body.append(container)
    const popupRef = createRef<HTMLDivElement>()
    let positionerNode: HTMLDivElement | null = null
    const screen = await render(
      <PreviewCard.Root>
        <PreviewCard.Trigger href="#reference" delay={0} render={<a title="Custom anchor" />}>
          Reference
        </PreviewCard.Trigger>
        <PreviewCard.Portal container={container} keepMounted>
          <PreviewCard.Backdrop data-testid="backdrop" />
          <PreviewCard.Positioner
            data-testid="positioner"
            ref={(node) => {
              positionerNode = node
            }}
            className={(state) => (state.open ? 'consumer-preview-positioner' : undefined)}
          >
            <PreviewCard.Popup
              ref={popupRef}
              data-testid="popup"
              render={(props, state) => <div {...props} data-consumer-open={state.open} />}
            >
              Reference summary
              <PreviewCard.Arrow data-testid="arrow" />
            </PreviewCard.Popup>
          </PreviewCard.Positioner>
        </PreviewCard.Portal>
        <section id="reference">
          <h2>Reference notes</h2>
          <p>Source material for community maps.</p>
        </section>
      </PreviewCard.Root>
    )
    await expect.element(page.getByTestId('positioner')).toHaveAttribute('hidden')
    await userEvent.tab()
    await expect.element(page.getByTestId('popup')).toBeVisible()
    expect(container.contains(popupRef.current)).toBe(true)
    expect(positionerNode).toBe(page.getByTestId('positioner').element())
    expect(popupRef.current?.hasAttribute('data-slot')).toBe(false)
    expect(popupRef.current?.children).toHaveLength(1)
    await expect.element(page.getByTestId('arrow')).toHaveAttribute('aria-hidden', 'true')
    await expect.element(page.getByTestId('backdrop')).toHaveAttribute('role', 'presentation')
    expect(getComputedStyle(page.getByTestId('positioner').element()).zIndex).toBe('73')
    await userEvent.keyboard('{Escape}')
    await expect.element(page.getByTestId('positioner')).toHaveAttribute('hidden')
    expect(popupRef.current).not.toBeNull()
    await screen.unmount()
    container.remove()
  })

  for (const theme of ['light', 'dark']) {
    it(`allows earlier CSS, callback styles, portal tokens and inherited fonts in ${theme}`, async () => {
      document.documentElement.classList.toggle('dark', theme === 'dark')
      const screen = await render(
        <PreviewCard.Root defaultOpen>
          <PreviewCard.Trigger href="#theme-notes">Theme notes</PreviewCard.Trigger>
          <PreviewCard.Portal className="consumer-preview-scope">
            <PreviewCard.Positioner
              className="consumer-preview-positioner"
              data-testid="positioner"
            >
              <PreviewCard.Popup
                data-testid="popup"
                className={(state) => (state.open ? 'consumer-preview-popup' : undefined)}
                style={(state) => ({ letterSpacing: state.open ? 2 : 0 })}
              >
                Consumer presentation
              </PreviewCard.Popup>
            </PreviewCard.Positioner>
          </PreviewCard.Portal>
          <section id="theme-notes">
            <h2>Theme reference</h2>
            <p>Consumer-owned theme settings.</p>
          </section>
        </PreviewCard.Root>
      )
      await expect.element(page.getByTestId('popup')).toBeVisible()
      const style = getComputedStyle(page.getByTestId('popup').element())
      expect(style.width).toBe('260px')
      expect(style.padding).toBe('20px')
      expect(style.borderRadius).toBe('4px')
      expect(style.fontSize).toBe('18px')
      expect(style.fontFamily).toBe('monospace')
      expect(style.letterSpacing).toBe('2px')
      expect(style.backgroundColor).toBe('rgb(35, 55, 75)')
      expect(style.color).toBe('rgb(245, 240, 230)')
      expect(getComputedStyle(page.getByTestId('positioner').element()).position).toBe('absolute')
      await screen.unmount()
      document.documentElement.classList.remove('dark')
    })
  }

  for (const [name, Family] of [
    ['public', PreviewCard],
    ['upstream', Upstream]
  ] as const) {
    for (const width of [1200, 375]) {
      it(`${name} keeps RTL logical placement and collision flipping at ${width}px`, async ({
        annotate
      }) => {
        const previousViewport = { width: window.innerWidth, height: window.innerHeight }
        await page.viewport(width, 900)
        try {
          await render(
            <DirectionProvider direction="rtl">
              <div dir="rtl">
                <Family.Root defaultOpen>
                  <Family.Trigger
                    style={{
                      position: 'fixed',
                      left: width === 1200 ? 350 : 335,
                      top: 150,
                      width: width === 1200 ? 60 : 24
                    }}
                    href="#rtl-notes"
                  >
                    RTL notes
                  </Family.Trigger>
                  <Family.Portal>
                    <Family.Positioner side="inline-start" sideOffset={4}>
                      <Family.Popup data-testid="popup" style={{ width: '18rem', padding: '1rem' }}>
                        Logical side summary
                      </Family.Popup>
                    </Family.Positioner>
                  </Family.Portal>
                </Family.Root>
              </div>
            </DirectionProvider>
          )
          const popup = page.getByTestId('popup')
          const trigger = page.getByRole('link', { name: 'RTL notes' })
          await expect
            .element(popup)
            .toHaveAttribute('data-side', width === 1200 ? 'inline-start' : 'inline-end')
          await expect
            .poll(() => {
              const anchor = trigger.element().getBoundingClientRect()
              const preview = popup.element().getBoundingClientRect()
              return Math.round(
                width === 1200 ? preview.left - anchor.right : anchor.left - preview.right
              )
            })
            .toBe(4)
          const bounds = popup.element().getBoundingClientRect()
          expect(bounds.left).toBeGreaterThanOrEqual(0)
          expect(bounds.right).toBeLessThanOrEqual(width)
          expect(bounds.top).toBeGreaterThanOrEqual(0)
          expect(bounds.bottom).toBeLessThanOrEqual(900)
          await annotate('PreviewCard geometry', {
            contentType: 'application/json',
            bodyEncoding: 'utf-8',
            body: JSON.stringify({
              name,
              width,
              side: popup.element().getAttribute('data-side'),
              trigger: trigger.element().getBoundingClientRect().toJSON(),
              popup: bounds.toJSON()
            })
          })
        } finally {
          await page.viewport(previousViewport.width, previousViewport.height)
        }
      })
    }
  }
})
