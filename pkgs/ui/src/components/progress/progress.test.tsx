import '../../../fixtures/consumer/src/progress-consumer.css'
import { createRef, type CSSProperties } from 'react'
import * as Public from '@cullenlabs/ui/progress'
import { Progress } from '@cullenlabs/ui/progress'
import { ProgressContractExample } from '../../../fixtures/consumer/src/progress-example'
import '@cullenlabs/ui/styles.css'
import { render } from 'vitest-browser-react'

// Test the public consumer boundary: explicit composition, native status and real browser CSS.
it('exports five runtime parts and no runtime Status', () => {
  expect(Object.keys(Public)).toEqual(['Progress'])
  expect(Object.keys(Progress).sort()).toEqual(['Indicator', 'Label', 'Root', 'Track', 'Value'])
})

it('names independent tasks and leaves all visible composition to the caller', async () => {
  const screen = await render(
    <>
      <Progress.Root value={25}>
        <Progress.Label id="upload-label">Upload</Progress.Label>
        <Progress.Value data-testid="value" />
        <Progress.Track>
          <Progress.Indicator />
        </Progress.Track>
      </Progress.Root>
      <Progress.Root value={75}>
        <Progress.Label>Download</Progress.Label>
      </Progress.Root>
      <Progress.Root value={null} aria-label="Waiting" data-testid="bare" />
    </>
  )
  const progress = screen.getByRole('progressbar', { name: 'Upload' })
  await expect.element(progress).toHaveAttribute('aria-labelledby', 'upload-label')
  await expect.element(progress).toHaveAttribute('aria-valuemin', '0')
  await expect.element(progress).toHaveAttribute('aria-valuemax', '100')
  await expect.element(progress).toHaveAttribute('aria-valuenow', '25')
  await expect.element(progress).toHaveAttribute('aria-valuetext', '25%')
  await expect.element(screen.getByTestId('value')).toHaveTextContent('25%')
  expect(
    screen.getByRole('progressbar', { name: 'Download' }).element().getAttribute('aria-labelledby')
  ).not.toBe('upload-label')
  const bare = screen.getByTestId('bare').element()
  expect(bare.children).toHaveLength(1)
  expect(bare.firstElementChild?.getAttribute('role')).toBe('presentation')
  expect(bare.firstElementChild?.textContent).toBe('x')
  expect(bare.firstElementChild?.getBoundingClientRect().width).toBe(1)
  expect(progress.element().querySelector('[data-slot]')).toBeNull()
  await expect.element(screen.getByTestId('bare')).not.toHaveAttribute('aria-valuenow')
  await expect
    .element(screen.getByTestId('bare'))
    .toHaveAttribute('aria-valuetext', 'indeterminate progress')
})

it('preserves default, localized and callback value text including null children', async () => {
  const ariaValues: [string | null, number | null][] = []
  const screen = await render(
    <>
      <Progress.Root value={30} min={10} max={50} aria-label="Default range">
        <Progress.Value data-testid="default" />
        <Progress.Value data-testid="null-child">{null}</Progress.Value>
        <Progress.Value data-testid="empty">{() => null}</Progress.Value>
      </Progress.Root>
      <Progress.Root
        value={null}
        aria-label="Pending"
        getAriaValueText={(formatted, value) => {
          ariaValues.push([formatted, value])
          return 'Waiting for server'
        }}
      >
        <Progress.Value data-testid="pending-default" />
        <Progress.Value data-testid="pending-null">{null}</Progress.Value>
        <Progress.Value data-testid="pending-callback">
          {(formatted, value) => `${formatted}/${value}`}
        </Progress.Value>
      </Progress.Root>
      <Progress.Root
        value={1234.5}
        min={1000}
        max={2000}
        locale="de-DE"
        format={{ minimumFractionDigits: 1 }}
        aria-label="Localized"
      >
        <Progress.Value data-testid="localized">
          {(formatted, value) => (
            <b>
              {formatted} / {value}
            </b>
          )}
        </Progress.Value>
      </Progress.Root>
      <Progress.Root
        value={30}
        aria-label="Explicit"
        getAriaValueText={() => 'Callback'}
        aria-valuetext="Caller text"
      />
    </>
  )
  await expect
    .element(screen.getByRole('progressbar', { name: 'Default range' }))
    .toHaveAttribute('aria-valuetext', '30%')
  for (const id of ['default', 'null-child'])
    await expect.element(screen.getByTestId(id)).toHaveTextContent('30%')
  for (const id of ['empty', 'pending-default', 'pending-null'])
    expect(screen.getByTestId(id).element().textContent).toBe('')
  await expect
    .element(screen.getByTestId('pending-callback'))
    .toHaveTextContent('indeterminate/null')
  expect(ariaValues).toContainEqual(['', null])
  await expect
    .element(screen.getByRole('progressbar', { name: 'Pending' }))
    .toHaveAttribute('aria-valuetext', 'Waiting for server')
  await expect.element(screen.getByTestId('localized')).toHaveTextContent('1.234,5 / 1234.5')
  await expect
    .element(screen.getByRole('progressbar', { name: 'Localized' }))
    .toHaveAttribute('aria-valuetext', '1.234,5')
  await expect
    .element(screen.getByRole('progressbar', { name: 'Explicit' }))
    .toHaveAttribute('aria-valuetext', 'Caller text')
})

