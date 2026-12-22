import { createRef, useState } from 'react'
import { userEvent } from 'vitest/browser'
import { DirectionProvider } from '@cullenlabs/ui/direction-provider'
import * as Public from '@cullenlabs/ui/tabs'
import { Tabs } from '@cullenlabs/ui/tabs'
import { Tabs as NativeTabs } from '@base-ui/react/tabs'
import '@cullenlabs/ui/styles.css'
import { render } from 'vitest-browser-react'

// The public boundary promises presentation on the actual SDK parts, not recipe names.
const indicatorStyle = {
  position: 'absolute',
  left: 'var(--active-tab-left)',
  top: 'var(--active-tab-top)',
  width: 'var(--active-tab-width)',
  height: 'var(--active-tab-height)',
  pointerEvents: 'none',
  borderBottom: '2px solid currentColor',
  boxSizing: 'border-box'
} as const
it('gives a manual tab list a 36px surface and leaves the active content explicit', async () => {
  const screen = await render(
    <Tabs.Root defaultValue="notes">
      <Tabs.List aria-label="Workspace">
        <Tabs.Tab value="notes">Notes</Tabs.Tab>
        <Tabs.Tab value="history">History</Tabs.Tab>
      </Tabs.List>
      <Tabs.Panel value="notes">Your notes</Tabs.Panel>
      <Tabs.Panel value="history">Your history</Tabs.Panel>
    </Tabs.Root>
  )
  const list = screen.getByRole('tablist').element()
  expect(getComputedStyle(list).height).toBe('36px')
  expect(getComputedStyle(list.parentElement!).display).toBe('flex')
  expect(getComputedStyle(list.parentElement!).gap).toBe('8px')
  const notesPanel = screen.getByRole('tabpanel', { name: 'Notes', exact: true }).element()
  await screen.getByRole('tab', { name: 'History', exact: true }).click()
  await expect
    .element(screen.getByRole('tabpanel', { name: 'History', exact: true }))
    .toHaveTextContent('Your history')
  // Native exit completion unmounts the outgoing default panel; inert is not absence.
  await expect.poll(() => notesPanel.isConnected).toBe(false)
  expect(list.children).toHaveLength(2)
  expect(list.hasAttribute('data-slot')).toBe(false)
  expect(Object.keys(Public)).toEqual(['Tabs'])
  expect(Object.keys(Tabs).sort()).toEqual(['Indicator', 'List', 'Panel', 'Root', 'Tab'])
})

it.each([
  ['horizontal', 'ltr', '{ArrowRight}', '{ArrowLeft}'],
  ['horizontal', 'rtl', '{ArrowLeft}', '{ArrowRight}'],
  ['vertical', 'ltr', '{ArrowDown}', '{ArrowUp}']
] as const)(
  'keeps %s %s arrow focus separate from manual activation and supports endpoints',
  async (orientation, direction, next, previous) => {
    const root = createRef<HTMLDivElement>()
    const screen = await render(
      <DirectionProvider direction={direction}>
        <div dir={direction}>
          <button>Before</button>
          <Tabs.Root ref={root} orientation={orientation} defaultValue="first">
            <Tabs.List aria-label="Navigation">
              <Tabs.Tab value="first">First</Tabs.Tab>
              <Tabs.Tab value="second">Second</Tabs.Tab>
              <Tabs.Tab value="third">Third</Tabs.Tab>
            </Tabs.List>
            <Tabs.Panel value="first">First content</Tabs.Panel>
            <Tabs.Panel value="second">Second content</Tabs.Panel>
            <Tabs.Panel value="third">Third content</Tabs.Panel>
          </Tabs.Root>
        </div>
      </DirectionProvider>
    )
    const first = screen.getByRole('tab', { name: 'First', exact: true })
    const second = screen.getByRole('tab', { name: 'Second', exact: true })
    const third = screen.getByRole('tab', { name: 'Third', exact: true })
    await screen.getByRole('button', { name: 'Before', exact: true }).click()
    await userEvent.tab()
    await expect.element(first).toHaveFocus()
    await userEvent.keyboard(next)
    await expect.element(second).toHaveFocus()
    await expect.element(first).toHaveAttribute('aria-selected', 'true')
    await userEvent.keyboard('{Enter}')
    await expect.element(second).toHaveAttribute('aria-selected', 'true')
    await expect
      .element(screen.getByRole('tabpanel', { name: 'Second', exact: true }))
      .toHaveTextContent('Second content')
    await expect.poll(() => root.current?.querySelectorAll('[role=tabpanel]').length).toBe(1)
    await userEvent.keyboard('{End}')
    await expect.element(third).toHaveFocus()
    await expect.element(second).toHaveAttribute('aria-selected', 'true')
    await userEvent.keyboard(next)
    await expect.element(first).toHaveFocus()
    await userEvent.keyboard(previous)
    await expect.element(third).toHaveFocus()
    await userEvent.keyboard(' ')
    await expect.element(third).toHaveAttribute('aria-selected', 'true')
    await expect.element(screen.getByRole('tabpanel', { name: 'Third', exact: true })).toBeVisible()
    await expect.poll(() => root.current?.querySelectorAll('[role=tabpanel]').length).toBe(1)
    await userEvent.keyboard('{Home}')
    await expect.element(first).toHaveFocus()
    await expect.element(third).toHaveAttribute('aria-selected', 'true')
  }
)

