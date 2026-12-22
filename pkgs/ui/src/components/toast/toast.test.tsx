import { createRef, useState } from 'react'
import { Toast, type ToastManager } from '@cullenlabs/ui/toast'
import { page, userEvent } from 'vitest/browser'
import '@cullenlabs/ui/styles.css'
import { render } from 'vitest-browser-react'

// Public composition is the contract, not private recipes or a mocked notification store.
function Notifications() {
  const manager = Toast.useToastManager()
  return (
    <>
      <button
        onClick={() =>
          manager.add({ title: 'Saved', description: 'Your draft is ready.', timeout: 0 })
        }
      >
        Notify
      </button>
      <Toast.Portal>
        <Toast.Viewport data-testid="viewport">
          {manager.toasts.map((toast) => (
            <Toast.Root key={toast.id} toast={toast}>
              <Toast.Content>
                <div>
                  <Toast.Title />
                  <Toast.Description />
                </div>
                <Toast.Action>Undo</Toast.Action>
                <Toast.Close aria-label="Dismiss notification">×</Toast.Close>
              </Toast.Content>
            </Toast.Root>
          ))}
        </Toast.Viewport>
      </Toast.Portal>
    </>
  )
}

it('presents an explicitly added notification in a bottom stack with compact reachable actions', async () => {
  const screen = await render(
    <Toast.Provider>
      <Notifications />
    </Toast.Provider>
  )
  await screen.getByRole('button', { name: 'Notify', exact: true }).click()
  const notification = screen.getByRole('dialog', { name: 'Saved' })
  await expect.element(notification).toBeVisible()
  await expect.element(notification).toHaveAccessibleDescription('Your draft is ready.')
  expect(getComputedStyle(screen.getByTestId('viewport').element()).position).toBe('fixed')
  expect(getComputedStyle(notification.element()).position).toBe('absolute')
  expect(
    screen.getByRole('button', { name: 'Undo' }).element().getBoundingClientRect().height
  ).toBe(32)
})

type ProjectData = { project: string }

interface ProjectNotificationsProps {
  external?: ToastManager<ProjectData>
  name?: string
  side?: 'left' | 'right'
  vetoClose?: boolean
}
function ProjectNotifications({
  external,
  name = 'Project',
  side = 'right',
  vetoClose = false
}: ProjectNotificationsProps) {
  const hook = Toast.useToastManager<ProjectData>()
  const manager = external ?? hook
  const [actions, setActions] = useState(0)
  const [events, setEvents] = useState<string[]>([])
  const [latest, setLatest] = useState('')
  const record = (event: string) => setEvents((previous) => [...previous, event])
  return (
    <>
      <button
        onClick={() =>
          setLatest(
            manager.add({
              title: `${name} saved`,
              description: 'Ready to review',
              data: { project: 'Draft' },
              timeout: 0,
              onClose: () => record('closed'),
              onRemove: () => record('removed')
            })
          )
        }
      >
        {name} add
      </button>
      <button
        onClick={() =>
          manager.update(latest, {
            title: `${name} updated`,
            description: 'Revision ready',
            data: { project: 'Revision' }
          })
        }
      >
        {name} update
      </button>
      <button
        onClick={() =>
          manager.add({
            title: `${name} timed`,
            timeout: 300,
            onClose: () => record('timer closed'),
            onRemove: () => record('timer removed')
          })
        }
      >
        {name} timer
      </button>
      <button
        onClick={() =>
          manager.add({
            title: `${name} urgent`,
            description: 'Check deployment',
            priority: 'high',
            timeout: 0
          })
        }
      >
        {name} urgent
      </button>
      <button onClick={() => manager.close()}>{name} close all</button>
      <output aria-label={`${name} actions`}>{actions}</output>
      <output aria-label={`${name} lifecycle`}>{events.join(',')}</output>
      <output aria-label={`${name} data`}>
        {hook.toasts
          .map((toast) => toast.data?.project)
          .filter(Boolean)
          .join(',')}
      </output>
      <Toast.Portal>
        <Toast.Viewport
          aria-label={`${name} notifications`}
          data-testid={`${name}-viewport`}
          style={side === 'left' ? { left: 16, right: 'auto', width: 260 } : undefined}
        >
          {hook.toasts.map((toast) => (
            <Toast.Root key={toast.id} toast={toast} data-testid={`${name}-${toast.id}`}>
              <Toast.Content>
                <div style={{ minWidth: 0, flex: 1 }}>
                  <Toast.Title />
                  <Toast.Description />
                </div>
                <Toast.Action onClick={() => setActions((value) => value + 1)}>Review</Toast.Action>
                <Toast.Close
                  aria-label={`Dismiss ${name}`}
                  onClick={(event) => {
                    if (vetoClose) event.preventBaseUIHandler()
                  }}
                >
                  ×
                </Toast.Close>
              </Toast.Content>
            </Toast.Root>
          ))}
        </Toast.Viewport>
      </Toast.Portal>
    </>
  )
}

