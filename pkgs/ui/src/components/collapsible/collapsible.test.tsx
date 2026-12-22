import '../../../fixtures/consumer/src/collapsible-consumer.css'
import { createRef, useState } from 'react'
import { userEvent } from 'vitest/browser'
import { Collapsible } from '@cullenlabs/ui/collapsible'
import * as Public from '@cullenlabs/ui/collapsible'
import { render } from 'vitest-browser-react'
import '@cullenlabs/ui/styles.css'

// The public package is the boundary: callers own the DOM and all disclosure presentation.
it('exports only the installed parts without adding styling, content or metadata', async () => {
  expect(Object.keys(Public)).toEqual(['Collapsible'])
  expect(Object.keys(Collapsible).sort()).toEqual(['Panel', 'Root', 'Trigger'])
  const screen = await render(
    <Collapsible.Root defaultOpen data-testid="root">
      <Collapsible.Trigger>Details</Collapsible.Trigger>
      <Collapsible.Panel data-testid="panel">Caller content</Collapsible.Panel>
    </Collapsible.Root>
  )
  const root = screen.getByTestId('root').element()
  const trigger = screen.getByRole('button', { name: 'Details' }).element()
  const panel = screen.getByTestId('panel').element()
  expect([root.tagName, trigger.tagName, panel.tagName]).toEqual(['DIV', 'BUTTON', 'DIV'])
  expect(root.children).toHaveLength(2)
  for (const part of [root, trigger, panel]) {
    expect(part.hasAttribute('data-slot')).toBe(false)
    expect(part.className).toBe('')
  }
  expect(trigger.children).toHaveLength(0)
  expect(panel.textContent).toBe('Caller content')
})

it('repeatedly opens and closes independently by pointer, Enter and Space with native associations', async () => {
  const changes: { open: boolean; reason: string; event: string }[] = []
  const screen = await render(
    <>
      <Collapsible.Root
        onOpenChange={(open, details) =>
          changes.push({ open, reason: details.reason, event: details.event.type })
        }
      >
        <Collapsible.Trigger>Toggle details</Collapsible.Trigger>
        <Collapsible.Panel id="details-panel">Details content</Collapsible.Panel>
      </Collapsible.Root>
      <Collapsible.Root defaultOpen>
        <Collapsible.Trigger>Independent</Collapsible.Trigger>
        <Collapsible.Panel>Independent content</Collapsible.Panel>
      </Collapsible.Root>
    </>
  )
  const trigger = screen.getByRole('button', { name: 'Toggle details' })
  await expect.element(trigger).toHaveAttribute('aria-expanded', 'false')
  await expect.element(trigger).not.toHaveAttribute('aria-controls')
  for (const key of [null, '[Enter]', '[Space]']) {
    for (const open of [true, false]) {
      if (key) await userEvent.keyboard(key)
      else await trigger.click()
      await expect.element(trigger).toHaveAttribute('aria-expanded', String(open))
      if (open) {
        await expect.element(trigger).toHaveAttribute('aria-controls', 'details-panel')
        await expect.element(screen.getByText('Details content', { exact: true })).toBeVisible()
      } else {
        await expect
          .element(screen.getByText('Details content', { exact: true }))
          .not.toBeInTheDocument()
        await expect.element(trigger).toHaveFocus()
      }
    }
  }
  expect(changes).toEqual(
    [true, false, true, false, true, false].map((open) => ({
      open,
      reason: 'trigger-press',
      event: 'click'
    }))
  )
  await expect
    .element(screen.getByRole('button', { name: 'Independent' }))
    .toHaveAttribute('aria-expanded', 'true')
})

it('lets the controlled owner update or retain open state', async () => {
  function Example() {
    const [open, setOpen] = useState(true)
    return (
      <>
        <Collapsible.Root open={open} onOpenChange={setOpen}>
          <Collapsible.Trigger>Controlled</Collapsible.Trigger>
          <Collapsible.Panel>Controlled content</Collapsible.Panel>
        </Collapsible.Root>
        <button onClick={() => setOpen(true)}>Open externally</button>
        <Collapsible.Root open={false}>
          <Collapsible.Trigger>Owner keeps closed</Collapsible.Trigger>
          <Collapsible.Panel>Not opened</Collapsible.Panel>
        </Collapsible.Root>
      </>
    )
  }
  const screen = await render(<Example />)
  const trigger = screen.getByRole('button', { name: 'Controlled', exact: true })
  for (const open of [false, true, false]) {
    await trigger.click()
    await expect.element(trigger).toHaveAttribute('aria-expanded', String(open))
  }
  await screen.getByRole('button', { name: 'Open externally' }).click()
  await expect.element(screen.getByText('Controlled content')).toBeVisible()
  await screen.getByRole('button', { name: 'Owner keeps closed' }).click()
  await expect.element(screen.getByText('Not opened')).not.toBeInTheDocument()
})