it.each([false, true])(
  'allows disabled focus without activation, automatic=%s, and stops nonlooping focus at endpoints',
  async (automatic) => {
    const root = createRef<HTMLDivElement>()
    const screen = await render(
      <Tabs.Root ref={root} defaultValue="first">
        <Tabs.List aria-label="Availability" activateOnFocus={automatic} loopFocus={false}>
          <Tabs.Tab value="first">First</Tabs.Tab>
          <Tabs.Tab value="disabled" disabled>
            Disabled
          </Tabs.Tab>
          <Tabs.Tab value="third">Third</Tabs.Tab>
        </Tabs.List>
        <Tabs.Panel value="first">First content</Tabs.Panel>
        <Tabs.Panel value="disabled">Disabled content</Tabs.Panel>
        <Tabs.Panel value="third">Third content</Tabs.Panel>
      </Tabs.Root>
    )
    const first = screen.getByRole('tab', { name: 'First', exact: true })
    const disabled = screen.getByRole('tab', { name: 'Disabled', exact: true })
    const third = screen.getByRole('tab', { name: 'Third', exact: true })
    await first.click()
    await userEvent.keyboard('{ArrowLeft}')
    await expect.element(first).toHaveFocus()
    await userEvent.keyboard('{ArrowRight}')
    await expect.element(disabled).toHaveFocus()
    await expect.element(disabled).toHaveAttribute('aria-disabled', 'true')
    expect(disabled.element().hasAttribute('disabled')).toBe(false)
    for (const key of ['{Enter}', ' ']) {
      await userEvent.keyboard(key)
      await expect.element(first).toHaveAttribute('aria-selected', 'true')
      await expect.element(disabled).toHaveAttribute('aria-selected', 'false')
    }
    await userEvent.keyboard('{ArrowRight}')
    await expect.element(third).toHaveFocus()
    await expect.element(automatic ? third : first).toHaveAttribute('aria-selected', 'true')
    await expect
      .element(screen.getByRole('tabpanel', { name: automatic ? 'Third' : 'First', exact: true }))
      .toBeVisible()
    await expect.poll(() => root.current?.querySelectorAll('[role=tabpanel]').length).toBe(1)
    await userEvent.keyboard('{ArrowRight}')
    await expect.element(third).toHaveFocus()
    await userEvent.keyboard('{Enter}')
    await expect.element(third).toHaveAttribute('aria-selected', 'true')
    await expect.element(screen.getByRole('tabpanel', { name: 'Third', exact: true })).toBeVisible()
    await expect.poll(() => root.current?.querySelectorAll('[role=tabpanel]').length).toBe(1)
    await first.click()
    await expect.element(first).toHaveAttribute('aria-selected', 'true')
    await expect.element(screen.getByRole('tabpanel', { name: 'First', exact: true })).toBeVisible()
    await expect.poll(() => root.current?.querySelectorAll('[role=tabpanel]').length).toBe(1)
  }
)

