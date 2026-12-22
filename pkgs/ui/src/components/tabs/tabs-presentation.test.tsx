import { Tabs } from '@cullenlabs/ui/tabs'
import { DirectionProvider } from '@cullenlabs/ui/direction-provider'
import { render } from 'vitest-browser-react'
import '@cullenlabs/ui/styles.css'

it.each(['ltr', 'rtl'] as const)(
  'places the vertical line on the panel-facing inline end in %s',
  async (direction) => {
    const screen = await render(
      <DirectionProvider direction={direction}>
        <div dir={direction} style={{ width: 240, padding: 16 }}>
          <Tabs.Root orientation="vertical" defaultValue="first">
            <Tabs.List variant="line" aria-label="Sections">
              <Tabs.Tab value="first">First</Tabs.Tab>
              <Tabs.Tab value="second">Second</Tabs.Tab>
            </Tabs.List>
            <Tabs.Panel value="first">First content</Tabs.Panel>
            <Tabs.Panel value="second">Second content</Tabs.Panel>
          </Tabs.Root>
        </div>
      </DirectionProvider>
    )
    const first = screen.getByRole('tab', { name: 'First' }).element()
    expect(getComputedStyle(first, '::after').insetInlineEnd).toBe('-4px')
    expect(getComputedStyle(first, '::after').width).toBe('2px')
  }
)

it.each(['light', 'dark'])(
  'preserves earlier CSS, inline styles, scoped tokens and hidden geometry in %s',
  async (theme) => {
    const wasDark = document.documentElement.classList.contains('dark')
    const style = document.createElement('style')
    style.textContent = `.tabs-test-scope { --foreground: rgb(30, 60, 90); font-family: monospace; } .tabs-test-list { height: 48px; border-radius: 2px; } .tabs-test-tab { padding-inline: 20px; border-radius: 5px; }`
    document.head.prepend(style)
    document.documentElement.classList.toggle('dark', theme === 'dark')
    try {
      const screen = await render(
        <div className="tabs-test-scope">
          <Tabs.Root defaultValue="first">
            <Tabs.List
              aria-label="Caller list"
              className="tabs-test-list"
              style={{ borderRadius: 3 }}
            >
              <Tabs.Tab value="first" className="tabs-test-tab">
                First
              </Tabs.Tab>
            </Tabs.List>
            <Tabs.Panel value="first" style={{ padding: 11 }}>
              Content
            </Tabs.Panel>
          </Tabs.Root>
          <Tabs.Root hidden data-testid="hidden">
            <Tabs.List>
              <Tabs.Tab value={0}>Hidden</Tabs.Tab>
            </Tabs.List>
          </Tabs.Root>
        </div>
      )
      const list = screen.getByRole('tablist', { name: 'Caller list' }).element()
      const tab = screen.getByRole('tab', { name: 'First' }).element()
      expect(getComputedStyle(list).height).toBe('48px')
      expect(getComputedStyle(list).borderRadius).toBe('3px')
      expect(getComputedStyle(tab).borderRadius).toBe('5px')
      expect(getComputedStyle(tab).paddingInlineStart).toBe('20px')
      expect(getComputedStyle(tab).fontFamily).toBe('monospace')
      expect(getComputedStyle(tab).color).toBe('rgb(30, 60, 90)')
      expect(getComputedStyle(screen.getByRole('tabpanel').element()).padding).toBe('11px')
      await expect.element(screen.getByTestId('hidden')).not.toBeVisible()
      expect(screen.getByTestId('hidden').element().getBoundingClientRect().height).toBe(0)
    } finally {
      style.remove()
      document.documentElement.classList.toggle('dark', wasDark)
    }
  }
)