it('vetoes uncontrolled changes with Root cancel independently of a permitted disclosure', async () => {
  const canceled: boolean[] = []
  const screen = await render(
    <>
      <Collapsible.Root
        onOpenChange={(_open, details) => {
          details.cancel()
          canceled.push(details.isCanceled)
        }}
      >
        <Collapsible.Trigger>Vetoed change</Collapsible.Trigger>
        <Collapsible.Panel>Vetoed content</Collapsible.Panel>
      </Collapsible.Root>
      <Collapsible.Root>
        <Collapsible.Trigger>Permitted change</Collapsible.Trigger>
        <Collapsible.Panel>Permitted content</Collapsible.Panel>
      </Collapsible.Root>
    </>
  )
  const vetoed = screen.getByRole('button', { name: 'Vetoed change' })
  await vetoed.click()
  await expect.element(vetoed).toHaveAttribute('aria-expanded', 'false')
  await userEvent.keyboard('[Enter]')
  await expect.element(vetoed).toHaveAttribute('aria-expanded', 'false')
  expect(canceled).toEqual([true, true])
  const permitted = screen.getByRole('button', { name: 'Permitted change' })
  await permitted.click()
  await expect.element(permitted).toHaveAttribute('aria-expanded', 'true')
  await userEvent.keyboard('[Enter]')
  await expect.element(permitted).toHaveAttribute('aria-expanded', 'false')
})

it('vetoes Trigger behavior without suppressing native click delivery or a permitted disclosure', async () => {
  let clicks = 0
  const screen = await render(
    <>
      <Collapsible.Root>
        <Collapsible.Trigger
          onClick={(event) => {
            clicks++
            event.preventBaseUIHandler()
          }}
        >
          Vetoed trigger
        </Collapsible.Trigger>
        <Collapsible.Panel>Vetoed content</Collapsible.Panel>
      </Collapsible.Root>
      <Collapsible.Root>
        <Collapsible.Trigger>Permitted trigger</Collapsible.Trigger>
        <Collapsible.Panel>Permitted content</Collapsible.Panel>
      </Collapsible.Root>
    </>
  )
  const vetoed = screen.getByRole('button', { name: 'Vetoed trigger' })
  await vetoed.click()
  await expect.element(vetoed).toHaveAttribute('aria-expanded', 'false')
  await userEvent.keyboard('[Space]')
  await expect.element(vetoed).toHaveAttribute('aria-expanded', 'false')
  expect(clicks).toBe(2)
  const permitted = screen.getByRole('button', { name: 'Permitted trigger' })
  await permitted.click()
  await expect.element(permitted).toHaveAttribute('aria-expanded', 'true')
  await userEvent.keyboard('[Space]')
  await expect.element(permitted).toHaveAttribute('aria-expanded', 'false')
})

it('honors Root and Trigger disability and supports explicitly non-native button rendering', async () => {
  const screen = await render(
    <>
      <Collapsible.Root disabled>
        <Collapsible.Trigger>Root disabled</Collapsible.Trigger>
        <Collapsible.Panel>Disabled content</Collapsible.Panel>
      </Collapsible.Root>
      <Collapsible.Root>
        <Collapsible.Trigger disabled>Trigger disabled</Collapsible.Trigger>
        <Collapsible.Panel>Other disabled content</Collapsible.Panel>
      </Collapsible.Root>
      <Collapsible.Root>
        <Collapsible.Trigger nativeButton={false} render={<span />}>
          Custom action
        </Collapsible.Trigger>
        <Collapsible.Panel>Custom content</Collapsible.Panel>
      </Collapsible.Root>
    </>
  )
  for (const name of ['Root disabled', 'Trigger disabled']) {
    const trigger = screen.getByRole('button', { name })
    await expect.element(trigger).toBeDisabled()
    // Base UI keeps disabled disclosure triggers focusable, but activation is inert.
    trigger.element().focus()
    await userEvent.keyboard('[Enter][Space]')
    await expect.element(trigger).toHaveAttribute('aria-expanded', 'false')
  }
  const custom = screen.getByRole('button', { name: 'Custom action' })
  expect(custom.element().tagName).toBe('SPAN')
  await custom.click()
  await expect.element(custom).toHaveAttribute('aria-expanded', 'true')
  await userEvent.keyboard('[Enter]')
  await expect.element(custom).toHaveAttribute('aria-expanded', 'false')
  await userEvent.keyboard('[Space]')
  await expect.element(screen.getByText('Custom content')).toBeVisible()
})