const objectValue = { document: 'notes' }
function ControlledTabs() {
  const [value, setValue] = useState<unknown>(null)
  return (
    <>
      <button onClick={() => setValue(null)}>Clear selection</button>
      <output aria-label="Value kind">{value === null ? 'none' : typeof value}</output>
      <Tabs.Root value={value} onValueChange={setValue}>
        <Tabs.List aria-label="Value kinds">
          <Tabs.Tab value={0}>Zero</Tabs.Tab>
          <Tabs.Tab value={false}>Boolean</Tabs.Tab>
          <Tabs.Tab value={objectValue}>Object</Tabs.Tab>
        </Tabs.List>
        <Tabs.Panel value={0}>Numeric content</Tabs.Panel>
        <Tabs.Panel value={false}>Boolean content</Tabs.Panel>
        <Tabs.Panel value={objectValue}>Object content</Tabs.Panel>
      </Tabs.Root>
    </>
  )
}
it('accepts controlled null, zero, boolean and object values without narrowing or stale selection', async () => {
  const screen = await render(<ControlledTabs />)
  for (const tab of screen.getByRole('tab').all())
    await expect.element(tab).toHaveAttribute('aria-selected', 'false')
  for (const [name, kind] of [
    ['Zero', 'number'],
    ['Boolean', 'boolean'],
    ['Object', 'object']
  ]) {
    await screen.getByRole('tab', { name, exact: true }).click()
    await expect
      .element(screen.getByRole('tab', { name, exact: true }))
      .toHaveAttribute('aria-selected', 'true')
    await expect.element(screen.getByRole('status', { name: 'Value kind' })).toHaveTextContent(kind)
    await expect.element(screen.getByRole('tabpanel', { name, exact: true })).toBeVisible()
  }
  const panel = screen.getByRole('tabpanel', { name: 'Object', exact: true }).element()
  await screen.getByRole('button', { name: 'Clear selection' }).click()
  await expect.element(screen.getByRole('status', { name: 'Value kind' })).toHaveTextContent('none')
  await expect.poll(() => panel.isConnected).toBe(false)
  for (const tab of screen.getByRole('tab').all())
    await expect.element(tab).toHaveAttribute('aria-selected', 'false')
})

it.each([
  ['raw', NativeTabs],
  ['public', Tabs]
] as const)(
  '%s reports initial selection once, retains ARIA links and ignores repeated activation',
  async (_source, Parts) => {
    const changes: unknown[] = []
    const screen = await render(
      <Parts.Root
        onValueChange={(value, details) =>
          changes.push({ value, reason: details.reason, direction: details.activationDirection })
        }
      >
        <Parts.List aria-label="Numbers">
          <Parts.Tab value={0}>Zero</Parts.Tab>
          <Parts.Tab value={1}>One</Parts.Tab>
        </Parts.List>
        <Parts.Panel value={0}>Zero content</Parts.Panel>
        <Parts.Panel value={1}>One content</Parts.Panel>
      </Parts.Root>
    )
    const zero = screen.getByRole('tab', { name: 'Zero', exact: true })
    await expect.element(zero).toHaveAttribute('aria-selected', 'true')
    expect(changes).toEqual([{ value: 0, reason: 'initial', direction: 'none' }])
    await zero.click()
    expect(changes).toEqual([{ value: 0, reason: 'initial', direction: 'none' }])
    const one = screen.getByRole('tab', { name: 'One', exact: true })
    await one.click()
    const panel = screen.getByRole('tabpanel', { name: 'One', exact: true })
    await expect.element(panel).toBeVisible()
    await expect.poll(() => one.element().getAttribute('aria-controls')).toBe(panel.element().id)
    expect(panel.element().getAttribute('aria-labelledby')).toBe(one.element().id)
    expect(changes).toEqual([
      { value: 0, reason: 'initial', direction: 'none' },
      { value: 1, reason: 'none', direction: 'right' }
    ])
    await one.click()
    await userEvent.keyboard('{Enter}')
    await userEvent.keyboard(' ')
    expect(changes).toHaveLength(2)
  }
)