it.each(['ltr', 'rtl'] as const)(
  'updates task status and settled range geometry repeatedly in %s',
  async (dir) => {
    const screen = await render(
      <div dir={dir}>
        <ProgressContractExample />
      </div>
    )
    const progress = screen.getByRole('progressbar', { name: 'Fixture transfer' })
    const track = screen.getByTestId('fixture-progress-track').element()
    const indicator = screen.getByTestId('fixture-progress-indicator').element()
    for (let cycle = 0; cycle < 2; cycle++) {
      for (const [button, value, fraction, status] of [
        ['Start transfer', 10, 0, 'progressing'],
        ['Complete transfer', 50, 1, 'complete'],
        ['Wait for transfer', null, null, 'indeterminate'],
        ['Advance transfer', 30, 0.5, 'progressing']
      ] as const) {
        await screen.getByRole('button', { name: button }).click()
        for (const part of [
          progress.element(),
          track,
          indicator,
          ...progress
            .element()
            .querySelectorAll('span[data-progressing],span[data-complete],span[data-indeterminate]')
        ]) {
          expect(part.hasAttribute(`data-${status}`)).toBe(true)
          for (const other of ['progressing', 'complete', 'indeterminate'].filter(
            (s) => s !== status
          ))
            expect(part.hasAttribute(`data-${other}`)).toBe(false)
        }
        if (value === null) {
          await expect.element(progress).not.toHaveAttribute('aria-valuenow')
          await expect.element(progress).toHaveAttribute('aria-valuetext', 'Waiting for transfer')
          expect(indicator.getAttribute('style') ?? '').not.toContain('width')
          expect(progress.element().textContent).toContain('indeterminate (null)')
        } else {
          await expect.element(progress).toHaveAttribute('aria-valuenow', String(value))
          await expect.element(progress).toHaveAttribute('aria-valuemin', '10')
          await expect.element(progress).toHaveAttribute('aria-valuemax', '50')
          await expect
            .element(progress)
            .toHaveAttribute('aria-valuetext', `${value},0 MB transferred`)
          expect(progress.element().textContent).toContain(`${value},0 MB (${value})`)
          await expect
            .poll(() => indicator.getBoundingClientRect().width)
            .toBeCloseTo(track.getBoundingClientRect().width * fraction!, 1)
          const t = track.getBoundingClientRect(),
            i = indicator.getBoundingClientRect()
          expect(i.height).toBe(t.height)
          expect(dir === 'rtl' ? i.right : i.left).toBeCloseTo(dir === 'rtl' ? t.right : t.left, 1)
        }
      }
    }
  }
)

it('retains native exact-max completion and unmodified range geometry', async () => {
  const screen = await render(
    <Progress.Root value={60} min={10} max={50} aria-label="Over max">
      <Progress.Track>
        <Progress.Indicator data-testid="indicator" />
      </Progress.Track>
    </Progress.Root>
  )
  await expect.element(screen.getByRole('progressbar')).toHaveAttribute('data-progressing')
  await expect.element(screen.getByRole('progressbar')).toHaveAttribute('aria-valuenow', '60')
  expect(screen.getByTestId('indicator').element().getAttribute('style')).toContain('width: 125%')
})

