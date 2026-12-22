import '../../../fixtures/consumer/src/tooltip-consumer.css'
import { createRef, useState, type CSSProperties } from 'react'
import { render } from 'vitest-browser-react'
import { page, userEvent } from 'vitest/browser'
import { Tooltip } from '@cullenlabs/ui/tooltip'
import { Tooltip as Upstream } from '@base-ui/react/tooltip'
import { DirectionProvider } from '@base-ui/react/direction-provider'
import '@cullenlabs/ui/styles.css'

// Public composition is the consumer boundary: real Base UI and Chromium verify
// DOM ownership, interaction and CSS precedence, without replacing SDK behavior.
function Hint(props: Omit<Tooltip.Root.Props, 'children'>) {
  return (
    <Tooltip.Root {...props}>
      <Tooltip.Trigger>Context</Tooltip.Trigger>
      <Tooltip.Portal>
        <Tooltip.Positioner>
          <Tooltip.Popup data-testid="popup">Helpful context</Tooltip.Popup>
        </Tooltip.Positioner>
      </Tooltip.Portal>
    </Tooltip.Root>
  )
}

describe('Tooltip public composition', () => {
  it('exports the upstream part namespace without legacy runtime compositions', async () => {
    expect(Object.keys(await import('@cullenlabs/ui/tooltip'))).toEqual(['Tooltip'])
  })
  it('renders only requested parts in the caller-selected portal', async () => {
    const container = document.createElement('section')
    document.body.append(container)
    const screen = await render(
      <Tooltip.Root defaultOpen>
        <Tooltip.Trigger>Context</Tooltip.Trigger>
        <Tooltip.Portal container={container}>
          <Tooltip.Positioner data-testid="positioner">
            <Tooltip.Popup data-testid="popup">Helpful context</Tooltip.Popup>
          </Tooltip.Positioner>
        </Tooltip.Portal>
      </Tooltip.Root>
    )
    const popup = page.getByTestId('popup').element()
    expect(popup.hasAttribute('data-slot')).toBe(false)
    expect(popup.children).toHaveLength(0)
    expect(container.contains(popup)).toBe(true)
    expect(container.querySelectorAll('[data-base-ui-portal]')).toHaveLength(1)
    expect(page.getByTestId('positioner').element().children).toHaveLength(1)
    await screen.unmount()
    container.remove()
  })

  for (const [name, Provider] of [
    ['public', Tooltip.Provider],
    ['installed', Upstream.Provider]
  ] as const) {
    it(`${name} Provider preserves the installed default hover delay`, async () => {
      let openedAt = 0
      await render(
        <Provider>
          <Hint
            onOpenChange={(open) => {
              if (open) openedAt = performance.now()
            }}
          />
        </Provider>
      )
      const startedAt = performance.now()
      await page.getByRole('button', { name: 'Context' }).hover()
      expect(openedAt).toBe(0)
      await expect.element(page.getByTestId('popup')).toBeVisible()
      // Installed Trigger OPEN_DELAY is 600ms; allow scheduling/input overhead,
      // but fail a wrapper that silently supplies delay=0.
      expect(openedAt - startedAt).toBeGreaterThanOrEqual(500)
      await userEvent.keyboard('{Escape}')
      await expect.element(page.getByTestId('popup')).not.toBeInTheDocument()
    })
  }

  it('honors explicit opening/closing delay and groups subsequent hints', async () => {
    let closedAt = 0
    await render(
      <Tooltip.Provider delay={650} closeDelay={250} timeout={800}>
        <Hint
          onOpenChange={(open) => {
            if (!open) closedAt = performance.now()
          }}
        />
        <Tooltip.Root>
          <Tooltip.Trigger>Another context</Tooltip.Trigger>
          <Tooltip.Portal>
            <Tooltip.Positioner>
              <Tooltip.Popup data-testid="another">Another hint</Tooltip.Popup>
            </Tooltip.Positioner>
          </Tooltip.Portal>
        </Tooltip.Root>
        <button>Outside</button>
      </Tooltip.Provider>
    )
    await page.getByRole('button', { name: 'Context', exact: true }).hover()
    await expect.element(page.getByTestId('popup')).toBeVisible()
    const leftAt = performance.now()
    await page.getByRole('button', { name: 'Outside' }).hover()
    expect(closedAt).toBe(0)
    await expect.poll(() => closedAt).toBeGreaterThan(0)
    expect(closedAt - leftAt).toBeGreaterThanOrEqual(200)
    await page.getByRole('button', { name: 'Another context' }).hover()
    await expect.element(page.getByTestId('another'), { timeout: 500 }).toBeVisible()
  })

  it('opens immediately on keyboard focus and dismisses with Escape', async () => {
    await render(<Hint />)
    await userEvent.tab()
    const trigger = page.getByRole('button', { name: 'Context' })
    await expect.element(page.getByTestId('popup')).toBeVisible()
    await userEvent.keyboard('{Escape}')
    await expect.element(page.getByTestId('popup')).not.toBeInTheDocument()
    await expect.element(trigger).toHaveFocus()
  })

  it('keeps disabled hints closed while leaving the trigger focusable', async () => {
    const screen = await render(<Hint disabled />)
    await userEvent.tab()
    await expect.element(page.getByRole('button', { name: 'Context' })).toHaveFocus()
    expect(page.getByTestId('popup').query()).toBeNull()
    await screen.rerender(<Hint />)
    await userEvent.tab({ shift: true })
    await userEvent.tab()
    await expect.element(page.getByTestId('popup')).toBeVisible()
  })

  it('updates controlled state for focus and dismissal', async () => {
    function Controlled() {
      const [open, setOpen] = useState(false)
      return (
        <>
          <Hint open={open} onOpenChange={setOpen} />
          <output>{open ? 'Open' : 'Closed'}</output>
        </>
      )
    }
    await render(<Controlled />)
    await userEvent.tab()
    await expect.element(page.getByText('Open', { exact: true })).toBeVisible()
    await userEvent.keyboard('{Escape}')
    await expect.element(page.getByText('Closed', { exact: true })).toBeVisible()
    await expect.element(page.getByTestId('popup')).not.toBeInTheDocument()
  })

  it('cancels Escape in an uncontrolled Root while allowing trigger-click dismissal', async () => {
    await render(
      <Hint
        onOpenChange={(_, details) => {
          if (details.reason === 'escape-key') details.cancel()
        }}
      />
    )
    await userEvent.tab()
    const trigger = page.getByRole('button', { name: 'Context' })
    await expect.element(page.getByTestId('popup')).toBeVisible()
    await userEvent.keyboard('{Escape}')
    await expect.element(trigger).toHaveAttribute('data-popup-open')
    await expect.element(page.getByTestId('popup')).toHaveAttribute('data-open')
    await trigger.click()
    await expect.element(trigger).not.toHaveAttribute('data-popup-open')
    await expect.element(page.getByTestId('popup')).not.toBeInTheDocument()
  })

  it('cancels only the trigger focus handler with a successful uncanceled control', async () => {
    await render(
      <>
        <Tooltip.Root>
          <Tooltip.Trigger onFocus={(event) => event.preventBaseUIHandler()}>
            Canceled focus
          </Tooltip.Trigger>
          <Tooltip.Portal>
            <Tooltip.Positioner>
              <Tooltip.Popup data-testid="canceled">Canceled</Tooltip.Popup>
            </Tooltip.Positioner>
          </Tooltip.Portal>
        </Tooltip.Root>
        <Hint />
      </>
    )
    await userEvent.tab()
    await expect.element(page.getByRole('button', { name: 'Canceled focus' })).toHaveFocus()
    expect(page.getByTestId('canceled').query()).toBeNull()
    await userEvent.tab()
    await expect.element(page.getByTestId('popup')).toBeVisible()
    await userEvent.keyboard('{Escape}')
    await expect.element(page.getByTestId('popup')).not.toBeInTheDocument()
  })

  it('keeps a hoverable popup open and permits outside-press dismissal', async () => {
    await render(
      <Tooltip.Provider delay={0}>
        <Hint />
        <button>Outside</button>
      </Tooltip.Provider>
    )
    await page.getByRole('button', { name: 'Context' }).hover()
    const popup = page.getByTestId('popup')
    await expect.element(popup).toBeVisible()
    await popup.hover()
    await expect.element(popup).toHaveAttribute('data-open')
    await page.getByRole('button', { name: 'Outside' }).click()
    await expect.element(popup).not.toBeInTheDocument()
  })

  it('lets Trigger override provider timing and opt out of click dismissal', async () => {
    await render(
      <Tooltip.Provider delay={10000}>
        <Tooltip.Root>
          <Tooltip.Trigger delay={0} closeOnClick={false}>
            Persistent context
          </Tooltip.Trigger>
          <Tooltip.Portal>
            <Tooltip.Positioner>
              <Tooltip.Popup data-testid="popup">Persistent hint</Tooltip.Popup>
            </Tooltip.Positioner>
          </Tooltip.Portal>
        </Tooltip.Root>
      </Tooltip.Provider>
    )
    const trigger = page.getByRole('button', { name: 'Persistent context' })
    await trigger.hover()
    await expect.element(page.getByTestId('popup'), { timeout: 500 }).toBeVisible()
    await trigger.click()
    await expect.element(page.getByTestId('popup')).toHaveAttribute('data-open')
    await userEvent.keyboard('{Escape}')
    await expect.element(page.getByTestId('popup')).not.toBeInTheDocument()
  })

  it('retains collision-driven flipping and upstream positioning variables', async () => {
    await render(
      <Tooltip.Root defaultOpen>
        <Tooltip.Trigger style={{ position: 'fixed', top: 0, left: 160 }}>
          At the edge
        </Tooltip.Trigger>
        <Tooltip.Portal>
          <Tooltip.Positioner side="top" sideOffset={8} data-testid="positioner">
            <Tooltip.Popup data-testid="popup">
              Collision-aware hint
              <Tooltip.Arrow data-testid="arrow" />
            </Tooltip.Popup>
          </Tooltip.Positioner>
        </Tooltip.Portal>
      </Tooltip.Root>
    )
    await expect.element(page.getByTestId('popup')).toHaveAttribute('data-side', 'bottom')
    await expect
      .poll(() => page.getByTestId('popup').element().getBoundingClientRect().top)
      .toBeGreaterThan(0)
    const positioner = getComputedStyle(page.getByTestId('positioner').element())
    expect(positioner.getPropertyValue('--available-height')).not.toBe('')
    expect(positioner.getPropertyValue('--transform-origin')).not.toBe('')
    expect(page.getByTestId('arrow').element().getAttribute('data-side')).toBe('bottom')
  })

  it('forwards every styled ref, render form and state-aware class/style without replacing positioning', async () => {
    const positioner = createRef<HTMLDivElement>()
    const popup = createRef<HTMLDivElement>()
    const arrow = createRef<HTMLDivElement>()
    await render(
      <Tooltip.Root defaultOpen>
        <Tooltip.Trigger style={{ margin: 100 }}>Context</Tooltip.Trigger>
        <Tooltip.Portal>
          <Tooltip.Positioner
            ref={positioner}
            side="bottom"
            className={(state) => (state.open ? 'consumer-tooltip-positioner' : undefined)}
            style={(state) => ({ zIndex: state.open ? 73 : 0 })}
            render={(props, state) => <div {...props} data-render-side={state.side} />}
          >
            <Tooltip.Popup
              ref={popup}
              data-testid="popup"
              className={(state) => (state.open ? 'consumer-tooltip-popup' : undefined)}
              style={(state) => ({
                letterSpacing: state.open ? 2 : 0,
                transform: 'translateX(3px)'
              })}
              render={<section />}
            >
              Helpful context
              <Tooltip.Arrow
                ref={arrow}
                className={(state) => (state.open ? 'consumer-tooltip-arrow' : undefined)}
                style={(state) => ({ opacity: state.open ? 0.8 : 0 })}
                render={(props, state) => <div {...props} data-render-side={state.side} />}
              />
            </Tooltip.Popup>
          </Tooltip.Positioner>
        </Tooltip.Portal>
      </Tooltip.Root>
    )
    await expect.element(page.getByTestId('popup')).toBeVisible()
    expect(positioner.current?.dataset.renderSide).toBe('bottom')
    expect(positioner.current?.style.position).toBe('absolute')
    expect(positioner.current?.style.transform).toContain('translate')
    expect(popup.current?.tagName).toBe('SECTION')
    expect(arrow.current?.dataset.renderSide).toBe('bottom')
    expect(getComputedStyle(positioner.current!).zIndex).toBe('73')
    expect(getComputedStyle(popup.current!).letterSpacing).toBe('2px')
    expect(getComputedStyle(popup.current!).transform).toBe('matrix(1, 0, 0, 1, 3, 0)')
    expect(getComputedStyle(arrow.current!).opacity).toBe('0.8')
    for (const element of [positioner.current!, popup.current!, arrow.current!])
      expect(element.classList.length).toBeGreaterThan(1)
  })

  it('preserves keepMounted visibility and explicit manual lifecycle actions', async () => {
    const actions = createRef<Tooltip.Root.Actions>()
    const completed: boolean[] = []
    const screen = await render(
      <Tooltip.Root actionsRef={actions} onOpenChangeComplete={(open) => completed.push(open)}>
        <Tooltip.Trigger>Context</Tooltip.Trigger>
        <Tooltip.Portal keepMounted>
          <Tooltip.Positioner>
            <Tooltip.Popup data-testid="popup">Kept</Tooltip.Popup>
          </Tooltip.Positioner>
        </Tooltip.Portal>
      </Tooltip.Root>
    )
    await expect.element(page.getByTestId('popup')).not.toBeVisible()
    await userEvent.tab()
    await expect.element(page.getByTestId('popup')).toBeVisible()
    await expect.poll(() => completed).toContain(true)
    actions.current?.close()
    await expect.element(page.getByTestId('popup')).not.toBeVisible()
    expect(page.getByTestId('popup').query()).not.toBeNull()
    await screen.unmount()
    await render(
      <Hint actionsRef={actions} onOpenChange={(_, details) => details.preventUnmountOnClose()} />
    )
    await userEvent.tab()
    await expect.element(page.getByTestId('popup')).toBeVisible()
    actions.current?.close()
    await expect.element(page.getByTestId('popup')).toHaveAttribute('data-closed')
    actions.current?.unmount()
    await expect.element(page.getByTestId('popup')).not.toBeInTheDocument()
  })

  it('isolates nested portal token scopes and detached payload handles', async () => {
    const outer = Tooltip.createHandle<{ label: string }>()
    const inner = new Tooltip.Handle<number>()
    await render(
      <>
        <Tooltip.Trigger id="outer-trigger" handle={outer} payload={{ label: 'Outer' }}>
          Outer trigger
        </Tooltip.Trigger>
        <Tooltip.Trigger id="inner-trigger" handle={inner} payload={42}>
          Inner trigger
        </Tooltip.Trigger>
        <Tooltip.Root handle={outer}>
          {({ payload }) => (
            <Tooltip.Portal style={{ '--foreground': 'rgb(30, 40, 50)' } as CSSProperties}>
              <Tooltip.Positioner>
                <Tooltip.Popup data-testid="outer">{payload?.label}</Tooltip.Popup>
              </Tooltip.Positioner>
              <Tooltip.Root handle={inner}>
                {({ payload: value }) => (
                  <Tooltip.Portal style={{ '--foreground': 'rgb(80, 90, 100)' } as CSSProperties}>
                    <Tooltip.Positioner>
                      <Tooltip.Popup data-testid="inner">
                        <Tooltip.Viewport>{value}</Tooltip.Viewport>
                      </Tooltip.Popup>
                    </Tooltip.Positioner>
                  </Tooltip.Portal>
                )}
              </Tooltip.Root>
            </Tooltip.Portal>
          )}
        </Tooltip.Root>
      </>
    )
    outer.open('outer-trigger')
    await expect.element(page.getByTestId('outer')).toHaveTextContent('Outer')
    inner.open('inner-trigger')
    await expect.element(page.getByTestId('inner')).toHaveTextContent('42')
    expect(getComputedStyle(page.getByTestId('outer').element()).backgroundColor).toBe(
      'rgb(30, 40, 50)'
    )
    expect(getComputedStyle(page.getByTestId('inner').element()).backgroundColor).toBe(
      'rgb(80, 90, 100)'
    )
    inner.close()
    await expect.element(page.getByTestId('inner')).not.toBeInTheDocument()
    // Installed nested detached handles do not promise simultaneous open state.
    outer.open('outer-trigger')
    await expect.element(page.getByTestId('outer')).toHaveTextContent('Outer')
    expect(getComputedStyle(page.getByTestId('outer').element()).backgroundColor).toBe(
      'rgb(30, 40, 50)'
    )
    outer.close()
    await expect.element(page.getByTestId('outer')).not.toBeInTheDocument()
  })

  for (const direction of ['ltr', 'rtl'] as const) {
    for (const side of ['top', 'bottom', 'left', 'right', 'inline-start', 'inline-end'] as const) {
      it(`anchors the ${side} arrow to the popup edge in ${direction}`, async () => {
        await render(
          <DirectionProvider direction={direction}>
            <div dir={direction}>
              <Tooltip.Root defaultOpen>
                <Tooltip.Trigger style={{ position: 'fixed', left: 200, top: 200 }}>
                  Context
                </Tooltip.Trigger>
                <Tooltip.Portal dir={direction}>
                  <Tooltip.Positioner
                    side={side}
                    sideOffset={12}
                    collisionAvoidance={{ side: 'none', align: 'none' }}
                  >
                    <Tooltip.Popup data-testid="popup">
                      Helpful context
                      <Tooltip.Arrow data-testid="arrow" />
                    </Tooltip.Popup>
                  </Tooltip.Positioner>
                </Tooltip.Portal>
              </Tooltip.Root>
            </div>
          </DirectionProvider>
        )
        const physicalSide =
          side === 'inline-start'
            ? direction === 'rtl'
              ? 'right'
              : 'left'
            : side === 'inline-end'
              ? direction === 'rtl'
                ? 'left'
                : 'right'
              : side
        await expect
          .poll(() => {
            const popup = page.getByTestId('popup').element().getBoundingClientRect()
            const arrow = page.getByTestId('arrow').element().getBoundingClientRect()
            const x = arrow.x + arrow.width / 2
            const y = arrow.y + arrow.height / 2
            return Math.abs(
              physicalSide === 'top'
                ? y - popup.bottom
                : physicalSide === 'bottom'
                  ? y - popup.top
                  : physicalSide === 'left'
                    ? x - popup.right
                    : x - popup.left
            )
          })
          .toBeLessThan(1)
        const popup = page.getByTestId('popup').element().getBoundingClientRect()
        const anchor = page
          .getByRole('button', { name: 'Context' })
          .element()
          .getBoundingClientRect()
        const gap =
          physicalSide === 'top'
            ? anchor.top - popup.bottom
            : physicalSide === 'bottom'
              ? popup.top - anchor.bottom
              : physicalSide === 'left'
                ? anchor.left - popup.right
                : popup.left - anchor.right
        expect(gap).toBeCloseTo(12, 0)
        expect(getComputedStyle(page.getByTestId('popup').element()).transformOrigin).not.toBe(
          '0px 0px'
        )
      })
    }
  }

  for (const theme of ['light', 'dark']) {
    it(`allows earlier consumer CSS and portal tokens in ${theme}`, async () => {
      document.documentElement.classList.toggle('dark', theme === 'dark')
      const screen = await render(
        <Tooltip.Root defaultOpen>
          <Tooltip.Trigger>Context</Tooltip.Trigger>
          <Tooltip.Portal style={{ '--foreground': 'rgb(45, 65, 85)' } as CSSProperties}>
            <Tooltip.Positioner className="consumer-tooltip-positioner" data-testid="positioner">
              <Tooltip.Popup className="consumer-tooltip-popup" data-testid="popup">
                Context<kbd style={{ borderRadius: 0 }}>K</kbd>
                <Tooltip.Arrow className="consumer-tooltip-arrow" data-testid="arrow" />
              </Tooltip.Popup>
            </Tooltip.Positioner>
          </Tooltip.Portal>
        </Tooltip.Root>
      )
      expect(getComputedStyle(page.getByTestId('popup').element()).padding).toBe('20px')
      expect(getComputedStyle(page.getByTestId('popup').element()).fontSize).toBe('18px')
      expect(getComputedStyle(page.getByTestId('popup').element()).backgroundColor).toBe(
        'rgb(45, 65, 85)'
      )
      expect(getComputedStyle(page.getByTestId('positioner').element()).zIndex).toBe('71')
      expect(getComputedStyle(page.getByTestId('arrow').element()).width).toBe('12px')
      expect(
        getComputedStyle(page.getByTestId('popup').element().querySelector('kbd')!).borderRadius
      ).toBe('0px')
      await screen.unmount()
      document.documentElement.classList.remove('dark')
    })
  }
})
