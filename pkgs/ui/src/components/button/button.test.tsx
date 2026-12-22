import '../../../fixtures/consumer/src/button-consumer.css'
import { createRef, useState, type CSSProperties } from 'react'
import { userEvent } from 'vitest/browser'
import { render } from 'vitest-browser-react'
import { Button, buttonVariants, type ButtonVariants } from '@cullenlabs/ui/button'
import '@cullenlabs/ui/styles.css'

// The public module is the consumer contract; real Chromium verifies the cascade and Base UI behavior.
describe('Button public contract', () => {
  it('retains defaults while evaluating state-aware classes and inline styles', async () => {
    function Example() {
      const [disabled, setDisabled] = useState(false)
      return (
        <>
          <Button onClick={() => setDisabled(true)}>Disable action</Button>
          <Button
            variant="outline"
            size="sm"
            disabled={disabled}
            focusableWhenDisabled
            className={(state) => (state.disabled ? 'consumer-button' : undefined)}
            style={(state) => ({ letterSpacing: state.disabled ? '2px' : '1px' })}
          >
            Stateful action
          </Button>
        </>
      )
    }
    const screen = await render(<Example />)
    const action = screen.getByRole('button', { name: 'Stateful action' })
    expect(getComputedStyle(action.element()).display).toBe('inline-flex')
    expect(getComputedStyle(action.element()).letterSpacing).toBe('1px')
    await screen.getByRole('button', { name: 'Disable action' }).click()
    await expect.element(action).toHaveAttribute('data-disabled')
    await vi.waitFor(() =>
      expect(getComputedStyle(action.element()).backgroundColor).toBe('rgb(12, 34, 56)')
    )
    expect(getComputedStyle(action.element()).letterSpacing).toBe('2px')
    expect(getComputedStyle(action.element()).opacity).toBe('0.8')
    await userEvent.tab()
    await expect.element(action).toHaveFocus()
  })

  it.each(['light', 'dark'])(
    'lets earlier consumer CSS, inline styles and scoped tokens win in %s mode',
    async (theme) => {
      document.documentElement.classList.toggle('dark', theme === 'dark')
      const scopedTokens: CSSProperties & { '--primary': string } = {
        '--primary': 'rgb(100, 20, 30)'
      }
      const screen = await render(
        <>
          <Button variant="destructive" size="xs" className="consumer-button">
            <svg className="consumer-icon" aria-hidden="true" />
            Custom action
          </Button>
          <Button style={{ height: 61 }}>Inline action</Button>
          <div style={scopedTokens}>
            <Button>Scoped action</Button>
          </div>
        </>
      )
      const action = screen.getByRole('button', { name: 'Custom action' }).element()
      const styles = getComputedStyle(action)
      expect(styles.backgroundColor).toBe('rgb(12, 34, 56)')
      expect(styles.color).toBe('rgb(240, 230, 220)')
      expect(styles.height).toBe('48px')
      expect(styles.paddingLeft).toBe('19px')
      expect(styles.fontSize).toBe('18px')
      expect(styles.borderRadius).toBe('3px')
      expect(getComputedStyle(action.querySelector('svg')!).width).toBe('28px')
      expect(
        getComputedStyle(screen.getByRole('button', { name: 'Inline action' }).element()).height
      ).toBe('61px')
      expect(
        getComputedStyle(screen.getByRole('button', { name: 'Scoped action' }).element())
          .backgroundColor
      ).toBe('rgb(100, 20, 30)')
    }
  )

  it('renders only the requested element and forwards its ref, handlers and render state', async () => {
    const ref = createRef<HTMLElement>()
    const onActivate = vi.fn()
    const screen = await render(
      <Button
        ref={ref}
        onClick={onActivate}
        variant="ghost"
        size="sm"
        nativeButton={false}
        render={(props, state) => (
          <a {...props} href="#destination" data-available={!state.disabled} />
        )}
      >
        Destination
      </Button>
    )
    const link = screen.getByRole('button', { name: 'Destination' })
    expect(ref.current).toBe(link.element())
    expect(screen.container.children).toHaveLength(1)
    await expect.element(link).toHaveAttribute('data-available', 'true')
    expect(getComputedStyle(link.element()).display).toBe('inline-flex')
    await link.click()
    expect(onActivate).toHaveBeenCalledOnce()
  })

  it('selects style props without leaking them or retaining default treatment', async () => {
    const screen = await render(
      <>
        <Button variant="ghost" size="icon-xs">
          Ghost
        </Button>
        <Button variant="link">Link</Button>
        <Button variant="outline">Outline</Button>
      </>
    )
    for (const name of ['Ghost', 'Link', 'Outline']) {
      const button = screen.getByRole('button', { name })
      await expect.element(button).not.toHaveAttribute('variant')
      await expect.element(button).not.toHaveAttribute('size')
    }
    expect(
      getComputedStyle(screen.getByRole('button', { name: 'Ghost' }).element()).backgroundColor
    ).toBe('rgba(0, 0, 0, 0)')
    expect(getComputedStyle(screen.getByRole('button', { name: 'Ghost' }).element()).height).toBe(
      '24px'
    )
    expect(
      getComputedStyle(screen.getByRole('button', { name: 'Link' }).element()).backgroundColor
    ).toBe('rgba(0, 0, 0, 0)')
    expect(getComputedStyle(screen.getByRole('button', { name: 'Outline' }).element()).color).toBe(
      getComputedStyle(document.documentElement).getPropertyValue('--foreground').trim()
    )
  })
})

