import '@cullenlabs/ui/styles.css'
import { render } from 'vitest-browser-react'
import { ToastContractExample } from '../../../fixtures/consumer/src/toast-example'

it('lets a standalone consumer add readable content and dismiss it with native Close', async () => {
  const screen = await render(<ToastContractExample />)
  await screen.getByRole('button', { name: 'Add fixture notification' }).click()
  const notification = screen.getByRole('dialog', { name: 'Fixture notification' })
  await expect.element(notification).toBeVisible()
  await expect
    .element(notification)
    .toHaveAccessibleDescription('Added by the standalone consumer.')
  await notification.hover()
  await notification.getByRole('button', { name: 'Dismiss fixture notification' }).click()
  await expect.element(notification).not.toBeInTheDocument()
})