it('unmounts ordinary content but retains kept form state across repeated collapse', async () => {
  const screen = await render(
    <>
      <Collapsible.Root defaultOpen>
        <Collapsible.Trigger>Ordinary</Collapsible.Trigger>
        <Collapsible.Panel>
          <input aria-label="Ordinary draft" defaultValue="initial" />
        </Collapsible.Panel>
      </Collapsible.Root>
      <Collapsible.Root defaultOpen>
        <Collapsible.Trigger>Kept</Collapsible.Trigger>
        <Collapsible.Panel keepMounted data-testid="kept">
          <input aria-label="Kept draft" defaultValue="initial" />
        </Collapsible.Panel>
      </Collapsible.Root>
    </>
  )
  await screen.getByRole('textbox', { name: 'Ordinary draft' }).fill('edited')
  await screen.getByRole('textbox', { name: 'Kept draft' }).fill('edited')
  for (let cycle = 0; cycle < 2; cycle++) {
    await screen.getByRole('button', { name: 'Ordinary', exact: true }).click()
    await screen.getByRole('button', { name: 'Kept', exact: true }).click()
    await expect
      .element(screen.getByRole('textbox', { name: 'Ordinary draft' }))
      .not.toBeInTheDocument()
    await expect.element(screen.getByTestId('kept')).toHaveAttribute('hidden')
    expect(screen.getByTestId('kept').element().querySelector('input')?.value).toBe('edited')
    await screen.getByRole('button', { name: 'Ordinary', exact: true }).click()
    await screen.getByRole('button', { name: 'Kept', exact: true }).click()
    await expect
      .element(screen.getByRole('textbox', { name: 'Ordinary draft' }))
      .toHaveValue('initial')
    await expect.element(screen.getByRole('textbox', { name: 'Kept draft' })).toHaveValue('edited')
  }
})

it('keeps hiddenUntilFound content despite keepMounted false and responds to dispatched beforematch', async () => {
  const changes: { open: boolean; reason: string; event: string }[] = []
  const screen = await render(
    <Collapsible.Root
      onOpenChange={(open, details) =>
        changes.push({ open, reason: details.reason, event: details.event.type })
      }
    >
      <Collapsible.Trigger>Findable</Collapsible.Trigger>
      <Collapsible.Panel keepMounted={false} hiddenUntilFound data-testid="findable">
        Findable content
      </Collapsible.Panel>
    </Collapsible.Root>
  )
  const panel = screen.getByTestId('findable')
  await expect.element(panel).toHaveAttribute('hidden', 'until-found')
  panel.element().dispatchEvent(new Event('beforematch', { bubbles: true }))
  await expect
    .element(screen.getByRole('button', { name: 'Findable' }))
    .toHaveAttribute('aria-expanded', 'true')
  await expect.element(panel).not.toHaveAttribute('hidden')
  expect(changes).toEqual([{ open: true, reason: 'none', event: 'beforematch' }])
  await screen.getByRole('button', { name: 'Findable' }).click()
  await expect.element(panel).toHaveAttribute('hidden', 'until-found')
})

