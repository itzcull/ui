import { createRef, useRef } from 'react'
import { Toast } from '@cullenlabs/ui/toast'
import { Toast as NativeToast } from '@base-ui/react/toast'
import '@cullenlabs/ui/styles.css'
import { page } from 'vitest/browser'
import { render } from 'vitest-browser-react'

interface AnchoredNotificationsProps {
  parts: typeof Toast
  anchorSource: 'toast' | 'positioner'
}

// A caller can supply either public anchor API. No caller geometry repair is needed.
function AnchoredNotifications({ parts: Parts, anchorSource }: AnchoredNotificationsProps) {
  const anchor = useRef<HTMLButtonElement>(null)
  const manager = Parts.useToastManager()
  return (
    <>
      <button
        ref={anchor}
        style={{ margin: 150 }}
        onClick={() =>
          manager.add({
            title: `Copied ${manager.toasts.length + 1}`,
            description: 'Link ready to share',
            timeout: 0,
            positionerProps:
              anchorSource === 'toast'
                ? { anchor: anchor.current, side: 'bottom', sideOffset: 8 }
                : undefined
          })
        }
      >
        Copy link
      </button>
      <Parts.Portal>
        <Parts.Viewport>
          {manager.toasts.map((toast) => (
            <Parts.Positioner
              key={toast.id}
              toast={toast}
              {...(anchorSource === 'positioner'
                ? { anchor: anchor.current, side: 'bottom', sideOffset: 8 }
                : {})}
              data-testid={`positioner-${toast.id}`}
            >
              <Parts.Root toast={toast}>
                <Parts.Content data-testid={`content-${toast.id}`}>
                  <div>
                    <Parts.Title style={{ margin: 0 }} />
                    <Parts.Description style={{ margin: 0 }} />
                  </div>
                  <Parts.Close>Close</Parts.Close>
                </Parts.Content>
              </Parts.Root>
            </Parts.Positioner>
          ))}
        </Parts.Viewport>
      </Parts.Portal>
    </>
  )
}

for (const mode of ['native', 'styled'] as const) {
  it.each(['toast', 'positioner'] as const)(
    `keeps ${mode} anchored notifications readable and below their %s-provided anchor`,
    async (anchorSource) => {
      await page.viewport(1280, 900)
      const Parts = mode === 'native' ? NativeToast : Toast
      const screen = await render(
        <Parts.Provider>
          <AnchoredNotifications parts={Parts} anchorSource={anchorSource} />
        </Parts.Provider>
      )
      const anchor = screen.getByRole('button', { name: 'Copy link' })
      await anchor.click()
      const notification = screen.getByRole('dialog', { name: 'Copied 1' })
      await expect.element(notification).toBeVisible()
      await expect
        .poll(() => {
          const card = notification.element().getBoundingClientRect()
          const button = anchor.element().getBoundingClientRect()
          return card.top - button.bottom
        })
        .toBeCloseTo(8, 0)
      const card = notification.element().getBoundingClientRect()
      expect(card.width).toBeGreaterThan(100)
      expect(card.height).toBeGreaterThan(20)
      expect(card.left).toBeGreaterThanOrEqual(0)
      expect(card.right).toBeLessThanOrEqual(1280)
      const positioner = notification.element().parentElement!
      expect(positioner.getBoundingClientRect().width).toBeCloseTo(card.width, 0)
      expect(positioner.getBoundingClientRect().height).toBeCloseTo(card.height, 0)
      await notification.hover()
      await notification.getByRole('button', { name: 'Close', exact: true }).click()
      await expect.element(notification).not.toBeInTheDocument()
    }
  )
}

it('preserves Positioner ref, rendering, state class and inline style extension', async () => {
  const manager = Toast.createToastManager()
  const anchor = createRef<HTMLButtonElement>()
  const positioner = createRef<HTMLDivElement>()
  function Notifications() {
    const { toasts } = Toast.useToastManager()
    return (
      <Toast.Portal>
        <Toast.Viewport>
          {toasts.map((toast) => (
            <Toast.Positioner
              key={toast.id}
              toast={toast}
              ref={positioner}
              anchor={anchor.current}
              side="bottom"
              sideOffset={8}
              render={<section />}
              className={(state) => `caller-${state.side}`}
              style={() => ({ width: 320 })}
            >
              <Toast.Root toast={toast}>
                <Toast.Content>
                  <Toast.Title />
                  <Toast.Close>Close</Toast.Close>
                </Toast.Content>
              </Toast.Root>
            </Toast.Positioner>
          ))}
        </Toast.Viewport>
      </Toast.Portal>
    )
  }
  const screen = await render(
    <Toast.Provider toastManager={manager}>
      <button
        ref={anchor}
        style={{ margin: 150 }}
        onClick={() => manager.add({ title: 'Custom anchor', timeout: 0 })}
      >
        Notify
      </button>
      <Notifications />
    </Toast.Provider>
  )
  await screen.getByRole('button', { name: 'Notify', exact: true }).click()
  const notification = screen.getByRole('dialog', { name: 'Custom anchor' })
  await expect.element(notification).toBeVisible()
  expect(positioner.current).toBe(notification.element().parentElement)
  expect(positioner.current?.tagName).toBe('SECTION')
  expect(positioner.current?.classList.contains('caller-bottom')).toBe(true)
  expect(getComputedStyle(positioner.current!).width).toBe('320px')
  await notification.hover()
  await notification.getByRole('button', { name: 'Close', exact: true }).click()
  await expect.element(notification).not.toBeInTheDocument()
  expect(positioner.current).toBeNull()
})