// Both APIs are public: props for actions, the recipe helper for true navigation links.
it.each(['light', 'dark'])(
  'matches the established recipe choices through style props in %s mode',
  async (theme) => {
    document.documentElement.classList.toggle('dark', theme === 'dark')
    const variants: NonNullable<ButtonVariants['variant']>[] = [
      'default',
      'secondary',
      'outline',
      'ghost',
      'destructive',
      'link'
    ]
    const sizes: Array<{ size: NonNullable<ButtonVariants['size']>; height: string }> = [
      { size: 'default', height: '36px' },
      { size: 'xs', height: '24px' },
      { size: 'sm', height: '32px' },
      { size: 'lg', height: '40px' },
      { size: 'icon', height: '36px' },
      { size: 'icon-xs', height: '24px' },
      { size: 'icon-sm', height: '32px' },
      { size: 'icon-lg', height: '40px' }
    ]
    const screen = await render(
      <>
        <p>Recipe choices</p>
        <Button>Implicit defaults</Button>
        {variants.map((variant) => (
          <div key={variant}>
            <Button variant={variant}>{variant} action</Button>
            <a href="#destination" className={buttonVariants({ variant })}>
              {variant} link
            </a>
          </div>
        ))}
        {sizes.map(({ size }) => (
          <Button key={size} size={size}>
            {size} size
          </Button>
        ))}
      </>
    )
    await screen.getByText('Recipe choices', { exact: true }).hover()
    const defaults = getComputedStyle(
      screen.getByRole('button', { name: 'Implicit defaults' }).element()
    )
    expect(defaults.height).toBe('36px')
    await vi.waitFor(() =>
      expect(defaults.backgroundColor).toBe(
        getComputedStyle(screen.getByRole('button', { name: 'default action' }).element())
          .backgroundColor
      )
    )
    for (const variant of variants) {
      const action = getComputedStyle(
        screen.getByRole('button', { name: `${variant} action` }).element()
      )
      const link = getComputedStyle(screen.getByRole('link', { name: `${variant} link` }).element())
      await vi.waitFor(() => expect(action.backgroundColor).toBe(link.backgroundColor))
      expect(action.color).toBe(link.color)
      expect(action.borderColor).toBe(link.borderColor)
    }
    for (const { size, height } of sizes) {
      const action = getComputedStyle(
        screen.getByRole('button', { name: `${size} size`, exact: true }).element()
      )
      expect(action.height).toBe(height)
      if (size.startsWith('icon')) expect(action.width).toBe(height)
    }
  }
)

it('keeps outline focus and invalid borders visible above its resting border', async () => {
  const screen = await render(
    <>
      <Button variant="outline">Focused action</Button>
      <Button variant="outline" aria-invalid="true">
        Invalid action
      </Button>
    </>
  )
  await userEvent.tab()
  const focused = screen.getByRole('button', { name: 'Focused action' })
  await expect.element(focused).toHaveFocus()
  const tokens = getComputedStyle(document.documentElement)
  await vi.waitFor(() =>
    expect(getComputedStyle(focused.element()).borderTopColor).toBe(
      tokens.getPropertyValue('--ring').trim()
    )
  )
  await vi.waitFor(() =>
    expect(
      getComputedStyle(screen.getByRole('button', { name: 'Invalid action' }).element())
        .borderTopColor
    ).toBe(tokens.getPropertyValue('--destructive').trim())
  )
})