it('forwards exact refs, both render forms, callback and static styling, children and independent native events on all parts', async () => {
  const rootRef = createRef<HTMLDivElement>()
  const triggerRef = createRef<HTMLButtonElement>()
  const panelRef = createRef<HTMLDivElement>()
  const clicks = { root: 0, trigger: 0, panel: 0 }
  const screen = await render(
    <>
      <Collapsible.Root
        defaultOpen
        ref={rootRef}
        data-testid="callback-root"
        render={(props, state) => <div {...props} data-open={state.open} />}
        className={(state) => (state.open ? 'consumer-collapsible-root' : '')}
        style={(state) => ({ padding: state.open ? 17 : 9 })}
        onClick={(event) => {
          if (event.target === event.currentTarget) clicks.root++
        }}
      >
        <Collapsible.Trigger
          ref={triggerRef}
          render={(props, state) => <button {...props} data-open={state.open} />}
          className={(state) => (state.open ? 'consumer-collapsible-trigger' : '')}
          style={(state) => ({ letterSpacing: state.open ? 3 : 1 })}
          onClick={() => clicks.trigger++}
        >
          Callback trigger
        </Collapsible.Trigger>
        <Collapsible.Panel
          ref={panelRef}
          keepMounted
          data-testid="callback-panel"
          render={(props, state) => <div {...props} data-transition={state.transitionStatus} />}
          className={(state) => (state.open ? 'consumer-collapsible-panel' : '')}
          style={(state) => ({ padding: state.open ? 21 : 0 })}
          onClick={() => clicks.panel++}
        >
          Callback content
        </Collapsible.Panel>
      </Collapsible.Root>
      <Collapsible.Root
        defaultOpen
        render={<section />}
        className="consumer-collapsible-root"
        style={{ padding: 19 }}
        data-testid="static-root"
      >
        <Collapsible.Trigger
          render={<button />}
          className="consumer-collapsible-trigger"
          style={{ letterSpacing: 4 }}
        >
          Static trigger
        </Collapsible.Trigger>
        <Collapsible.Panel
          render={<article />}
          className="consumer-collapsible-panel"
          style={{ padding: 23 }}
          data-testid="static-panel"
        >
          Static content
        </Collapsible.Panel>
      </Collapsible.Root>
    </>
  )
  const root = screen.getByTestId('callback-root').element()
  const trigger = screen.getByRole('button', { name: 'Callback trigger' }).element()
  const panel = screen.getByTestId('callback-panel').element()
  expect([rootRef.current, triggerRef.current, panelRef.current]).toEqual([root, trigger, panel])
  expect(root.children).toHaveLength(2)
  expect(getComputedStyle(root).padding).toBe('17px')
  expect(getComputedStyle(trigger).letterSpacing).toBe('3px')
  expect(getComputedStyle(panel).padding).toBe('21px')
  await expect
    .element(screen.getByTestId('callback-panel'))
    .toHaveAttribute('data-transition', 'idle')
  rootRef.current!.click()
  await screen.getByText('Callback content').click()
  await screen.getByRole('button', { name: 'Callback trigger' }).click()
  expect(clicks).toEqual({ root: 1, trigger: 1, panel: 1 })
  expect(root.getAttribute('data-open')).toBe('false')
  expect(trigger.getAttribute('data-open')).toBe('false')
  await expect.element(screen.getByTestId('callback-panel')).toHaveAttribute('hidden')
  expect(screen.getByTestId('static-root').element().tagName).toBe('SECTION')
  expect(screen.getByTestId('static-panel').element().tagName).toBe('ARTICLE')
  expect(getComputedStyle(screen.getByTestId('static-root').element()).padding).toBe('19px')
  expect(
    getComputedStyle(screen.getByRole('button', { name: 'Static trigger' }).element()).letterSpacing
  ).toBe('4px')
  expect(getComputedStyle(screen.getByTestId('static-panel').element()).padding).toBe('23px')
})

it.each(['light', 'dark'])(
  'preserves caller presentation and native hidden without library animation in %s',
  async (theme) => {
    document.documentElement.classList.toggle('dark', theme === 'dark')
    try {
      const screen = await render(
        <>
          <Collapsible.Root
            defaultOpen
            className="consumer-collapsible-root"
            data-testid="styled-root"
          >
            <Collapsible.Trigger className="consumer-collapsible-trigger">
              Styled disclosure
            </Collapsible.Trigger>
            <Collapsible.Panel
              keepMounted
              className="consumer-collapsible-panel"
              data-testid="styled-panel"
            >
              <span style={{ color: 'rgb(90, 30, 70)' }}>Independent content</span>
            </Collapsible.Panel>
          </Collapsible.Root>
          <Collapsible.Root hidden data-testid="hidden-root">
            <Collapsible.Trigger>Hidden root</Collapsible.Trigger>
          </Collapsible.Root>
        </>
      )
      const root = getComputedStyle(screen.getByTestId('styled-root').element())
      expect(root.padding).toBe('13px')
      expect(root.color).toBe('rgb(20, 60, 90)')
      expect(
        getComputedStyle(screen.getByRole('button', { name: 'Styled disclosure' }).element())
          .borderRadius
      ).toBe('3px')
      const panel = getComputedStyle(screen.getByTestId('styled-panel').element())
      expect(panel.padding).toBe('15px')
      expect(panel.animationName).toBe('none')
      expect(panel.transitionDuration).toBe('0s')
      expect(getComputedStyle(screen.getByText('Independent content').element()).color).toBe(
        'rgb(90, 30, 70)'
      )
      await screen.getByRole('button', { name: 'Styled disclosure' }).click()
      await expect.element(screen.getByTestId('styled-panel')).not.toBeVisible()
      await expect.element(screen.getByTestId('hidden-root')).not.toBeVisible()
    } finally {
      document.documentElement.classList.remove('dark')
    }
  }
)