it.each([false, true])(
  'preserves an edited panel only when keepMounted=%s',
  async (keepMounted) => {
    const screen = await render(
      <Tabs.Root defaultValue="draft">
        <Tabs.List aria-label="Drafts">
          <Tabs.Tab value="draft">Draft</Tabs.Tab>
          <Tabs.Tab value="other">Other</Tabs.Tab>
        </Tabs.List>
        <Tabs.Panel value="draft" keepMounted={keepMounted} data-testid="draft-panel">
          <label>
            Draft text
            <input defaultValue="Initial" />
          </label>
        </Tabs.Panel>
        <Tabs.Panel value="other">Other content</Tabs.Panel>
      </Tabs.Root>
    )
    await screen.getByRole('textbox', { name: 'Draft text' }).fill('Edited')
    const draft = screen.getByTestId('draft-panel').element()
    await screen.getByRole('tab', { name: 'Other', exact: true }).click()
    await expect.element(screen.getByRole('tabpanel', { name: 'Other', exact: true })).toBeVisible()
    if (keepMounted) {
      await expect.poll(() => draft.hasAttribute('hidden')).toBe(true)
      expect(draft.isConnected).toBe(true)
      expect(getComputedStyle(draft).display).toBe('none')
    } else await expect.poll(() => draft.isConnected).toBe(false)
    const other = screen.getByRole('tabpanel', { name: 'Other', exact: true }).element()
    await screen.getByRole('tab', { name: 'Draft', exact: true }).click()
    await expect
      .element(screen.getByRole('textbox', { name: 'Draft text' }))
      .toHaveValue(keepMounted ? 'Edited' : 'Initial')
    await expect.poll(() => other.isConnected).toBe(false)
  }
)

it('forwards native state callbacks, refs and both render forms to the five explicit elements', async () => {
  const root = createRef<HTMLDivElement>(),
    list = createRef<HTMLDivElement>(),
    tab = createRef<HTMLButtonElement>(),
    panel = createRef<HTMLDivElement>(),
    indicator = createRef<HTMLSpanElement>()
  const states: {
    root: Tabs.Root.State[]
    list: Tabs.List.State[]
    tab: Tabs.Tab.State[]
    panel: Tabs.Panel.State[]
    indicator: Tabs.Indicator.State[]
  } = { root: [], list: [], tab: [], panel: [], indicator: [] }
  let clicks = 0
  const screen = await render(
    <Tabs.Root
      defaultValue="custom"
      ref={root}
      render={<article />}
      className={(state) => {
        states.root.push(state)
        return 'caller-root'
      }}
      style={(state) => ({ marginTop: state.orientation === 'horizontal' ? 13 : 0 })}
    >
      <Tabs.List
        aria-label="Custom"
        ref={list}
        render={(props, state) => <section {...props} title={state.orientation} />}
        className={(state) => {
          states.list.push(state)
          return 'caller-list'
        }}
        style={{ position: 'relative', padding: 7 }}
      >
        <Tabs.Tab
          value="custom"
          ref={tab}
          render={<button />}
          onClick={() => clicks++}
          className={(state) => {
            states.tab.push(state)
            return 'caller-tab'
          }}
          style={(state) => ({ letterSpacing: state.active ? 2 : 0 })}
        >
          Custom
        </Tabs.Tab>
        <Tabs.Tab
          value="other"
          nativeButton={false}
          render={<a href="#other" onClick={(event) => event.preventDefault()} />}
        >
          Other
        </Tabs.Tab>
        <Tabs.Indicator
          ref={indicator}
          render={(props, state) => {
            states.indicator.push(state)
            return <span {...props} />
          }}
          className="caller-indicator"
          style={(state) => ({ ...indicatorStyle, opacity: state.activeTabSize ? 0.7 : 0 })}
        />
      </Tabs.List>
      <Tabs.Panel
        value="custom"
        ref={panel}
        render={<section />}
        className={(state) => {
          states.panel.push(state)
          return 'caller-panel'
        }}
        style={(state) => ({ marginBottom: state.hidden ? 0 : 11 })}
      >
        Custom content
      </Tabs.Panel>
      <Tabs.Panel value="other">Other content</Tabs.Panel>
    </Tabs.Root>
  )
  await expect.poll(() => indicator.current?.getBoundingClientRect().width ?? 0).toBeGreaterThan(0)
  expect([
    root.current?.tagName,
    list.current?.tagName,
    tab.current?.tagName,
    panel.current?.tagName,
    indicator.current?.tagName
  ]).toEqual(['ARTICLE', 'SECTION', 'BUTTON', 'SECTION', 'SPAN'])
  expect(getComputedStyle(root.current!).marginTop).toBe('13px')
  expect(getComputedStyle(list.current!).padding).toBe('7px')
  expect(getComputedStyle(tab.current!).letterSpacing).toBe('2px')
  expect(getComputedStyle(panel.current!).marginBottom).toBe('11px')
  expect(getComputedStyle(indicator.current!).opacity).toBe('0.7')
  for (const [part, values] of Object.entries(states)) {
    expect(values.length, part).toBeGreaterThan(0)
    expect(
      values.every((state) => state.orientation === 'horizontal'),
      part
    ).toBe(true)
  }
  expect(states.tab.some((state) => state.active && !state.disabled)).toBe(true)
  expect(states.panel.some((state) => !state.hidden)).toBe(true)
  expect(states.indicator.some((state) => (state.activeTabSize?.width ?? 0) > 0)).toBe(true)
  await screen.getByRole('tab', { name: 'Custom', exact: true }).click()
  expect(clicks).toBe(1)
  const outgoing = panel.current!
  await screen.getByRole('tab', { name: 'Other', exact: true }).click()
  await expect
    .element(screen.getByRole('tabpanel', { name: 'Other', exact: true }))
    .toHaveTextContent('Other content')
  await expect.poll(() => outgoing.isConnected).toBe(false)
})

