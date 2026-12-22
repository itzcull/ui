import { useState } from 'react'
import { NavigationMenu } from '@cullenlabs/ui/navigation-menu'
import { render } from 'vitest-browser-react'
import '@cullenlabs/ui/styles.css'

for (const choice of [0, false, { id: 'products' }] as const) {
  it(`preserves controlled ${JSON.stringify(choice)} values, cancellation and external clearing`, async () => {
    const accepted: (typeof choice | null)[] = []
    const reasons: string[] = []
    function Controlled({ selection }: { selection?: typeof choice | null }) {
      const [value, setValue] = useState<typeof choice | null>(null)
      const [blocked, setBlocked] = useState(true)
      return (
        <>
          <button onClick={() => setBlocked(false)}>Allow navigation changes</button>
          <button onClick={() => setValue(null)}>Clear navigation externally</button>
          <NavigationMenu.Root<typeof choice>
            value={selection === undefined ? value : selection}
            onValueChange={(next, details) => {
              reasons.push(details.reason)
              if (blocked) details.cancel()
              if (!details.isCanceled) {
                accepted.push(next)
                setValue(next)
              }
            }}
          >
            <NavigationMenu.List>
              <NavigationMenu.Item value={choice}>
                <NavigationMenu.Trigger>Products</NavigationMenu.Trigger>
                <NavigationMenu.Content>
                  <NavigationMenu.Link href="#products">Product destination</NavigationMenu.Link>
                </NavigationMenu.Content>
              </NavigationMenu.Item>
            </NavigationMenu.List>
            <NavigationMenu.Portal>
              <NavigationMenu.Positioner>
                <NavigationMenu.Popup>
                  <NavigationMenu.Viewport />
                </NavigationMenu.Popup>
              </NavigationMenu.Positioner>
            </NavigationMenu.Portal>
          </NavigationMenu.Root>
          <output aria-label="Chosen navigation">{JSON.stringify(value)}</output>
        </>
      )
    }
    const screen = await render(<Controlled />)
    const trigger = screen.getByRole('button', { name: 'Products' })
    await trigger.click()
    await expect.element(trigger).toHaveAttribute('aria-expanded', 'false')
    expect(accepted).toEqual([])
    expect(reasons).toContain('trigger-press')
    await screen.getByRole('button', { name: 'Allow navigation changes' }).click()
    for (let iteration = 0; iteration < 2; iteration++) {
      await trigger.click()
      await expect.element(screen.getByRole('link', { name: 'Product destination' })).toBeVisible()
      expect(accepted.at(-1)).toBe(choice)
      await expect
        .element(screen.getByRole('status', { name: 'Chosen navigation' }))
        .toHaveTextContent(JSON.stringify(choice))
      await screen.getByRole('button', { name: 'Clear navigation externally' }).click()
      await expect.element(trigger).toHaveAttribute('aria-expanded', 'false')
      await expect
        .element(screen.getByRole('link', { name: 'Product destination' }))
        .not.toBeInTheDocument()
      await expect
        .element(screen.getByRole('status', { name: 'Chosen navigation' }))
        .toHaveTextContent('null')
    }
    const changesBeforeExternalUpdate = accepted.length
    await screen.rerender(<Controlled selection={choice} />)
    await expect.element(screen.getByRole('link', { name: 'Product destination' })).toBeVisible()
    await screen.rerender(<Controlled selection={null} />)
    await expect.element(trigger).toHaveAttribute('aria-expanded', 'false')
    await expect
      .element(screen.getByRole('link', { name: 'Product destination' }))
      .not.toBeInTheDocument()
    expect(accepted).toHaveLength(changesBeforeExternalUpdate)
  })
}
