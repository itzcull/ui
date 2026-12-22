import '../../../fixtures/consumer/src/meter-consumer.css'
import { createRef, type CSSProperties } from 'react'
import * as Public from '@cullenlabs/ui/meter'
import { Meter } from '@cullenlabs/ui/meter'
import { MeterContractExample } from '../../../fixtures/consumer/src/meter-example'
import '@cullenlabs/ui/styles.css'
import { render } from 'vitest-browser-react'

// The public boundary is the promise: named scalar measurement, explicit composition and real CSS.
it('exports exactly the installed five parts', () => {
  expect(Object.keys(Public)).toEqual(['Meter'])
  expect(Object.keys(Meter).sort()).toEqual(['Indicator', 'Label', 'Root', 'Track', 'Value'])
})

it('names independent measurements and preserves default bounds, values and explicit composition', async () => {
  const screen = await render(
    <>
      <Meter.Root value={25} data-testid="first">
        <Meter.Label id="storage-label">Storage</Meter.Label>
        <Meter.Value data-testid="value" />
        <Meter.Track>
          <Meter.Indicator />
        </Meter.Track>
      </Meter.Root>
      <Meter.Root value={75}>
        <Meter.Label>Battery</Meter.Label>
      </Meter.Root>
      <Meter.Root value={50} aria-label="Bare measurement" data-testid="bare" />
    </>
  )
  const meter = screen.getByRole('meter', { name: 'Storage' })
  await expect.element(meter).toHaveAttribute('aria-labelledby', 'storage-label')
  await expect.element(meter).toHaveAttribute('aria-valuemin', '0')
  await expect.element(meter).toHaveAttribute('aria-valuemax', '100')
  await expect.element(meter).toHaveAttribute('aria-valuenow', '25')
  await expect.element(meter).toHaveAttribute('aria-valuetext', '25%')
  await expect.element(screen.getByTestId('value')).toHaveTextContent('25%')
  expect(
    screen.getByRole('meter', { name: 'Battery' }).element().getAttribute('aria-labelledby')
  ).not.toBe('storage-label')
  // Root's visually hidden presentation span is installed accessibility machinery, not injected composition.
  expect(screen.getByTestId('bare').element().children).toHaveLength(1)
  expect(screen.getByTestId('bare').element().firstElementChild?.getAttribute('role')).toBe(
    'presentation'
  )
  expect(meter.element().querySelector('[data-slot]')).toBeNull()
})

it('updates and removes registered names without borrowing another measurement label', async () => {
  const screen = await render(
    <>
      <Meter.Root value={20} data-testid="changing">
        <Meter.Label>Before</Meter.Label>
      </Meter.Root>
      <Meter.Root value={80}>
        <Meter.Label>Independent</Meter.Label>
      </Meter.Root>
    </>
  )
  await expect.element(screen.getByRole('meter', { name: 'Before' })).toBeVisible()
  await screen.rerender(
    <>
      <Meter.Root value={30} data-testid="changing">
        <Meter.Label id="renamed">After</Meter.Label>
      </Meter.Root>
      <Meter.Root value={80}>
        <Meter.Label>Independent</Meter.Label>
      </Meter.Root>
    </>
  )
  await expect
    .element(screen.getByRole('meter', { name: 'After' }))
    .toHaveAttribute('aria-labelledby', 'renamed')
  await screen.rerender(
    <>
      <Meter.Root value={30} data-testid="changing" />
      <Meter.Root value={80}>
        <Meter.Label>Independent</Meter.Label>
      </Meter.Root>
    </>
  )
  await expect.element(screen.getByTestId('changing')).not.toHaveAttribute('aria-labelledby')
  await expect.element(screen.getByRole('meter', { name: 'Independent' })).toBeVisible()
})

it('formats range percentages, explicit scalar formats and custom Value children', async () => {
  const screen = await render(
    <>
      <Meter.Root value={30} min={10} max={50} aria-label="Default range">
        <Meter.Value data-testid="default-range" />
        <Meter.Value data-testid="null-value">{null}</Meter.Value>
        <Meter.Value data-testid="empty-value">{() => null}</Meter.Value>
      </Meter.Root>
      <Meter.Root
        value={1234.5}
        min={1000}
        max={2000}
        locale="de-DE"
        format={{ minimumFractionDigits: 1 }}
        aria-label="Localized"
      >
        <Meter.Value data-testid="localized">
          {(formatted, value) => (
            <b>
              {formatted} / {value}
            </b>
          )}
        </Meter.Value>
      </Meter.Root>
      <Meter.Root
        value={30}
        aria-label="Explicit text"
        getAriaValueText={() => 'Callback text'}
        aria-valuetext="Caller text"
      />
    </>
  )
  await expect
    .element(screen.getByRole('meter', { name: 'Default range' }))
    .toHaveAttribute('aria-valuetext', '50%')
  await expect.element(screen.getByTestId('default-range')).toHaveTextContent('50%')
  // Installed null children selects the default display; a callback returning null hides the text.
  await expect.element(screen.getByTestId('null-value')).toHaveTextContent('50%')
  expect(screen.getByTestId('empty-value').element().textContent).toBe('')
  await expect.element(screen.getByTestId('localized')).toHaveTextContent('1.234,5 / 1234.5')
  await expect
    .element(screen.getByRole('meter', { name: 'Localized' }))
    .toHaveAttribute('aria-valuetext', '1.234,5')
  await expect
    .element(screen.getByRole('meter', { name: 'Explicit text' }))
    .toHaveAttribute('aria-valuetext', 'Caller text')
})