it.each(['hook', 'external'] as const)(
  'adds and updates generic data through the %s manager, performs Action without implicit dismissal and closes through native Close',
  async (mode) => {
    const manager = Toast.createToastManager<ProjectData>()
    const screen = await render(
      <Toast.Provider toastManager={mode === 'external' ? manager : undefined}>
        <ProjectNotifications external={mode === 'external' ? manager : undefined} />
      </Toast.Provider>
    )
    await screen.getByRole('button', { name: 'Project add', exact: true }).click()
    await expect.element(screen.getByRole('dialog', { name: 'Project saved' })).toBeVisible()
    await expect
      .element(screen.getByRole('status', { name: 'Project data' }))
      .toHaveTextContent('Draft')
    await screen.getByRole('button', { name: 'Project update', exact: true }).click()
    const notification = screen.getByRole('dialog', { name: 'Project updated' })
    await expect.element(notification).toHaveAccessibleDescription('Revision ready')
    await expect
      .element(screen.getByRole('status', { name: 'Project data' }))
      .toHaveTextContent('Revision')
    await screen.getByRole('button', { name: 'Review', exact: true }).click()
    await expect
      .element(screen.getByRole('status', { name: 'Project actions' }))
      .toHaveTextContent('1')
    await expect.element(notification).toBeVisible()
    await expect
      .element(screen.getByRole('status', { name: 'Project lifecycle' }))
      .toHaveTextContent('')
    await screen.getByRole('button', { name: 'Dismiss Project', exact: true }).click()
    await expect.element(notification).toHaveAttribute('data-ending-style')
    await expect
      .element(screen.getByRole('status', { name: 'Project lifecycle' }))
      .toHaveTextContent(/^closed$/)
    await expect.element(notification).not.toBeInTheDocument()
    await expect
      .element(screen.getByRole('status', { name: 'Project lifecycle' }))
      .toHaveTextContent(/^closed,removed$/)
    await expect
      .element(screen.getByRole('status', { name: 'Project actions' }))
      .toHaveTextContent('1')
  }
)

it('dismisses timed notifications while timeout-zero notifications persist in an independent provider', async () => {
  const screen = await render(
    <>
      <Toast.Provider>
        <ProjectNotifications name="Persistent" />
      </Toast.Provider>
      <Toast.Provider>
        <ProjectNotifications name="Control" side="left" />
      </Toast.Provider>
    </>
  )
  await screen.getByRole('button', { name: 'Persistent add', exact: true }).click()
  await screen.getByRole('button', { name: 'Control timer', exact: true }).click()
  await expect.element(screen.getByRole('dialog', { name: 'Control timed' })).toBeVisible()
  await expect
    .element(screen.getByRole('status', { name: 'Control lifecycle' }))
    .toHaveTextContent('timer removed')
  await expect.element(screen.getByRole('dialog', { name: 'Persistent saved' })).toBeVisible()
  await expect
    .element(screen.getByRole('status', { name: 'Persistent lifecycle' }))
    .toHaveTextContent('')
})