function ResizableTabs() {
  const [expanded, setExpanded] = useState(false)
  return (
    <>
      <button onClick={() => setExpanded((value) => !value)}>Resize and relabel</button>
      <Tabs.Root defaultValue="first">
        <Tabs.List
          aria-label="Geometry"
          style={{ position: 'relative', width: expanded ? 300 : 210 }}
        >
          <Tabs.Tab value="first">{expanded ? 'Longer first label' : 'First'}</Tabs.Tab>
          <Tabs.Tab value="second">Second</Tabs.Tab>
          <Tabs.Indicator data-testid="indicator" renderBeforeHydration style={indicatorStyle} />
        </Tabs.List>
        <Tabs.Panel value="first">First content</Tabs.Panel>
        <Tabs.Panel value="second">Second content</Tabs.Panel>
      </Tabs.Root>
    </>
  )
}
it('measures the active indicator after real selection, list resizing and changed labels', async () => {
  const screen = await render(<ResizableTabs />)
  const indicator = screen.getByTestId('indicator').element()
  const measure = (name: string) => {
    const tab = screen.getByRole('tab', { name, exact: true }).element().getBoundingClientRect()
    const mark = indicator.getBoundingClientRect()
    return Math.max(
      Math.abs(tab.x - mark.x),
      Math.abs(tab.y - mark.y),
      Math.abs(tab.width - mark.width),
      Math.abs(tab.height - mark.height)
    )
  }
  await expect.poll(() => indicator.getBoundingClientRect().width).toBeGreaterThan(0)
  await expect.poll(() => measure('First')).toBeLessThan(1)
  const before = indicator.getBoundingClientRect().width
  await screen.getByRole('button', { name: 'Resize and relabel' }).click()
  await expect.poll(() => measure('Longer first label')).toBeLessThan(1)
  await expect.poll(() => indicator.getBoundingClientRect().width).toBeGreaterThan(before)
  await screen.getByRole('tab', { name: 'Second', exact: true }).click()
  await expect.element(screen.getByRole('tabpanel', { name: 'Second', exact: true })).toBeVisible()
  await expect.poll(() => measure('Second')).toBeLessThan(1)
})

