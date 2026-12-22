import { render } from 'vitest-browser-react'
import { ToggleGroup } from '@cullenlabs/ui/toggle-group'
import { Toggle } from '@cullenlabs/ui/toggle'
import '@cullenlabs/ui/styles.css'

it.each(['light', 'dark'])(
  'honors CSS placed before package styles and caller inline overrides in %s',
  async (theme) => {
    const wasDark = document.documentElement.classList.contains('dark')
    const stylesheet = document.createElement('style')
    stylesheet.textContent =
      '.earlier-group { gap: 14px; padding: 9px; font-family: monospace; --input: rgb(70, 80, 90); }'
    document.head.prepend(stylesheet)
    document.documentElement.classList.toggle('dark', theme === 'dark')
    try {
      const screen = await render(
        <>
          <ToggleGroup aria-label="Earlier CSS" className="earlier-group">
            <Toggle value="one" variant="outline">
              One
            </Toggle>
          </ToggleGroup>
          <ToggleGroup
            aria-label="Inline override"
            className="earlier-group"
            style={{ gap: 22, padding: 11 }}
          />
        </>
      )
      const group = screen.getByRole('group', { name: 'Earlier CSS' }).element()
      expect(getComputedStyle(group).display).toBe('flex')
      expect(getComputedStyle(group).gap).toBe('14px')
      expect(getComputedStyle(group).padding).toBe('9px')
      const toggle = screen.getByRole('button', { name: 'One' }).element()
      expect(getComputedStyle(toggle).fontFamily).toBe('monospace')
      expect(getComputedStyle(toggle).borderTopColor).toBe('rgb(70, 80, 90)')
      const inline = screen.getByRole('group', { name: 'Inline override' }).element()
      expect(getComputedStyle(inline).gap).toBe('22px')
      expect(getComputedStyle(inline).padding).toBe('11px')
    } finally {
      stylesheet.remove()
      document.documentElement.classList.toggle('dark', wasDark)
    }
  }
)