it.each(['hover', 'focus'] as const)(
  'pauses the %sed provider while an independent provider times out, then resumes on departure',
  async (mode) => {
    const paused = Toast.createToastManager<ProjectData>()
    const control = Toast.createToastManager<ProjectData>()
    const events: string[] = []
    const screen = await render(
      <>
        <Toast.Provider toastManager={paused}>
          <ProjectNotifications name="Paused" external={paused} />
        </Toast.Provider>
        <Toast.Provider toastManager={control}>
          <ProjectNotifications name="Control" external={control} side="left" />
        </Toast.Provider>
      </>
    )
    await screen.getByRole('button', { name: 'Paused add', exact: true }).click()
    const persistent = screen.getByRole('dialog', { name: 'Paused saved' })
    if (mode === 'hover') await persistent.hover()
    else {
      // Only Paused has a toast, so the empty control provider does not handle F6.
      await userEvent.keyboard('{F6}')
      await expect.element(screen.getByTestId('Paused-viewport')).toHaveFocus()
    }
    await expect.element(screen.getByTestId('Paused-viewport')).toHaveAttribute('data-expanded')
    paused.add({
      title: 'Paused timed',
      timeout: 200,
      onRemove: () => events.push('paused removed')
    })
    control.add({
      title: 'Control timed',
      timeout: 400,
      onRemove: () => events.push('control removed')
    })
    await expect.element(screen.getByRole('dialog', { name: 'Paused timed' })).toBeVisible()
    await expect.poll(() => events).toEqual(['control removed'])
    await expect.element(screen.getByRole('dialog', { name: 'Paused timed' })).toBeVisible()
    if (mode === 'hover')
      await screen.getByRole('button', { name: 'Paused add', exact: true }).hover()
    else await userEvent.tab({ shift: true })
    await expect.poll(() => events).toEqual(['control removed', 'paused removed'])
    await expect.element(persistent).toBeVisible()
  }
)

it('measures changing content and unequal expanded cards without overlap, then limits the oldest card', async () => {
  const manager = Toast.createToastManager<ProjectData>()
  const screen = await render(
    <Toast.Provider toastManager={manager} limit={2}>
      <ProjectNotifications external={manager} />
    </Toast.Provider>
  )
  const first = manager.add({ title: 'Short', timeout: 0 })
  const short = screen.getByRole('dialog', { name: 'Short' })
  await expect.element(short).toBeVisible()
  await short.hover()
  const initialHeight = short.element().getBoundingClientRect().height
  manager.update(first, {
    description: <span style={{ display: 'block', height: 120 }}>Expanded details</span>
  })
  await expect
    .poll(() => short.element().getBoundingClientRect().height)
    .toBeGreaterThan(initialHeight + 80)
  const tallHeight = short.element().getBoundingClientRect().height
  manager.add({ title: 'Newest', timeout: 0 })
  const newest = screen.getByRole('dialog', { name: 'Newest' })
  await expect.element(newest).toBeVisible()
  await newest.hover()
  await expect
    .poll(() => {
      const older = short.element().getBoundingClientRect()
      const front = newest.element().getBoundingClientRect()
      return front.top - older.bottom
    })
    .toBeCloseTo(12, 0)
  expect(short.element().getBoundingClientRect().height).toBeCloseTo(tallHeight, 0)
  expect(newest.element().getBoundingClientRect().height).toBeLessThan(tallHeight - 80)
  manager.update(first, { description: 'Short again' })
  await expect
    .poll(() => short.element().getBoundingClientRect().height)
    .toBeLessThan(tallHeight - 80)
  manager.add({ title: 'Third', timeout: 0 })
  await expect.element(short).toHaveAttribute('data-limited')
  await expect.poll(() => getComputedStyle(short.element()).opacity).toBe('0')
  await expect.element(newest).toBeVisible()
  await expect.element(screen.getByRole('dialog', { name: 'Third' })).toBeVisible()
})

