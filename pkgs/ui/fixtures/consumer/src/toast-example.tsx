import { useState } from 'react'
import { Toast } from '@cullenlabs/ui/toast'
import { Button } from '@cullenlabs/ui/button'

export function ToastContractExample() {
  const [manager] = useState(() => Toast.createToastManager())
  return (
    <section aria-label="Toast contract">
      <h2>Toast consumer source example</h2>
      <p>Caller-owned composition and notification policy.</p>
      <Toast.Provider toastManager={manager}>
        <Button
          onClick={() =>
            manager.add({
              title: 'Fixture notification',
              description: 'Added by the standalone consumer.',
              timeout: 0
            })
          }
        >
          Add fixture notification
        </Button>
        <FixtureNotifications />
      </Toast.Provider>
    </section>
  )
}

function FixtureNotifications() {
  const { toasts } = Toast.useToastManager()
  const [custom, setCustom] = useState(false)
  return (
    <>
      <label>
        <input
          type="checkbox"
          checked={custom}
          onChange={(event) => setCustom(event.target.checked)}
        />{' '}
        Custom fixture styling
      </label>
      <style>{`.fixture-toast-override { border-radius: 5px; border-color: rgb(30, 90, 120); }`}</style>
      <Toast.Portal>
        <Toast.Viewport>
          {toasts.map((toast) => (
            <Toast.Root
              key={toast.id}
              toast={toast}
              className={custom ? 'fixture-toast-override' : undefined}
            >
              <Toast.Content>
                <div>
                  <Toast.Title />
                  <Toast.Description />
                </div>
                <Toast.Close aria-label="Dismiss fixture notification">×</Toast.Close>
              </Toast.Content>
            </Toast.Root>
          ))}
        </Toast.Viewport>
      </Toast.Portal>
    </>
  )
}
