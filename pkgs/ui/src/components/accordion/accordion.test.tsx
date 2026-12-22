import '../../../fixtures/consumer/src/accordion-consumer.css'
import { createRef, useState, type CSSProperties, type ComponentPropsWithRef } from 'react'
import { userEvent } from 'vitest/browser'
import { render } from 'vitest-browser-react'
import { Accordion } from '@cullenlabs/ui/accordion'
import '@cullenlabs/ui/styles.css'

// Public composition is the consumer boundary. Real Base UI and CSS prove interaction,
// DOM ownership and cascade together; private recipes and generated class names are not contracts.
function Sections(props: Accordion.Root.Props<number>) {
  return (
    <Accordion.Root {...props}>
      {[1, 2, 3].map((number) => (
        <Accordion.Item key={number} value={number} disabled={number === 2}>
          <Accordion.Header>
            <Accordion.Trigger>Section {number}</Accordion.Trigger>
          </Accordion.Header>
          <Accordion.Panel>
            <div style={{ paddingBottom: 16 }}>Answer {number}</div>
          </Accordion.Panel>
        </Accordion.Item>
      ))}
    </Accordion.Root>
  )
}

interface CallbackAccordionItemProps {
  itemRef: Accordion.Item.Props['ref']
  headerRef: Accordion.Header.Props['ref']
  triggerRef: ComponentPropsWithRef<typeof Accordion.Trigger>['ref']
  panelRef: Accordion.Panel.Props['ref']
}

function CallbackAccordionItem({
  itemRef,
  headerRef,
  triggerRef,
  panelRef
}: CallbackAccordionItemProps) {
  return (
    <Accordion.Item
      value={42}
      ref={itemRef}
      className={(state) => (state.open ? 'item-callback' : undefined)}
      style={(state) => ({ opacity: state.open ? 0.9 : 1 })}
      render={<article />}
    >
      <Accordion.Header
        ref={headerRef}
        className={(state) => (state.index === 0 ? 'header-callback' : undefined)}
        style={(state) => ({ margin: state.open ? 0 : 4 })}
        render={<h2 />}
      >
        <Accordion.Trigger
          ref={triggerRef}
          nativeButton={false}
          render={<div />}
          className={(state) => (state.open ? 'trigger-callback' : undefined)}
          style={(state) => ({ letterSpacing: state.open ? 2 : 0 })}
        >
          Question
        </Accordion.Trigger>
      </Accordion.Header>
      <Accordion.Panel
        ref={panelRef}
        className={(state) => (state.open ? 'panel-callback' : undefined)}
        style={(state) => ({ paddingLeft: state.open ? 23 : 0 })}
        render={(props, state) => <div {...props} data-transition={state.transitionStatus} />}
      >
        Answer
      </Accordion.Panel>
    </Accordion.Item>
  )
}

