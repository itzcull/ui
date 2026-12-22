import '../../../fixtures/consumer/src/separator-consumer.css'
import { createRef, useState, type CSSProperties } from 'react'
import { render } from 'vitest-browser-react'
import { Separator } from '@cullenlabs/ui/separator'
import { SidebarSeparator } from '@cullenlabs/ui/sidebar'
import { FieldSeparator } from '@cullenlabs/ui/field-layout'
import '@cullenlabs/ui/styles.css'

// Public parts and consumer compositions are the boundary; real layout proves orientation and cascade.
describe('Separator public contract', () => {
  it('divides content horizontally by default and stretches vertically in a row', async () => {
    const screen = await render(
      <>
        <div style={{ width: 240 }}>
          <Separator aria-label="Sections" />
        </div>
        <div style={{ display: 'flex', alignItems: 'center', height: 48 }}>
          <span>Before</span>
          <Separator aria-label="Actions" orientation="vertical" />
          <span>After</span>
        </div>
      </>
    )
    const horizontal = screen.getByRole('separator', { name: 'Sections' })
    const vertical = screen.getByRole('separator', { name: 'Actions' })
    await expect.element(horizontal).toHaveAttribute('aria-orientation', 'horizontal')
    await expect.element(horizontal).toHaveAttribute('data-orientation', 'horizontal')
    expect(horizontal.element().getBoundingClientRect().width).toBe(240)
    expect(horizontal.element().getBoundingClientRect().height).toBe(1)
    await expect.element(vertical).toHaveAttribute('aria-orientation', 'vertical')
    expect(vertical.element().getBoundingClientRect().width).toBe(1)
    expect(vertical.element().getBoundingClientRect().height).toBe(48)
    expect(getComputedStyle(vertical.element()).flexShrink).toBe('0')
  })

  it('updates semantic orientation, layout and upstream styling callbacks together', async () => {
    function Example() {
      const [orientation, setOrientation] = useState<'horizontal' | 'vertical'>('horizontal')
      return (
        <>
          <button
            onClick={() => setOrientation(orientation === 'horizontal' ? 'vertical' : 'horizontal')}
          >
            Change orientation
          </button>
          <div style={{ display: 'flex', width: 240, height: 48 }}>
            <Separator
              orientation={orientation}
              className={(state) =>
                state.orientation === 'vertical' ? 'consumer-orientation' : undefined
              }
              style={(state) => ({ opacity: state.orientation === 'vertical' ? 0.5 : 1 })}
            />
          </div>
        </>
      )
    }
    const screen = await render(<Example />)
    const separator = screen.getByRole('separator')
    await screen.getByRole('button').click()
    await expect.element(separator).toHaveAttribute('aria-orientation', 'vertical')
    await expect.element(separator).toHaveClass('consumer-orientation')
    expect(getComputedStyle(separator.element()).opacity).toBe('0.5')
    expect(separator.element().getBoundingClientRect().width).toBe(1)
    expect(separator.element().getBoundingClientRect().height).toBe(48)
    await screen.getByRole('button').click()
    await expect.element(separator).not.toHaveClass('consumer-orientation')
    expect(separator.element().getBoundingClientRect().width).toBe(240)
    expect(separator.element().getBoundingClientRect().height).toBe(1)
  })

  it('forwards refs, handlers, children, roles and both render forms without injected metadata', async () => {
    const ref = createRef<HTMLDivElement>()
    const click = vi.fn()
    const screen = await render(
      <>
        <Separator
          ref={ref}
          aria-label="Custom"
          onClick={click}
          style={{ height: 16 }}
          render={(props, state) => (
            <div {...props} data-consumer-orientation={state.orientation} />
          )}
        />
        <Separator role="presentation" render={<span data-consumer="element" />}>
          Consumer content
        </Separator>
      </>
    )
    const separator = screen.getByRole('separator')
    expect(ref.current).toBe(separator.element())
    expect(screen.container.children).toHaveLength(2)
    await expect.element(separator).not.toHaveAttribute('data-slot')
    await expect.element(separator).toHaveAttribute('data-consumer-orientation', 'horizontal')
    await separator.click()
    expect(click).toHaveBeenCalledOnce()
    const presentation = screen.getByRole('presentation')
    expect(presentation.element().tagName).toBe('SPAN')
    await expect.element(presentation).toHaveTextContent('Consumer content')
    await expect.element(presentation).toHaveAttribute('data-consumer', 'element')
  })

  it.each(['light', 'dark'])(
    'keeps theme defaults and permits earlier CSS, inline and scoped token overrides in %s mode',
    async (theme) => {
      document.documentElement.classList.toggle('dark', theme === 'dark')
      try {
        const scope: CSSProperties & { '--border': string } = { '--border': 'rgb(100, 20, 30)' }
        const screen = await render(
          <>
            <span aria-label="Border token" style={{ backgroundColor: 'var(--border)' }} />
            <Separator aria-label="Default" />
            <Separator aria-label="Consumer" className="consumer-separator" />
            <Separator
              aria-label="Vertical consumer"
              orientation="vertical"
              className="consumer-separator"
            />
            <Separator
              aria-label="Inline"
              style={{ height: 7, width: 83, backgroundColor: 'rgb(30, 40, 50)' }}
            />
            <div style={scope}>
              <Separator aria-label="Scoped" />
            </div>
          </>
        )
        expect(
          getComputedStyle(screen.getByRole('separator', { name: 'Default' }).element())
            .backgroundColor
        ).toBe(getComputedStyle(screen.getByLabelText('Border token').element()).backgroundColor)
        for (const name of ['Consumer', 'Vertical consumer']) {
          const styles = getComputedStyle(
            screen.getByRole('separator', { name, exact: true }).element()
          )
          expect(styles.height).toBe('5px')
          expect(styles.width).toBe('80px')
          expect(styles.backgroundColor).toBe('rgb(12, 34, 56)')
          expect(styles.marginTop).toBe('9px')
          expect(styles.flexShrink).toBe('1')
        }
        const inline = getComputedStyle(screen.getByRole('separator', { name: 'Inline' }).element())
        expect(inline.height).toBe('7px')
        expect(inline.width).toBe('83px')
        expect(inline.backgroundColor).toBe('rgb(30, 40, 50)')
        expect(
          getComputedStyle(screen.getByRole('separator', { name: 'Scoped' }).element())
            .backgroundColor
        ).toBe('rgb(100, 20, 30)')
      } finally {
        document.documentElement.classList.remove('dark')
      }
    }
  )

  it('retains consumer-owned Sidebar and Field presentation and callback support', async () => {
    const screen = await render(
      <>
        <SidebarSeparator
          aria-label="Sidebar"
          className={(state) =>
            state.orientation === 'horizontal' ? 'sidebar-callback' : undefined
          }
        />
        <FieldSeparator>Or continue with</FieldSeparator>
      </>
    )
    const sidebar = screen.getByRole('separator', { name: 'Sidebar' })
    await expect.element(sidebar).toHaveClass('sidebar-callback')
    await expect.element(sidebar).toHaveAttribute('data-slot', 'sidebar-separator')
    expect(getComputedStyle(sidebar.element()).marginLeft).toBe('8px')
    await expect.element(screen.getByText('Or continue with')).toBeVisible()
    expect(screen.getByRole('separator').elements()).toHaveLength(2)
    const fieldLine = screen.getByRole('separator', { name: '', exact: true }).element()
    const fieldStyles = getComputedStyle(fieldLine)
    expect(fieldStyles.position).toBe('absolute')
    expect(fieldStyles.height).toBe('1px')
    expect(fieldStyles.top).toBe('10px')
    expect(fieldLine.getBoundingClientRect().width).toBe(
      fieldLine.parentElement!.getBoundingClientRect().width
    )
  })
})