it.each(['element', 'callback'] as const)(
  'forwards every ref, native handler and %s render with native status callbacks',
  async (mode) => {
    const root = createRef<HTMLDivElement>(),
      track = createRef<HTMLDivElement>(),
      indicator = createRef<HTMLDivElement>()
    const label = createRef<HTMLSpanElement>(),
      value = createRef<HTMLSpanElement>()
    const events: string[] = [],
      states: Progress.Status[] = []
    const classes = (state: Progress.Root.State) => {
      states.push(state.status)
      return 'caller-class'
    }
    const styles = (state: Progress.Root.State) => {
      states.push(state.status)
      return { color: 'rgb(20, 60, 90)' }
    }
    const divRender: Progress.Root.Props['render'] =
      mode === 'element' ? (
        <div data-render="element" />
      ) : (
        (props, state) => {
          states.push(state.status)
          return <div {...props} data-render="callback" />
        }
      )
    const spanRender: Progress.Label.Props['render'] =
      mode === 'element' ? (
        <span data-render="element" />
      ) : (
        (props, state) => {
          states.push(state.status)
          return <span {...props} data-render="callback" />
        }
      )
    const screen = await render(
      <Progress.Root
        ref={root}
        value={50}
        title="root"
        className={classes}
        style={styles}
        render={divRender}
        onClick={() => events.push('root')}
      >
        <Progress.Label
          ref={label}
          title="label"
          className={classes}
          style={styles}
          render={spanRender}
          onClick={() => events.push('label')}
        >
          Rendered task
        </Progress.Label>
        <Progress.Value
          ref={value}
          title="value"
          className={classes}
          style={styles}
          render={spanRender}
          onClick={() => events.push('value')}
        />
        <Progress.Track
          ref={track}
          title="track"
          className={classes}
          style={styles}
          render={divRender}
          onClick={() => events.push('track')}
        >
          <Progress.Indicator
            ref={indicator}
            title="indicator"
            className={classes}
            style={styles}
            render={divRender}
            onClick={() => events.push('indicator')}
          />
        </Progress.Track>
      </Progress.Root>
    )
    expect(root.current).toBe(screen.getByRole('progressbar', { name: 'Rendered task' }).element())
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
    expect(states.every((state) => state === 'progressing')).toBe(true)
    expect(track.current?.parentElement).toBe(root.current)
    expect(indicator.current?.parentElement).toBe(track.current)
    expect(root.current?.children).toHaveLength(4)
    await screen.getByText('Rendered task', { exact: true }).click()
    await screen.getByTitle('value').click()
    await screen.getByTitle('indicator').click()
    expect(events).toEqual(['label', 'root', 'value', 'root', 'indicator', 'track', 'root'])
  }
)

it.each(['light', 'dark'])(
  'keeps styled defaults and consumer overrides with native hidden in %s',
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
          <Progress.Root value={25} data-testid="default" style={{ width: 240 }}>
            <Progress.Label data-testid="label">Default</Progress.Label>
            <Progress.Value data-testid="value" />
            <Progress.Track data-testid="track">
              <Progress.Indicator data-testid="indicator" />
            </Progress.Track>
          </Progress.Root>
          <ProgressContractExample />
          <Progress.Root value={50} aria-label="Inline" style={{ gap: 7 }}>
            <Progress.Label style={{ fontSize: 22 }}>Inline</Progress.Label>
            <Progress.Value style={{ color: 'rgb(1, 2, 3)' }} data-testid="inline-value" />
            <Progress.Track style={{ width: 200, height: 18 }} data-testid="inline-track">
              <Progress.Indicator
                style={{ width: 80, backgroundColor: 'rgb(4, 5, 6)' }}
                data-testid="inline-indicator"
              />
            </Progress.Track>
          </Progress.Root>
          <Progress.Root value={50} hidden data-testid="hidden-root" />
          <Progress.Root value={50} aria-label="Hidden parts">
            <Progress.Label hidden data-testid="hidden-label">
              Hidden
            </Progress.Label>
            <Progress.Value hidden data-testid="hidden-value" />
            <Progress.Track hidden data-testid="hidden-track">
              <Progress.Indicator />
            </Progress.Track>
            <Progress.Track>
              <Progress.Indicator hidden data-testid="hidden-indicator" />
            </Progress.Track>
          </Progress.Root>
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
      expect(css('indicator').transitionDuration).toBe('0.15s')
      const custom = screen.getByRole('progressbar', { name: 'Fixture transfer' }).element()
      expect(getComputedStyle(custom).gap).toBe('20px')
      expect(css('fixture-progress-track').height).toBe('20px')
      expect(css('fixture-progress-track').borderRadius).toBe('4px')
      expect(css('fixture-progress-indicator').backgroundColor).toBe('rgb(20, 60, 90)')
      expect(getComputedStyle(custom.children[0]!).fontSize).toBe('18px')
      expect(getComputedStyle(custom.children[1]!).color).toBe('rgb(90, 40, 70)')
      expect(css('inline-track').height).toBe('18px')
      expect(css('inline-indicator').width).toBe('80px')
      expect(css('inline-indicator').backgroundColor).toBe('rgb(4, 5, 6)')
      expect(css('inline-value').color).toBe('rgb(1, 2, 3)')
      for (const part of ['root', 'track', 'indicator', 'label', 'value'])
        await expect.element(screen.getByTestId(`hidden-${part}`)).not.toBeVisible()
    } finally {
      document.documentElement.classList.remove('dark')
    }
  }
)
