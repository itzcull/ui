import '../../../fixtures/consumer/src/avatar-consumer.css'
import { createRef, useState, type CSSProperties } from 'react'
import { render } from 'vitest-browser-react'
import { Avatar, type ImageLoadingStatus } from '@cullenlabs/ui/avatar'
import '@cullenlabs/ui/styles.css'

const portrait =
  'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="20" height="20"%3E%3Crect width="20" height="20" fill="teal"/%3E%3C/svg%3E'
const brokenPortrait = 'data:image/png;base64,bm90LWFuLWltYWdl'

// Consumers rely on real decoding, explicit DOM and computed presentation, not SDK mocks.
describe('Avatar public composition', () => {
  it('exports primitive parts and native composition helpers with stable markers', async () => {
    expect(Object.keys(Avatar).sort()).toEqual([
      'Badge',
      'Fallback',
      'Group',
      'GroupCount',
      'Image',
      'Root'
    ])
    const screen = await render(<Avatar.Root data-testid="empty" />)
    const root = screen.getByTestId('empty').element()
    expect(root.tagName).toBe('SPAN')
    expect(root.children).toHaveLength(0)
    expect(root.textContent).toBe('')
    expect(root.getAttribute('data-slot')).toBe('avatar')
    expect(root.getAttribute('data-size')).toBe('default')
    expect(getComputedStyle(root).width).toBe('32px')
  })
  it('decodes explicit images, reports statuses and recovers when callers change src', async () => {
    const statuses: ImageLoadingStatus[] = []
    const rootRef = createRef<HTMLSpanElement>()
    const imageRef = createRef<HTMLImageElement>()
    function Example() {
      const [src, setSrc] = useState<string>()
      const [status, setStatus] = useState<ImageLoadingStatus>('idle')
      return (
        <>
          <button onClick={() => setSrc(portrait)}>Load portrait</button>
          <button onClick={() => setSrc(brokenPortrait)}>Break portrait</button>
          <button onClick={() => setSrc(undefined)}>Remove portrait</button>
          <output>Status: {status}</output>
          <Avatar.Root
            ref={rootRef}
            data-testid="profile"
            className={(state) => `root-${state.imageLoadingStatus}`}
            style={(state) => ({ opacity: state.imageLoadingStatus === 'loaded' ? 0.9 : 1 })}
          >
            <Avatar.Image
              ref={imageRef}
              src={src}
              alt="Alex portrait"
              loading="eager"
              onLoadingStatusChange={(next) => {
                statuses.push(next)
                setStatus(next)
              }}
              className={(state) => `image-${state.imageLoadingStatus}`}
              render={(props, state) => (
                <img {...props} data-transition={state.transitionStatus ?? 'settled'} />
              )}
            />
            <Avatar.Fallback
              className={(state) => `fallback-${state.imageLoadingStatus}`}
              style={(state) => ({ letterSpacing: state.imageLoadingStatus === 'error' ? 2 : 0 })}
            >
              Alex unavailable
            </Avatar.Fallback>
          </Avatar.Root>
        </>
      )
    }
    const screen = await render(<Example />)
    await expect.element(screen.getByText('Status: error')).toBeVisible()
    await expect.element(screen.getByText('Alex unavailable')).toHaveClass('fallback-error')
    expect(getComputedStyle(screen.getByText('Alex unavailable').element()).letterSpacing).toBe(
      '2px'
    )
    expect(imageRef.current).toBeNull()
    await screen.getByRole('button', { name: 'Load portrait' }).click()
    await expect.element(screen.getByRole('img', { name: 'Alex portrait' })).toBeVisible()
    await expect.element(screen.getByText('Alex unavailable')).not.toBeInTheDocument()
    await expect.element(screen.getByText('Status: loaded')).toBeVisible()
    expect(statuses).toContain('loading')
    expect(imageRef.current?.naturalWidth).toBe(20)
    expect(rootRef.current).toBe(screen.getByTestId('profile').element())
    await expect.element(screen.getByTestId('profile')).toHaveClass('root-loaded')
    expect(getComputedStyle(rootRef.current!).opacity).toBe('0.9')
    await expect.element(screen.getByRole('img')).toHaveClass('image-loaded')
    await expect.element(screen.getByRole('img')).toHaveAttribute('data-transition', 'settled')
    expect(rootRef.current!.children).toHaveLength(1)
    await screen.getByRole('button', { name: 'Break portrait' }).click()
    await expect.element(screen.getByText('Status: error')).toBeVisible()
    await expect.element(screen.getByText('Alex unavailable')).toBeVisible()
    await expect.poll(() => imageRef.current).toBeNull()
    await screen.getByRole('button', { name: 'Load portrait' }).click()
    await expect.element(screen.getByRole('img', { name: 'Alex portrait' })).toBeVisible()
    await expect.element(screen.getByText('Alex unavailable')).not.toBeInTheDocument()
    await screen.getByRole('button', { name: 'Remove portrait' }).click()
    await expect.element(screen.getByText('Status: error')).toBeVisible()
    await expect.element(screen.getByText('Alex unavailable')).toBeVisible()
  })

  it('keeps fallback content caller-owned, with native delay and disappearance after decoding', async () => {
    const fallbackRef = createRef<HTMLSpanElement>()
    let appearedAt = 0
    const start = performance.now()
    const screen = await render(
      <Avatar.Root>
        <Avatar.Fallback
          delay={350}
          ref={(node) => {
            fallbackRef.current = node
            if (node) appearedAt = performance.now()
          }}
        >
          <strong>Caller chooses this</strong>
        </Avatar.Fallback>
      </Avatar.Root>
    )
    expect(fallbackRef.current).toBeNull()
    await expect.element(screen.getByText('Caller chooses this')).toBeVisible()
    expect(appearedAt - start).toBeGreaterThanOrEqual(350)
    await screen.rerender(
      <Avatar.Root>
        <Avatar.Image src={portrait} alt="Delayed portrait" />
        <Avatar.Fallback delay={350}>Caller chooses this</Avatar.Fallback>
      </Avatar.Root>
    )
    await expect.element(screen.getByRole('img', { name: 'Delayed portrait' })).toBeVisible()
    await expect.element(screen.getByText('Caller chooses this')).not.toBeInTheDocument()
  })

  it('forwards native props, refs, custom markup and events without choosing alt text', async () => {
    const rootRef = createRef<HTMLSpanElement>()
    const fallbackRef = createRef<HTMLSpanElement>()
    const imageRef = createRef<HTMLImageElement>()
    function Example() {
      const [message, setMessage] = useState('No activation')
      const [loaded, setLoaded] = useState(false)
      const [fallbackClicked, setFallbackClicked] = useState(false)
      return (
        <>
          <output>{message}</output>
          <output>{fallbackClicked ? 'Fallback activation' : 'Fallback untouched'}</output>
          <output>{loaded ? 'Native image load' : 'Waiting for image'}</output>
          <Avatar.Root
            ref={rootRef}
            size="sm"
            render={<article />}
            onClick={() => setMessage('Root activation')}
            data-testid="rendered-root"
          >
            <Avatar.Fallback
              ref={fallbackRef}
              render={(props, state) => (
                <em {...props} data-caller-status={state.imageLoadingStatus} />
              )}
              onClick={() => setFallbackClicked(true)}
            >
              Custom content
            </Avatar.Fallback>
          </Avatar.Root>
          <Avatar.Root>
            <Avatar.Image
              ref={imageRef}
              src={portrait}
              srcSet={`${portrait} 1x`}
              sizes="32px"
              alt="Named portrait"
              loading="eager"
              decoding="sync"
              crossOrigin="anonymous"
              referrerPolicy="no-referrer"
              onLoad={() => setLoaded(true)}
              onClick={() => setMessage('Image activation')}
              render={<img data-caller="image" />}
            />
          </Avatar.Root>
          <Avatar.Root>
            <Avatar.Image src={portrait} alt="" data-testid="decorative" />
          </Avatar.Root>
          <Avatar.Root>
            <Avatar.Image src={portrait} data-testid="no-alt" />
          </Avatar.Root>
          <Avatar.Root>
            <Avatar.Image src={portrait} render={<img />} data-testid="custom-no-alt" />
          </Avatar.Root>
        </>
      )
    }
    const screen = await render(<Example />)
    expect(rootRef.current?.tagName).toBe('ARTICLE')
    expect(fallbackRef.current?.tagName).toBe('EM')
    await expect
      .element(screen.getByText('Custom content'))
      .toHaveAttribute('data-caller-status', 'idle')
    expect(getComputedStyle(fallbackRef.current!).fontSize).toBe('12px')
    await screen.getByText('Custom content').click()
    await expect.element(screen.getByText('Root activation')).toBeVisible()
    await expect.element(screen.getByText('Fallback activation')).toBeVisible()
    await expect.element(screen.getByText('Native image load')).toBeVisible()
    const image = screen.getByRole('img', { name: 'Named portrait' })
    expect(imageRef.current).toBe(image.element())
    await expect.element(image).toHaveAttribute('srcset', `${portrait} 1x`)
    await expect.element(image).toHaveAttribute('sizes', '32px')
    await expect.element(image).toHaveAttribute('loading', 'eager')
    await expect.element(image).toHaveAttribute('decoding', 'sync')
    await expect.element(image).toHaveAttribute('data-caller', 'image')
    await image.click()
    await expect.element(screen.getByText('Image activation')).toBeVisible()
    await expect.element(screen.getByTestId('decorative')).toHaveAttribute('alt', '')
    await expect.element(screen.getByTestId('no-alt')).toHaveAttribute('alt', '')
    await expect.element(screen.getByTestId('custom-no-alt')).toBeVisible()
    await expect.element(screen.getByTestId('custom-no-alt')).not.toHaveAttribute('alt')
    await expect.element(screen.getByTestId('rendered-root')).toHaveAttribute('data-size', 'sm')
    expect(screen.container.querySelectorAll('[data-slot="avatar"]')).toHaveLength(5)
  })

  it('propagates recipe size through caller markup and resets nested Roots even without size', async () => {
    function Example() {
      const [size, setSize] = useState<Avatar.Root.Props['size']>('sm')
      return (
        <>
          <button onClick={() => setSize('lg')}>Enlarge</button>
          <Avatar.Root size={size} data-testid="outer" render={<section />}>
            <div>
              <Avatar.Fallback>Outer fallback</Avatar.Fallback>
            </div>
            <Avatar.Root data-testid="nested">
              <Avatar.Fallback>Nested default</Avatar.Fallback>
            </Avatar.Root>
            <Avatar.Root size="sm">
              <Avatar.Fallback>Nested small</Avatar.Fallback>
            </Avatar.Root>
          </Avatar.Root>
        </>
      )
    }
    const screen = await render(<Example />)
    expect(getComputedStyle(screen.getByTestId('outer').element()).width).toBe('24px')
    expect(getComputedStyle(screen.getByText('Outer fallback').element()).fontSize).toBe('12px')
    expect(getComputedStyle(screen.getByText('Nested default').element()).fontSize).toBe('14px')
    expect(getComputedStyle(screen.getByTestId('nested').element()).width).toBe('32px')
    await screen.getByRole('button', { name: 'Enlarge' }).click()
    expect(getComputedStyle(screen.getByTestId('outer').element()).width).toBe('40px')
    expect(getComputedStyle(screen.getByText('Outer fallback').element()).fontSize).toBe('14px')
    expect(getComputedStyle(screen.getByText('Nested small').element()).fontSize).toBe('12px')
  })

  it.each(['light', 'dark'])(
    'preserves hidden, theme defaults and consumer overrides in %s',
    async (theme) => {
      document.documentElement.classList.toggle('dark', theme === 'dark')
      const scope: CSSProperties & {
        '--muted': string
        '--muted-foreground': string
        '--border': string
      } = {
        '--muted': 'rgb(10, 20, 30)',
        '--muted-foreground': 'rgb(210, 220, 230)',
        '--border': 'rgb(70, 80, 90)'
      }
      const screen = await render(
        <>
          <span
            data-testid="tokens"
            style={{ backgroundColor: 'var(--muted)', color: 'var(--muted-foreground)' }}
          />
          <Avatar.Root data-testid="default">
            <Avatar.Fallback>Default fallback</Avatar.Fallback>
          </Avatar.Root>
          <Avatar.Root data-testid="css" size="lg" className="consumer-avatar-root">
            <Avatar.Fallback className="consumer-avatar-fallback">CSS fallback</Avatar.Fallback>
          </Avatar.Root>
          <Avatar.Root style={{ width: 72, height: 60, borderRadius: 8 }} data-testid="inline">
            <Avatar.Fallback style={{ fontSize: 22 }}>Inline fallback</Avatar.Fallback>
          </Avatar.Root>
          <div style={scope}>
            <Avatar.Root data-testid="scoped">
              <Avatar.Fallback>Scoped fallback</Avatar.Fallback>
            </Avatar.Root>
          </div>
          <Avatar.Root>
            <Avatar.Image src={portrait} alt="CSS portrait" className="consumer-avatar-image" />
          </Avatar.Root>
          <Avatar.Root>
            <Avatar.Image src={portrait} alt="Default portrait" />
          </Avatar.Root>
          <Avatar.Root hidden data-testid="hidden-root">
            <Avatar.Fallback>Hidden root content</Avatar.Fallback>
          </Avatar.Root>
          <Avatar.Root>
            <Avatar.Fallback hidden>Hidden fallback</Avatar.Fallback>
          </Avatar.Root>
          <Avatar.Root>
            <Avatar.Image hidden src={portrait} alt="Hidden portrait" data-testid="hidden-image" />
          </Avatar.Root>
        </>
      )
      const base = getComputedStyle(screen.getByTestId('default').element())
      expect(base.width).toBe('32px')
      expect(base.height).toBe('32px')
      expect(base.borderRadius).toBe('9999px')
      const overlay = getComputedStyle(screen.getByTestId('default').element(), '::after')
      expect(overlay.pointerEvents).toBe('none')
      expect(overlay.mixBlendMode).toBe(theme === 'dark' ? 'lighten' : 'darken')
      const fallback = getComputedStyle(screen.getByText('Default fallback').element())
      const token = getComputedStyle(screen.getByTestId('tokens').element())
      expect(fallback.backgroundColor).toBe(token.backgroundColor)
      expect(fallback.color).toBe(token.color)
      expect(fallback.fontSize).toBe('14px')
      expect(getComputedStyle(screen.getByTestId('css').element()).width).toBe('64px')
      expect(getComputedStyle(screen.getByTestId('css').element()).height).toBe('56px')
      expect(getComputedStyle(screen.getByTestId('css').element(), '::after').borderTopWidth).toBe(
        '3px'
      )
      expect(getComputedStyle(screen.getByText('CSS fallback').element()).fontSize).toBe('20px')
      expect(getComputedStyle(screen.getByText('CSS fallback').element()).backgroundColor).toBe(
        'rgb(12, 34, 56)'
      )
      expect(getComputedStyle(screen.getByTestId('inline').element()).width).toBe('72px')
      expect(getComputedStyle(screen.getByText('Inline fallback').element()).fontSize).toBe('22px')
      expect(getComputedStyle(screen.getByText('Scoped fallback').element()).backgroundColor).toBe(
        'rgb(10, 20, 30)'
      )
      expect(getComputedStyle(screen.getByText('Scoped fallback').element()).color).toBe(
        'rgb(210, 220, 230)'
      )
      expect(
        getComputedStyle(screen.getByTestId('scoped').element(), '::after').borderTopColor
      ).toBe('rgb(70, 80, 90)')
      await expect.element(screen.getByRole('img', { name: 'CSS portrait' })).toBeVisible()
      expect(
        getComputedStyle(screen.getByRole('img', { name: 'CSS portrait' }).element()).objectFit
      ).toBe('contain')
      expect(
        getComputedStyle(screen.getByRole('img', { name: 'Default portrait' }).element()).objectFit
      ).toBe('cover')
      await expect.element(screen.getByTestId('hidden-root')).not.toBeVisible()
      await expect.element(screen.getByText('Hidden fallback')).not.toBeVisible()
      await expect.element(screen.getByTestId('hidden-image')).toBeInTheDocument()
      await expect.element(screen.getByTestId('hidden-image')).not.toBeVisible()
    }
  )
})
