import { page, userEvent } from 'vitest/browser'
import { render } from 'vitest-browser-react'
import { Accordion } from '@cullenlabs/ui/accordion'
import { Button } from '@cullenlabs/ui/button'
import { Dialog } from '@cullenlabs/ui/dialog'
import '@cullenlabs/ui/styles.css'

describe('public component behavior', () => {
  it('supports keyboard focus and activation while skipping disabled actions', async () => {
    const onActivate = vi.fn()
    const screen = await render(
      <>
        <Button onClick={onActivate}>Run workflow</Button>
        <Button disabled>Unavailable action</Button>
      </>
    )
    const enabledAction = screen.getByRole('button', { name: 'Run workflow' })
    const disabledAction = screen.getByRole('button', { name: 'Unavailable action' })

    await userEvent.tab()
    await expect.element(enabledAction).toHaveFocus()
    await userEvent.keyboard('{Enter}')
    expect(onActivate).toHaveBeenCalledOnce()

    await userEvent.tab()
    await expect.element(disabledAction).toBeDisabled()
    await expect.element(disabledAction).not.toHaveFocus()
  })

  it('renders a named dialog in a portal and restores focus when Escape closes it', async () => {
    const screen = await render(
      <Dialog.Root>
        <Dialog.Trigger>Open account settings</Dialog.Trigger>
        <Dialog.Portal>
          <Dialog.Backdrop />
          <Dialog.Popup>
            <Dialog.Title>Account settings</Dialog.Title>
            <Dialog.Description>Update the settings for your account.</Dialog.Description>
            <Dialog.Close>Close dialog</Dialog.Close>
          </Dialog.Popup>
        </Dialog.Portal>
      </Dialog.Root>
    )
    const trigger = screen.getByRole('button', { name: 'Open account settings' })

    await trigger.click()

    const dialog = page.getByRole('dialog', { name: 'Account settings' })
    await expect.element(dialog).toBeVisible()
    await expect.element(page.getByRole('button', { name: 'Close dialog' })).toBeVisible()
    expect(screen.container.contains(dialog.element())).toBe(false)

    await userEvent.keyboard('{Escape}')

    await expect.element(dialog).not.toBeInTheDocument()
    await expect.element(trigger).toHaveFocus()
  })
})

describe('public theme behavior', () => {
  it('provides compatible light and dark values without styling the document body', () => {
    const lightTheme = getComputedStyle(document.documentElement)
    expect(lightTheme.getPropertyValue('--background').trim()).toBe('oklch(1 0 0)')
    expect(lightTheme.getPropertyValue('--font-sans').trim()).toBe('')
    expect(getComputedStyle(document.body).backgroundColor).toBe('rgba(0, 0, 0, 0)')

    document.documentElement.classList.add('dark')

    const darkTheme = getComputedStyle(document.documentElement)
    expect(darkTheme.getPropertyValue('--background').trim()).toBe('oklch(0.141 0.005 285.823)')
  })

  it('keeps shared controls theme-aware and visibly focusable in dark mode', async () => {
    document.documentElement.classList.add('dark')
    const screen = await render(
      <section
        aria-label="Dark theme controls"
        style={{ background: 'var(--background)', color: 'var(--foreground)' }}
      >
        <Button variant="outline">Theme action</Button>
        <Accordion.Root>
          <Accordion.Item value="theme">
            <Accordion.Header>
              <Accordion.Trigger>Theme details</Accordion.Trigger>
            </Accordion.Header>
            <Accordion.Panel>Shared theme content</Accordion.Panel>
          </Accordion.Item>
        </Accordion.Root>
      </section>
    )
    const region = screen.getByRole('region', { name: 'Dark theme controls' })
    const action = screen.getByRole('button', { name: 'Theme action' })
    const disclosure = screen.getByRole('button', { name: 'Theme details' })
    const expectedForeground = getComputedStyle(region.element()).color

    expect(getComputedStyle(action.element()).color).toBe(expectedForeground)
    expect(getComputedStyle(disclosure.element()).color).toBe(expectedForeground)
    expect(getComputedStyle(disclosure.element()).backgroundColor).toBe('rgba(0, 0, 0, 0)')

    await userEvent.tab()
    await expect.element(action).toHaveFocus()
    expect(getComputedStyle(action.element()).boxShadow).not.toBe('none')

    await userEvent.tab()
    await expect.element(disclosure).toHaveFocus()
    expect(getComputedStyle(disclosure.element()).boxShadow).not.toBe('none')
  })
})
