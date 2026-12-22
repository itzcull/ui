import { assignInlineVars } from '@vanilla-extract/dynamic'
import { page } from 'vitest/browser'
import { render } from 'vitest-browser-react'
import {
  Sidebar,
  SidebarMenuSkeleton,
  SidebarProvider,
  SidebarTrigger,
  sidebarVars
} from '@cullenlabs/ui/sidebar'
import '@cullenlabs/ui/styles.css'

// Exercise the public components in a real browser: CSS variable assignments
// only work when the generated stylesheet and React inline styles agree.
describe('sidebar sizing', () => {
  beforeEach(async () => {
    await page.viewport(1024, 768)
  })

  afterEach(async () => {
    await page.viewport(1024, 768)
  })

  it('uses the desktop width and collapses to an icon rail', async () => {
    const screen = await render(
      <SidebarProvider>
        <Sidebar collapsible="icon" aria-label="Navigation" role="navigation" />
        <SidebarTrigger />
      </SidebarProvider>
    )
    const navigation = screen.getByRole('navigation', { name: 'Navigation' })

    await expect.element(navigation).toHaveStyle({ width: '256px' })
    await screen.getByRole('button', { name: 'Toggle Sidebar' }).click()
    await expect.element(navigation).toHaveStyle({ width: '48px' })
  })

  it('lets consumers override expanded and icon widths using exported variables', async () => {
    const screen = await render(
      <SidebarProvider
        style={assignInlineVars({
          [sidebarVars.width]: '320px',
          [sidebarVars.iconWidth]: '64px'
        })}
      >
        <Sidebar collapsible="icon" aria-label="Navigation" role="navigation" />
        <SidebarTrigger />
      </SidebarProvider>
    )
    const navigation = screen.getByRole('navigation', { name: 'Navigation' })

    await expect.element(navigation).toHaveStyle({ width: '320px' })
    await screen.getByRole('button', { name: 'Toggle Sidebar' }).click()
    await expect.element(navigation).toHaveStyle({ width: '64px' })
  })

  it('uses the mobile width inside the portaled sheet', async () => {
    await page.viewport(375, 768)
    const screen = await render(
      <SidebarProvider>
        <Sidebar>Mobile navigation</Sidebar>
        <SidebarTrigger />
      </SidebarProvider>
    )

    await screen.getByRole('button', { name: 'Toggle Sidebar' }).click()
    await expect.element(page.getByRole('dialog', { name: 'Sidebar' })).toHaveStyle({
      width: '288px'
    })
  })

  it('limits skeleton text to its per-instance randomized width', async () => {
    const screen = await render(<SidebarMenuSkeleton />)
    const text = screen.container.querySelector('[data-sidebar="menu-skeleton-text"]')
    expect(text).not.toBeNull()
    if (!text) throw new Error('Expected skeleton text')

    const maxWidth = getComputedStyle(text).maxWidth
    expect(maxWidth).toMatch(/^\d+%$/)
    expect(Number.parseFloat(maxWidth)).toBeGreaterThanOrEqual(50)
    expect(Number.parseFloat(maxWidth)).toBeLessThan(90)
  })
})