it('pauses an already-running countdown on hover while an independent countdown expires, then resumes', async () => {
  await page.viewport(1280, 900)
  const paused = Toast.createToastManager<ProjectData>()
  const control = Toast.createToastManager<ProjectData>()
  const events: string[] = []
  const screen = await render(
    <>
      <Toast.Provider toastManager={paused}>
        <ProjectNotifications name="Paused" />
      </Toast.Provider>
      <Toast.Provider toastManager={control}>
        <ProjectNotifications name="Control" side="left" />
      </Toast.Provider>
    </>
  )
  paused.add({ title: 'Running', timeout: 1200, onClose: () => events.push('paused') })
  control.add({ title: 'Independent', timeout: 1200, onClose: () => events.push('control') })
  const running = screen.getByRole('dialog', { name: 'Running' })
  await expect.element(running).toBeVisible()
  // Let both real countdowns run before entering either viewport.
  await new Promise((resolve) => setTimeout(resolve, 250))
  await running.hover()
  await expect.poll(() => events).toEqual(['control'])
  await expect.element(running).not.toHaveAttribute('data-ending-style')
  await screen.getByRole('button', { name: 'Paused add', exact: true }).hover()
  await expect.poll(() => events).toEqual(['control', 'paused'])
})

it('preserves native Close veto without disabling a permitted Close in another provider', async () => {
  await page.viewport(1280, 900)
  const screen = await render(
    <>
      <Toast.Provider>
        <ProjectNotifications name="Veto" vetoClose />
      </Toast.Provider>
      <Toast.Provider>
        <ProjectNotifications name="Allowed" side="left" />
      </Toast.Provider>
    </>
  )
  await screen.getByRole('button', { name: 'Veto add', exact: true }).click()
  await screen.getByRole('button', { name: 'Allowed add', exact: true }).click()
  await screen.getByRole('dialog', { name: 'Veto saved' }).hover()
  await screen.getByRole('button', { name: 'Dismiss Veto', exact: true }).click()
  await screen.getByRole('dialog', { name: 'Allowed saved' }).hover()
  await screen.getByRole('button', { name: 'Dismiss Allowed', exact: true }).click()
  await expect
    .element(screen.getByRole('dialog', { name: 'Allowed saved' }))
    .not.toBeInTheDocument()
  await expect.element(screen.getByRole('dialog', { name: 'Veto saved' })).toBeVisible()
  await expect.element(screen.getByRole('status', { name: 'Veto lifecycle' })).toHaveTextContent('')
})

it('announces native priorities and settles a promise in place while returning its value', async () => {
  const manager = Toast.createToastManager<ProjectData>()
  const screen = await render(
    <Toast.Provider toastManager={manager}>
      <ProjectNotifications />
    </Toast.Provider>
  )
  let resolve!: (value: string) => void
  const pending = new Promise<string>((done) => {
    resolve = done
  })
  const result = manager.promise(pending, {
    loading: { title: 'Saving', timeout: 0 },
    success: (value) => ({ title: `Saved ${value}`, timeout: 0 }),
    error: 'Save failed'
  })
  const loading = screen.getByRole('dialog', { name: 'Saving' })
  await expect.element(loading).toBeVisible()
  const original = loading.element()
  await expect
    .element(screen.getByTestId('Project-viewport'))
    .toHaveAttribute('aria-live', 'polite')
  resolve('draft')
  await expect(result).resolves.toBe('draft')
  const saved = screen.getByRole('dialog', { name: 'Saved draft' })
  await expect.element(saved).toBeVisible()
  expect(saved.element()).toBe(original)
  const urgent = manager.add({ title: 'Urgent', priority: 'high', timeout: 0 })
  await expect
    .element(screen.getByTestId(`Project-${urgent}`))
    .toHaveAttribute('role', 'alertdialog')
  // Base UI hides the high-priority card from AT while its separate alert announces it.
  await expect.element(screen.getByRole('alert')).toHaveTextContent('Urgent')
})