it.each(['light', 'dark'])(
  'isolates nested default and line variants using each part’s own orientation in %s',
  async (theme) => {
    document.documentElement.classList.toggle('dark', theme === 'dark')
    try {
      const screen = await render(
        <Tabs.Root defaultValue="outer" orientation="vertical">
          <Tabs.List aria-label="Outer" variant="line">
            <Tabs.Tab value="outer">Outer</Tabs.Tab>
            <Tabs.Tab value="other">Other outer</Tabs.Tab>
            <Tabs.Root defaultValue="inner">
              <Tabs.List aria-label="Inner">
                <Tabs.Tab value="inner">Inner</Tabs.Tab>
                <Tabs.Tab value="next">Next inner</Tabs.Tab>
              </Tabs.List>
              <Tabs.Panel value="inner">Inner content</Tabs.Panel>
              <Tabs.Panel value="next">Next content</Tabs.Panel>
            </Tabs.Root>
          </Tabs.List>
          <Tabs.Panel value="outer">Outer content</Tabs.Panel>
          <Tabs.Panel value="other">Other content</Tabs.Panel>
        </Tabs.Root>
      )
      const outer = screen.getByRole('tab', { name: 'Outer', exact: true }).element()
      const inner = screen.getByRole('tab', { name: 'Inner', exact: true }).element()
      const outerList = screen.getByRole('tablist', { name: 'Outer', exact: true }).element()
      const innerList = screen.getByRole('tablist', { name: 'Inner', exact: true }).element()
      expect(getComputedStyle(outerList).flexDirection).toBe('column')
      expect(getComputedStyle(innerList).flexDirection).toBe('row')
      expect(getComputedStyle(innerList).height).toBe('36px')
      expect(getComputedStyle(outer).justifyContent).toBe('flex-start')
      expect(getComputedStyle(inner).justifyContent).toBe('center')
      await expect.poll(() => getComputedStyle(outer, '::after').opacity).toBe('1')
      expect(getComputedStyle(inner, '::after').opacity).toBe('0')
      expect(getComputedStyle(outer).backgroundColor).toBe('rgba(0, 0, 0, 0)')
      expect(getComputedStyle(inner).backgroundColor).not.toBe('rgba(0, 0, 0, 0)')
      expect(getComputedStyle(outer, '::after').width).toBe('2px')
      expect(getComputedStyle(inner, '::after').height).toBe('2px')
      await screen.getByRole('tab', { name: 'Next inner', exact: true }).click()
      await expect
        .element(screen.getByRole('tabpanel', { name: 'Next inner', exact: true }))
        .toBeVisible()
      expect(outer.getAttribute('aria-selected')).toBe('true')
      for (const element of [outerList, innerList, outer, inner]) {
        expect(element.hasAttribute('data-slot')).toBe(false)
        expect(element.hasAttribute('data-variant')).toBe(false)
        expect(element.hasAttribute('variant')).toBe(false)
      }
    } finally {
      document.documentElement.classList.remove('dark')
    }
  }
)

it('lets an uncontrolled Root cancel one selection while allowing an independent selection', async () => {
  const screen = await render(
    <Tabs.Root
      defaultValue="first"
      onValueChange={(value, details) => {
        if (value === 'blocked') details.cancel()
      }}
    >
      <Tabs.List aria-label="Root policy">
        <Tabs.Tab value="first">First</Tabs.Tab>
        <Tabs.Tab value="blocked">Blocked</Tabs.Tab>
        <Tabs.Tab value="allowed">Allowed</Tabs.Tab>
      </Tabs.List>
      <Tabs.Panel value="first">First content</Tabs.Panel>
      <Tabs.Panel value="blocked">Blocked content</Tabs.Panel>
      <Tabs.Panel value="allowed">Allowed content</Tabs.Panel>
    </Tabs.Root>
  )
  await screen.getByRole('tab', { name: 'Allowed', exact: true }).click()
  await expect
    .element(screen.getByRole('tab', { name: 'Allowed', exact: true }))
    .toHaveAttribute('aria-selected', 'true')
  await screen.getByRole('tab', { name: 'Blocked', exact: true }).click()
  await expect
    .element(screen.getByRole('tab', { name: 'Blocked', exact: true }))
    .toHaveAttribute('aria-selected', 'false')
  await expect
    .element(screen.getByRole('tab', { name: 'Allowed', exact: true }))
    .toHaveAttribute('aria-selected', 'true')
})

it('lets a native Tab click veto selection without Root cancellation or focus activation', async () => {
  const screen = await render(
    <Tabs.Root defaultValue="first">
      <Tabs.List aria-label="Tab policy">
        <Tabs.Tab value="first">First</Tabs.Tab>
        <Tabs.Tab value="blocked" onClick={(event) => event.preventBaseUIHandler()}>
          Blocked
        </Tabs.Tab>
        <Tabs.Tab value="allowed">Allowed</Tabs.Tab>
      </Tabs.List>
      <Tabs.Panel value="first">First content</Tabs.Panel>
      <Tabs.Panel value="blocked">Blocked content</Tabs.Panel>
      <Tabs.Panel value="allowed">Allowed content</Tabs.Panel>
    </Tabs.Root>
  )
  await screen.getByRole('tab', { name: 'Allowed', exact: true }).click()
  await expect
    .element(screen.getByRole('tab', { name: 'Allowed', exact: true }))
    .toHaveAttribute('aria-selected', 'true')
  await screen.getByRole('tab', { name: 'Blocked', exact: true }).click()
  await expect
    .element(screen.getByRole('tab', { name: 'Blocked', exact: true }))
    .toHaveAttribute('aria-selected', 'false')
  await expect
    .element(screen.getByRole('tab', { name: 'Allowed', exact: true }))
    .toHaveAttribute('aria-selected', 'true')
})