it.each(['ltr', 'rtl'] as const)(
  'keeps caller updates, text and endpoint geometry aligned in %s',
  async (dir) => {
    const screen = await render(
      <div dir={dir}>
        <MeterContractExample />
      </div>
    )
    const meter = screen.getByRole('meter', { name: 'Fixture temperature' })
    const track = screen.getByTestId('fixture-meter-track').element()
    const indicator = screen.getByTestId('fixture-meter-indicator').element()
    for (let cycle = 0; cycle < 2; cycle++) {
      for (const [button, value, fraction] of [
        ['Minimum temperature', 10, 0],
        ['Maximum temperature', 50, 1],
        ['Reset temperature', 30, 0.5]
      ] as const) {
        await screen.getByRole('button', { name: button }).click()
        await expect.element(meter).toHaveAttribute('aria-valuenow', String(value))
        await expect.element(meter).toHaveAttribute('aria-valuemin', '10')
        await expect.element(meter).toHaveAttribute('aria-valuemax', '50')
        await expect.element(meter).toHaveAttribute('aria-valuetext', `${value},0 °C measured`)
        expect(meter.element().textContent).toContain(`${value},0 °C (${value})`)
        const t = track.getBoundingClientRect(),
          i = indicator.getBoundingClientRect()
        expect(i.width).toBeCloseTo(t.width * fraction, 1)
        expect(i.height).toBe(t.height)
        expect(dir === 'rtl' ? i.right : i.left).toBeCloseTo(dir === 'rtl' ? t.right : t.left, 1)
      }
    }
  }
)

it.each(['element', 'callback'] as const)(
  'forwards all refs, native events, attributes and %s render with empty state callbacks',
  async (mode) => {
    const root = createRef<HTMLDivElement>(),
      track = createRef<HTMLDivElement>(),
      indicator = createRef<HTMLDivElement>()
    const label = createRef<HTMLSpanElement>(),
      value = createRef<HTMLSpanElement>()
    const events: string[] = []
    const states: object[] = []
    const classes = (state: Meter.Root.State) => {
      states.push(state)
      return 'caller-class'
    }
    const styles = (state: Meter.Root.State) => {
      states.push(state)
      return { color: 'rgb(20, 60, 90)' }
    }
    const divRender: Meter.Root.Props['render'] =
      mode === 'element' ? (
        <div data-render="element" />
      ) : (
        (props, state) => {
          states.push(state)
          return <div {...props} data-render="callback" />
        }
      )
    const spanRender: Meter.Label.Props['render'] =
      mode === 'element' ? (
        <span data-render="element" />
      ) : (
        (props, state) => {
          states.push(state)
          return <span {...props} data-render="callback" />
        }
      )
    const screen = await render(
      <Meter.Root
        ref={root}
        value={50}
        title="root"
        className={classes}
        style={styles}
        render={divRender}
        onClick={() => events.push('root')}
      >
        <Meter.Label
          ref={label}
          title="label"
          className={classes}
          style={styles}
          render={spanRender}
          onClick={() => events.push('label')}
        >
          Rendered measurement
        </Meter.Label>
        <Meter.Value
          ref={value}
          title="value"
          className={classes}
          style={styles}
          render={spanRender}
          onClick={() => events.push('value')}
        />
        <Meter.Track
          ref={track}
          title="track"
          className={classes}
          style={styles}
          render={divRender}
          onClick={() => events.push('track')}
        >
          <Meter.Indicator
            ref={indicator}
            title="indicator"
            className={classes}
            style={styles}
            render={divRender}
            onClick={() => events.push('indicator')}
          />
        </Meter.Track>
      </Meter.Root>
    )
    expect(root.current).toBe(screen.getByRole('meter', { name: 'Rendered measurement' }).element())
    for (const [ref, title, tag] of [
      [root, 'root', 'DIV'],
      [track, 'track', 'DIV'],
      [indicator, 'indicator', 'DIV'],
      [label, 'label', 'SPAN'],
      [value, 'value', 'SPAN']
    ] as const) {
      expect(ref.current?.tagName).toBe(tag)
      expect(ref.current?.title).toBe(title)
      expect(ref.current?.getAttribute('data-render')).toBe(mode)
      expect(ref.current?.classList.contains('caller-class')).toBe(true)
      expect(getComputedStyle(ref.current!).color).toBe('rgb(20, 60, 90)')
    }
    expect(states.length).toBeGreaterThan(0)
    expect(states.every((state) => Object.keys(state).length === 0)).toBe(true)
    expect(track.current?.parentElement).toBe(root.current)
    expect(indicator.current?.parentElement).toBe(track.current)
    expect(root.current?.children).toHaveLength(4)
    await screen.getByText('Rendered measurement', { exact: true }).click()
    await screen.getByTitle('value').click()
    await screen.getByTitle('indicator').click()
    expect(events).toEqual(['label', 'root', 'value', 'root', 'indicator', 'track', 'root'])
  }
)