describe('Accordion public composition', () => {
  it('preserves refs, render and both styling callbacks on every part without inserting structure', async () => {
    const root = createRef<HTMLDivElement>()
    const item = createRef<HTMLDivElement>()
    const header = createRef<HTMLHeadingElement>()
    const trigger = createRef<HTMLElement>()
    const panel = createRef<HTMLDivElement>()
    const screen = await render(
      <Accordion.Root
        ref={root}
        defaultValue={[42]}
        className={(state) => (state.value[0] === 42 ? 'root-callback' : undefined)}
        style={(state) => ({ width: state.orientation === 'vertical' ? 300 : 200 })}
        render={(props, state) => <div {...props} data-value={state.value[0]} />}
      >
        <CallbackAccordionItem
          itemRef={item}
          headerRef={header}
          triggerRef={trigger}
          panelRef={panel}
        />
      </Accordion.Root>
    )
    expect(root.current).toBe(screen.container.firstElementChild)
    expect(root.current?.children).toHaveLength(1)
    expect(item.current).toBe(root.current?.firstElementChild)
    expect(item.current?.children).toHaveLength(2)
    expect(header.current).toBe(item.current?.firstElementChild)
    expect(header.current?.tagName).toBe('H2')
    expect(trigger.current).toBe(header.current?.firstElementChild)
    expect(trigger.current?.tagName).toBe('DIV')
    expect(trigger.current?.children).toHaveLength(0)
    expect(panel.current).toBe(item.current?.lastElementChild)
    expect(panel.current?.children).toHaveLength(0)
    expect(screen.container.querySelector('[data-slot], svg')).toBeNull()
    for (const [ref, className] of [
      [root, 'root-callback'],
      [item, 'item-callback'],
      [header, 'header-callback'],
      [trigger, 'trigger-callback'],
      [panel, 'panel-callback']
    ] as const) {
      expect(ref.current?.classList.contains(className)).toBe(true)
      expect(ref.current?.classList.length).toBeGreaterThan(1)
    }
    expect(root.current?.getAttribute('data-value')).toBe('42')
    expect(getComputedStyle(root.current!).width).toBe('300px')
    expect(getComputedStyle(item.current!).opacity).toBe('0.9')
    expect(getComputedStyle(header.current!).margin).toBe('0px')
    expect(getComputedStyle(trigger.current!).letterSpacing).toBe('2px')
    expect(getComputedStyle(panel.current!).paddingLeft).toBe('23px')
    await screen.getByRole('button', { name: 'Question' }).click()
    await expect.element(screen.getByRole('button')).toHaveAttribute('aria-expanded', 'false')
    await expect.poll(() => panel.current).toBeNull()
  })

  it('uses single selection and native Tab navigation, keeping disabled triggers focusable', async () => {
    const screen = await render(<Sections defaultValue={[1]} />)
    const first = screen.getByRole('button', { name: 'Section 1' })
    const last = screen.getByRole('button', { name: 'Section 3' })
    await userEvent.tab()
    await expect.element(first).toHaveFocus()
    await userEvent.keyboard('{ArrowDown}')
    await expect.element(first).toHaveFocus()
    await userEvent.tab()
    const disabled = screen.getByRole('button', { name: 'Section 2' })
    await expect.element(disabled).toHaveFocus()
    await userEvent.keyboard('{Enter}')
    await expect.element(disabled).toHaveAttribute('aria-expanded', 'false')
    await userEvent.tab()
    await expect.element(last).toHaveFocus()
    await userEvent.keyboard('{Enter}')
    await expect.element(last).toHaveAttribute('aria-expanded', 'true')
    await expect.element(first).toHaveAttribute('aria-expanded', 'false')
    await userEvent.tab({ shift: true })
    await expect.element(disabled).toHaveFocus()
    await userEvent.tab({ shift: true })
    await expect.element(first).toHaveFocus()
    await expect.element(screen.getByRole('button', { name: 'Section 2' })).toBeDisabled()
  })

  it('keeps native Tab navigation with deprecated orientation and loop props and disables activation', async () => {
    const screen = await render(<Sections orientation="horizontal" loopFocus={false} />)
    const first = screen.getByRole('button', { name: 'Section 1' })
    const last = screen.getByRole('button', { name: 'Section 3' })
    await userEvent.tab()
    await userEvent.keyboard('{ArrowRight}{Home}{End}')
    await expect.element(first).toHaveFocus()
    await userEvent.tab()
    await userEvent.tab()
    await expect.element(last).toHaveFocus()
    await screen.rerender(<Sections disabled />)
    await expect.element(first).toBeDisabled()
    await expect.element(last).toBeDisabled()
  })

  it('retains controlled numeric values, multiple selection and cancellable root and item event details', async () => {
    const rootDetails: Accordion.Root.ChangeEventDetails[] = []
    const itemDetails: Accordion.Item.ChangeEventDetails[] = []
    function Controlled() {
      const [value, setValue] = useState([1])
      return (
        <>
          <Accordion.Root
            multiple
            value={value}
            onValueChange={(next, details) => {
              rootDetails.push(details)
              if (next.includes(3)) details.cancel()
              else setValue(next)
            }}
          >
            {[1, 2, 3, 4].map((number) => (
              <Accordion.Item
                value={number}
                key={number}
                onOpenChange={(_, details) => {
                  itemDetails.push(details)
                  if (number === 4) details.cancel()
                }}
              >
                <Accordion.Header>
                  <Accordion.Trigger>Choice {number}</Accordion.Trigger>
                </Accordion.Header>
                <Accordion.Panel>Content {number}</Accordion.Panel>
              </Accordion.Item>
            ))}
          </Accordion.Root>
          <output aria-label="Selection">{value.join(',')}</output>
        </>
      )
    }
    const screen = await render(<Controlled />)
    await screen.getByRole('button', { name: 'Choice 2' }).click()
    await expect.element(screen.getByLabelText('Selection')).toHaveTextContent('1,2')
    expect(rootDetails[0].reason).toBe('trigger-press')
    expect(rootDetails[0].event).toBeInstanceOf(MouseEvent)
    expect(itemDetails[0].reason).toBe('trigger-press')
    expect(itemDetails[0].event).toBeInstanceOf(MouseEvent)
    await screen.getByRole('button', { name: 'Choice 3' }).click()
    expect(rootDetails[1].isCanceled).toBe(true)
    await screen.getByRole('button', { name: 'Choice 4' }).click()
    expect(itemDetails[2].isCanceled).toBe(true)
    expect(rootDetails).toHaveLength(2)
    await expect.element(screen.getByLabelText('Selection')).toHaveTextContent('1,2')
    await expect
      .element(screen.getByRole('button', { name: 'Choice 3' }))
      .toHaveAttribute('aria-expanded', 'false')
    await expect
      .element(screen.getByRole('button', { name: 'Choice 4' }))
      .toHaveAttribute('aria-expanded', 'false')
  })

  it('allows an uncontrolled Root to cancel a value change', async () => {
    const screen = await render(
      <Accordion.Root onValueChange={(_, details) => details.cancel()}>
        <Accordion.Item value="a">
          <Accordion.Header>
            <Accordion.Trigger>Root cancellation</Accordion.Trigger>
          </Accordion.Header>
          <Accordion.Panel>Root answer</Accordion.Panel>
        </Accordion.Item>
      </Accordion.Root>
    )
    const trigger = screen.getByRole('button', { name: 'Root cancellation' })
    await trigger.click()
    await expect.element(trigger).toHaveAttribute('aria-expanded', 'false')
    await expect.element(screen.getByText('Root answer')).not.toBeInTheDocument()
  })

  it('allows a consumer click handler to cancel only its trigger without blocking sibling selection', async () => {
    const screen = await render(
      <Accordion.Root>
        <Accordion.Item value="a">
          <Accordion.Header>
            <Accordion.Trigger>Ordinary selection</Accordion.Trigger>
          </Accordion.Header>
          <Accordion.Panel>Ordinary answer</Accordion.Panel>
        </Accordion.Item>
        <Accordion.Item value="b">
          <Accordion.Header>
            <Accordion.Trigger onClick={(event) => event.preventBaseUIHandler()}>
              Click cancellation
            </Accordion.Trigger>
          </Accordion.Header>
          <Accordion.Panel>Click answer</Accordion.Panel>
        </Accordion.Item>
      </Accordion.Root>
    )
    const ordinary = screen.getByRole('button', { name: 'Ordinary selection' })
    const canceled = screen.getByRole('button', { name: 'Click cancellation' })
    await ordinary.click()
    await expect.element(ordinary).toHaveAttribute('aria-expanded', 'true')
    await expect.element(screen.getByText('Ordinary answer')).toBeVisible()
    await canceled.click()
    await expect.element(canceled).toHaveAttribute('aria-expanded', 'false')
    await expect.element(screen.getByText('Click answer')).not.toBeInTheDocument()
    await expect.element(ordinary).toHaveAttribute('aria-expanded', 'true')
  })

  it('animates a consumer-padded panel, then unmounts it; keepMounted preserves content and hiddenUntilFound wins', async () => {
    const screen = await render(<Sections />)
    const trigger = screen.getByRole('button', { name: 'Section 1' })
    expect(screen.getByText('Answer 1').query()).toBeNull()
    await trigger.click()
    const panel = screen.getByRole('region', { name: 'Section 1' })
    await expect.element(panel).toBeVisible()
    expect(getComputedStyle(panel.element()).animationDuration).toBe('0.2s')
    await expect
      .poll(() => panel.element().getBoundingClientRect().height)
      .toBe(panel.element().scrollHeight)
    expect(panel.element().getBoundingClientRect().height).toBeGreaterThan(16)
    await trigger.click()
    await expect.element(panel).toBeInTheDocument()
    expect(getComputedStyle(panel.element()).animationDuration).toBe('0.2s')
    await expect.element(panel).not.toBeInTheDocument()
    await screen.rerender(<Sections keepMounted />)
    const answer = screen.getByText('Answer 1')
    await expect.element(answer).toBeInTheDocument()
    await expect.element(answer).not.toBeVisible()
    await trigger.click()
    await expect.element(answer).toBeVisible()
    await trigger.click()
    await expect.element(answer).not.toBeVisible()
    await expect.element(answer).toBeInTheDocument()
    await screen.rerender(<Sections hiddenUntilFound keepMounted={false} />)
    await expect.element(screen.getByText('Answer 3')).toBeInTheDocument()
    expect(screen.getByText('Answer 3').element().parentElement?.getAttribute('hidden')).toBe(
      'until-found'
    )
  })

  it('allows panel-specific mount policy and natural growth after the opening animation', async () => {
    function Example() {
      const [height, setHeight] = useState(40)
      return (
        <Accordion.Root keepMounted>
          <Accordion.Item>
            <Accordion.Header>
              <Accordion.Trigger>Growing answer</Accordion.Trigger>
            </Accordion.Header>
            <Accordion.Panel keepMounted={false}>
              <div style={{ height }}>
                <button onClick={() => setHeight(100)}>More detail</button>
              </div>
            </Accordion.Panel>
          </Accordion.Item>
          <Accordion.Item>
            <Accordion.Header>
              <Accordion.Trigger>Searchable answer</Accordion.Trigger>
            </Accordion.Header>
            <Accordion.Panel hiddenUntilFound>Searchable content</Accordion.Panel>
          </Accordion.Item>
        </Accordion.Root>
      )
    }
    const screen = await render(<Example />)
    expect(screen.getByRole('button', { name: 'More detail' }).query()).toBeNull()
    expect(screen.getByText('Searchable content').element().getAttribute('hidden')).toBe(
      'until-found'
    )
    await screen.getByRole('button', { name: 'Growing answer' }).click()
    const panel = screen.getByRole('region', { name: 'Growing answer' })
    await expect.poll(() => panel.element().getBoundingClientRect().height).toBe(40)
    await screen.getByRole('button', { name: 'More detail' }).click()
    await expect.poll(() => panel.element().getBoundingClientRect().height).toBe(100)
    await screen.getByRole('button', { name: 'Growing answer' }).click()
    await expect
      .element(screen.getByRole('button', { name: 'More detail' }))
      .not.toBeInTheDocument()
  })

  it.each(['light', 'dark'])(
    'retains theme-aware defaults and visible focus in %s',
    async (theme) => {
      document.documentElement.classList.toggle('dark', theme === 'dark')
      const screen = await render(
        <>
          <span
            data-testid="tokens"
            style={{
              color: 'var(--foreground)',
              border: '1px solid var(--border)',
              backgroundColor: 'color-mix(in oklab, var(--muted) 50%, transparent)'
            }}
          />
          <Sections defaultValue={[1]} aria-label="Default sections" />
        </>
      )
      const tokens = getComputedStyle(screen.getByTestId('tokens').element())
      const root = screen.getByLabelText('Default sections').element()
      const trigger = screen.getByRole('button', { name: 'Section 1' })
      expect(getComputedStyle(root).borderColor).toBe(tokens.borderColor)
      expect(getComputedStyle(root.firstElementChild!).backgroundColor).toBe(tokens.backgroundColor)
      expect(getComputedStyle(trigger.element()).color).toBe(tokens.color)
      expect(getComputedStyle(trigger.element()).paddingLeft).toBe('16px')
      expect(
        getComputedStyle(screen.getByRole('button', { name: 'Section 2' }).element()).opacity
      ).toBe('0.5')
      await userEvent.tab()
      await expect.element(trigger).toHaveFocus()
      await expect.poll(() => getComputedStyle(trigger.element()).boxShadow).not.toBe('none')
    }
  )

  it.each(['light', 'dark'])(
    'allows earlier CSS, state overrides, inline styles and scoped tokens on the actual parts in %s',
    async (theme) => {
      document.documentElement.classList.toggle('dark', theme === 'dark')
      const scope: CSSProperties & { '--border': string; '--foreground': string } = {
        '--border': 'rgb(100, 20, 30)',
        '--foreground': 'rgb(30, 60, 90)'
      }
      const screen = await render(
        <div style={scope}>
          <Accordion.Root
            defaultValue={['a']}
            className="consumer-accordion-root"
            aria-label="Styled"
          >
            <Accordion.Item value="a" className="consumer-accordion-item" data-testid="item">
              <Accordion.Header className="consumer-accordion-header" data-testid="header">
                <Accordion.Trigger className="consumer-accordion-trigger">
                  Styled question
                </Accordion.Trigger>
              </Accordion.Header>
              <Accordion.Panel className="consumer-accordion-panel">
                <span>Direct content</span>
              </Accordion.Panel>
            </Accordion.Item>
            <Accordion.Item disabled>
              <Accordion.Header>
                <Accordion.Trigger className="consumer-accordion-trigger">
                  Disabled
                </Accordion.Trigger>
              </Accordion.Header>
            </Accordion.Item>
            <Accordion.Item>
              <Accordion.Header>
                <Accordion.Trigger style={{ padding: 7 }}>Inline</Accordion.Trigger>
              </Accordion.Header>
            </Accordion.Item>
            <Accordion.Item>
              <Accordion.Header>
                <Accordion.Trigger>Default</Accordion.Trigger>
              </Accordion.Header>
            </Accordion.Item>
          </Accordion.Root>
        </div>
      )
      const root = screen.getByLabelText('Styled', { exact: true })
      const trigger = screen.getByRole('button', { name: 'Styled question' })
      const panel = screen.getByRole('region', { name: 'Styled question' })
      expect(getComputedStyle(root.element()).width).toBe('320px')
      expect(getComputedStyle(root.element()).borderRadius).toBe('4px')
      expect(getComputedStyle(root.element()).borderColor).toBe('rgb(100, 20, 30)')
      expect(getComputedStyle(screen.getByTestId('item').element()).backgroundColor).toBe(
        'rgb(12, 34, 56)'
      )
      expect(getComputedStyle(screen.getByTestId('item').element()).borderBottomWidth).toBe('3px')
      expect(getComputedStyle(screen.getByTestId('header').element()).display).toBe('block')
      expect(getComputedStyle(trigger.element()).paddingLeft).toBe('24px')
      expect(getComputedStyle(trigger.element()).fontSize).toBe('18px')
      expect(getComputedStyle(trigger.element()).backgroundColor).toBe('rgb(20, 40, 60)')
      expect(getComputedStyle(trigger.element()).color).toBe('rgb(210, 220, 230)')
      expect(getComputedStyle(panel.element()).paddingLeft).toBe('24px')
      expect(panel.element().firstElementChild?.tagName).toBe('SPAN')
      expect(
        getComputedStyle(screen.getByRole('button', { name: 'Disabled' }).element()).opacity
      ).toBe('0.8')
      expect(
        getComputedStyle(screen.getByRole('button', { name: 'Inline' }).element()).paddingLeft
      ).toBe('7px')
      expect(
        getComputedStyle(screen.getByRole('button', { name: 'Default' }).element()).color
      ).toBe('rgb(30, 60, 90)')
      await userEvent.tab()
      await expect.element(trigger).toHaveFocus()
      await expect
        .poll(() => getComputedStyle(trigger.element()).borderColor)
        .toBe('rgb(100, 20, 30)')
      expect(getComputedStyle(trigger.element()).boxShadow).toBe('none')
    }
  )
})