it.each(['light', 'dark'])(
  'forwards caller rendering, refs, state classes and styles above defaults in %s',
  async (theme) => {
    document.documentElement.classList.toggle('dark', theme === 'dark')
    const manager = Toast.createToastManager()
    const viewport = createRef<HTMLDivElement>()
    const root = createRef<HTMLDivElement>()
    const content = createRef<HTMLDivElement>()
    const title = createRef<HTMLHeadingElement>()
    const description = createRef<HTMLParagraphElement>()
    const action = createRef<HTMLButtonElement>()
    const close = createRef<HTMLButtonElement>()
    function Consumer() {
      const { toasts } = Toast.useToastManager()
      return (
        <Toast.Viewport ref={viewport} className="caller-viewport" style={{ width: 300 }}>
          {toasts.map((toast) => (
            <Toast.Root
              key={toast.id}
              toast={toast}
              ref={root}
              render={<article />}
              className={(state) => (state.expanded ? 'caller-expanded' : 'caller-collapsed')}
              style={() => ({ borderRadius: 3 })}
            >
              <Toast.Content ref={content} className={() => 'caller-content'} style={{ gap: 7 }}>
                <div>
                  <Toast.Title
                    ref={title}
                    render={(props) => <h3 {...props} />}
                    className="caller-title"
                    style={() => ({ fontSize: 19 })}
                  />
                  <Toast.Description
                    ref={description}
                    className={() => 'caller-description'}
                    style={{ color: 'rgb(1, 2, 3)' }}
                  />
                </div>
                <Toast.Action
                  ref={action}
                  className={() => 'caller-action'}
                  style={() => ({ height: 41 })}
                >
                  Act
                </Toast.Action>
                <Toast.Close ref={close} className="caller-close" style={{ width: 43 }}>
                  Close
                </Toast.Close>
              </Toast.Content>
            </Toast.Root>
          ))}
        </Toast.Viewport>
      )
    }
    const screen = await render(
      <Toast.Provider toastManager={manager}>
        <Consumer />
      </Toast.Provider>
    )
    manager.add({ title: 'Custom', description: 'Caller details', timeout: 0 })
    const notification = screen.getByRole('dialog', { name: 'Custom' })
    await expect.element(notification).toBeVisible()
    await notification.hover()
    await expect.element(notification).toHaveClass('caller-expanded')
    expect(root.current).toBe(notification.element())
    expect(root.current?.tagName).toBe('ARTICLE')
    expect(title.current?.tagName).toBe('H3')
    for (const [ref, className] of [
      [viewport, 'caller-viewport'],
      [content, 'caller-content'],
      [title, 'caller-title'],
      [description, 'caller-description'],
      [action, 'caller-action'],
      [close, 'caller-close']
    ] as const) {
      expect(ref.current?.classList.contains(className)).toBe(true)
    }
    expect(getComputedStyle(viewport.current!).width).toBe('300px')
    expect(getComputedStyle(root.current!).borderRadius).toBe('3px')
    expect(getComputedStyle(content.current!).gap).toBe('7px')
    expect(getComputedStyle(title.current!).fontSize).toBe('19px')
    expect(getComputedStyle(description.current!).color).toBe('rgb(1, 2, 3)')
    expect(getComputedStyle(action.current!).height).toBe('41px')
    expect(getComputedStyle(close.current!).width).toBe('43px')
    await screen.getByRole('button', { name: 'Close', exact: true }).click()
    await expect.element(notification).not.toBeInTheDocument()
    expect(root.current).toBeNull()
  }
)