it.each(['light', 'dark'])(
  'keeps defaults, earlier CSS, scoped tokens, inline presentation and hidden effective in %s',
  async (theme) => {
    document.documentElement.classList.toggle('dark', theme === 'dark')
    const scope: CSSProperties & {
      '--primary': string
      '--muted': string
      '--muted-foreground': string
    } = {
      '--primary': 'rgb(10, 70, 90)',
      '--muted': 'rgb(220, 230, 240)',
      '--muted-foreground': 'rgb(80, 90, 100)',
      fontFamily: 'monospace'
    }
    try {
      const screen = await render(
        <div style={scope}>
          <Meter.Root value={25} data-testid="default" style={{ width: 240 }}>
            <Meter.Label data-testid="label">Default</Meter.Label>
            <Meter.Value data-testid="value" />
            <Meter.Track data-testid="track">
              <Meter.Indicator data-testid="indicator" />
            </Meter.Track>
          </Meter.Root>
          <MeterContractExample />
          <Meter.Root value={50} aria-label="Inline" style={{ gap: 7 }}>
            <Meter.Label style={{ fontSize: 22 }}>Inline</Meter.Label>
            <Meter.Value style={{ color: 'rgb(1, 2, 3)' }} data-testid="inline-value" />
            <Meter.Track style={{ width: 200, height: 18 }} data-testid="inline-track">
              <Meter.Indicator
                style={{ backgroundColor: 'rgb(4, 5, 6)' }}
                data-testid="inline-indicator"
              />
            </Meter.Track>
          </Meter.Root>
          <Meter.Root value={50} hidden data-testid="hidden-root" />
          <Meter.Root value={50} aria-label="Hidden parts">
            <Meter.Label hidden data-testid="hidden-label">
              Hidden
            </Meter.Label>
            <Meter.Value hidden data-testid="hidden-value" />
            <Meter.Track hidden data-testid="hidden-track">
              <Meter.Indicator />
            </Meter.Track>
            <Meter.Track>
              <Meter.Indicator hidden data-testid="hidden-indicator" />
            </Meter.Track>
          </Meter.Root>
        </div>
      )
      const css = (id: string) => getComputedStyle(screen.getByTestId(id).element())
      expect(css('default').display).toBe('flex')
      expect(css('default').flexWrap).toBe('wrap')
      expect(css('default').gap).toBe('12px')
      expect(css('label').fontSize).toBe('14px')
      expect(css('label').fontWeight).toBe('500')
      expect(css('label').fontFamily).toBe('monospace')
      expect(css('value').fontVariantNumeric).toBe('tabular-nums')
      expect(css('value').color).toBe('rgb(80, 90, 100)')
      expect(css('track').height).toBe('12px')
      expect(css('track').borderRadius).toBe('26px')
      expect(css('track').backgroundColor).toBe('rgb(220, 230, 240)')
      expect(css('indicator').backgroundColor).toBe('rgb(10, 70, 90)')
      expect(css('indicator').width).toBe('60px')
      const custom = screen.getByRole('meter', { name: 'Fixture temperature' }).element()
      expect(getComputedStyle(custom).gap).toBe('20px')
      expect(css('fixture-meter-track').height).toBe('20px')
      expect(css('fixture-meter-track').borderRadius).toBe('4px')
      expect(css('fixture-meter-indicator').backgroundColor).toBe('rgb(20, 60, 90)')
      expect(getComputedStyle(custom.children[0]!).fontSize).toBe('18px')
      expect(getComputedStyle(custom.children[1]!).color).toBe('rgb(90, 40, 70)')
      expect(css('inline-track').height).toBe('18px')
      expect(css('inline-track').width).toBe('200px')
      expect(css('inline-indicator').width).toBe('100px')
      expect(css('inline-indicator').backgroundColor).toBe('rgb(4, 5, 6)')
      expect(css('inline-value').color).toBe('rgb(1, 2, 3)')
      for (const part of ['root', 'track', 'indicator', 'label', 'value'])
        await expect.element(screen.getByTestId(`hidden-${part}`)).not.toBeVisible()
    } finally {
      document.documentElement.classList.remove('dark')
    }
  }
)
