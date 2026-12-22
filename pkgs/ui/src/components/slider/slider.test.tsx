import { createRef, useState } from 'react'
import { userEvent } from 'vitest/browser'
import * as Public from '@cullenlabs/ui/slider'
import { Slider } from '@cullenlabs/ui/slider'
import { DirectionProvider } from '@cullenlabs/ui/direction-provider'
import { Field } from '@cullenlabs/ui/field'
import { Fieldset } from '@cullenlabs/ui/fieldset'
import '@cullenlabs/ui/styles.css'
import { render } from 'vitest-browser-react'

it('exports exactly seven explicit parts without an implicit composition', async () => {
  expect(Object.keys(Public)).toEqual(['Slider'])
  expect(Object.keys(Slider).sort()).toEqual([
    'Control',
    'Indicator',
    'Label',
    'Root',
    'Thumb',
    'Track',
    'Value'
  ])
  const screen = await render(<Slider.Root data-testid="bare" />)
  expect(screen.getByTestId('bare').element().children).toHaveLength(0)
})

it.each(['rtl', 'vertical'] as const)(
  'preserves %s pointer geometry and keyboard direction',
  async (axis) => {
    const vertical = axis === 'vertical'
    const screen = await render(
      <DirectionProvider direction={vertical ? 'ltr' : 'rtl'}>
        <div dir={vertical ? 'ltr' : 'rtl'} style={{ width: 240, height: 240, padding: 16 }}>
          <Slider.Root
            defaultValue={20}
            orientation={vertical ? 'vertical' : 'horizontal'}
            step={5}
          >
            <Slider.Control data-testid="control">
              <Slider.Track data-testid="track">
                <Slider.Indicator />
              </Slider.Track>
              <Slider.Thumb aria-label="Directional" data-testid="thumb" />
            </Slider.Control>
          </Slider.Root>
        </div>
      </DirectionProvider>
    )
    const control = screen.getByTestId('control')
    const bounds = control.element().getBoundingClientRect()
    const input = screen.getByRole('slider', { name: 'Directional' })
    await control.click({
      position: vertical
        ? { x: bounds.width / 2, y: bounds.height * 0.25 }
        : { x: bounds.width * 0.25, y: bounds.height / 2 }
    })
    await expect.element(input).toHaveValue('75')
    await expect.element(input).toHaveFocus()
    await userEvent.keyboard(vertical ? '{ArrowUp}' : '{ArrowLeft}')
    await expect.element(input).toHaveValue('80')
    const thumb = screen.getByTestId('thumb').element().getBoundingClientRect()
    expect(vertical ? thumb.y + thumb.height / 2 : thumb.x + thumb.width / 2).toBeCloseTo(
      vertical ? bounds.bottom - bounds.height * 0.8 : bounds.right - bounds.width * 0.8,
      1
    )
    const track = screen.getByTestId('track').element().getBoundingClientRect()
    expect(vertical ? track.width : track.height).toBe(12)
  }
)

it('inherits Field and Fieldset disability without submitting disabled values', async () => {
  const form = createRef<HTMLFormElement>()
  const screen = await render(
    <form ref={form} style={{ width: 240, padding: 16 }}>
      <Field.Root disabled name="field">
        <Field.Label>Disabled field</Field.Label>
        <Slider.Root defaultValue={30}>
          <Slider.Control data-testid="field-control">
            <Slider.Track>
              <Slider.Indicator />
            </Slider.Track>
            <Slider.Thumb />
          </Slider.Control>
        </Slider.Root>
      </Field.Root>
      <Fieldset.Root disabled>
        <Fieldset.Legend>Disabled group</Fieldset.Legend>
        <Field.Root name="fieldset">
          <Field.Label>Disabled grouped field</Field.Label>
          <Slider.Root defaultValue={40}>
            <Slider.Control>
              <Slider.Track>
                <Slider.Indicator />
              </Slider.Track>
              <Slider.Thumb />
            </Slider.Control>
          </Slider.Root>
        </Field.Root>
      </Fieldset.Root>
      <Slider.Root name="enabled" defaultValue={50}>
        <Slider.Control>
          <Slider.Track>
            <Slider.Indicator />
          </Slider.Track>
          <Slider.Thumb aria-label="Enabled" />
        </Slider.Control>
      </Slider.Root>
    </form>
  )
  await expect
    .element(screen.getByRole('slider', { name: 'Disabled field', exact: true }))
    .toBeDisabled()
  await expect
    .element(screen.getByRole('slider', { name: 'Disabled grouped field' }))
    .toBeDisabled()
  expect(new FormData(form.current!).getAll('field')).toEqual([])
  expect(new FormData(form.current!).getAll('fieldset')).toEqual([])
  expect(new FormData(form.current!).get('enabled')).toBe('50')
  const control = screen.getByTestId('field-control')
  const bounds = control.element().getBoundingClientRect()
  await control.click({ position: { x: bounds.width * 0.75, y: bounds.height / 2 } })
  await expect
    .element(screen.getByRole('slider', { name: 'Disabled field', exact: true }))
    .toHaveValue('30')
})

it.each([
  ['push', [80, 90]],
  ['swap', [50, 80]],
  ['none', [50, 60]]
] as const)(
  'preserves %s collisions and minimum step distance during a real drag',
  async (behavior, expected) => {
    const form = createRef<HTMLFormElement>()
    const screen = await render(
      <form ref={form} style={{ width: 240, padding: 16 }}>
        <Slider.Root
          name="range"
          defaultValue={[20, 60]}
          step={5}
          minStepsBetweenValues={2}
          thumbCollisionBehavior={behavior}
        >
          <Slider.Control data-testid="control">
            <Slider.Track>
              <Slider.Indicator />
            </Slider.Track>
            <Slider.Thumb index={0} aria-label="Start" data-testid="start" />
            <Slider.Thumb index={1} aria-label="End" />
          </Slider.Control>
        </Slider.Root>
      </form>
    )
    const control = screen.getByTestId('control')
    const bounds = control.element().getBoundingClientRect()
    await userEvent.dragAndDrop(screen.getByTestId('start'), control, {
      targetPosition: { x: bounds.width * 0.8, y: bounds.height / 2 }
    })
    await expect
      .element(screen.getByRole('slider', { name: 'Start' }))
      .toHaveValue(String(expected[0]))
    await expect
      .element(screen.getByRole('slider', { name: 'End' }))
      .toHaveValue(String(expected[1]))
    expect(new FormData(form.current!).getAll('range')).toEqual(expected.map(String))
  }
)

it.each(['center', 'edge'] as const)(
  'keeps %s endpoint alignment and nonzero fractional steps',
  async (alignment) => {
    const screen = await render(
      <div style={{ width: 240, padding: 16 }}>
        <Slider.Root defaultValue={-10} min={-10} max={10} step={0.5} thumbAlignment={alignment}>
          <Slider.Control data-testid="control">
            <Slider.Track>
              <Slider.Indicator />
            </Slider.Track>
            <Slider.Thumb aria-label="Bounded" data-testid="thumb" />
          </Slider.Control>
        </Slider.Root>
      </div>
    )
    const control = screen.getByTestId('control').element().getBoundingClientRect()
    const thumb = screen.getByTestId('thumb')
    await expect
      .poll(() => thumb.element().getBoundingClientRect().left)
      .toBeCloseTo(control.left - (alignment === 'center' ? 8 : 0), 1)
    await userEvent.tab()
    const input = screen.getByRole('slider', { name: 'Bounded' })
    await expect.element(input).toHaveFocus()
    await userEvent.keyboard('{ArrowRight}')
    await expect.element(input).toHaveValue('-9.5')
    await userEvent.keyboard('{End}')
    await expect.element(input).toHaveValue('10')
    await expect
      .poll(() => thumb.element().getBoundingClientRect().right)
      .toBeCloseTo(control.right + (alignment === 'center' ? 8 : 0), 1)
  }
)

it('allows a track press while independently canceling an uncontrolled change', async () => {
  const screen = await render(
    <div style={{ width: 240, padding: 16, display: 'grid', gap: 32 }}>
      <Slider.Root defaultValue={20}>
        <Slider.Control data-testid="allowed">
          <Slider.Track>
            <Slider.Indicator />
          </Slider.Track>
          <Slider.Thumb aria-label="Allowed" />
        </Slider.Control>
      </Slider.Root>
      <Slider.Root defaultValue={20} onValueChange={(_value, details) => details.cancel()}>
        <Slider.Control data-testid="canceled">
          <Slider.Track>
            <Slider.Indicator />
          </Slider.Track>
          <Slider.Thumb aria-label="Canceled" />
        </Slider.Control>
      </Slider.Root>
    </div>
  )
  for (const [id, label, value] of [
    ['allowed', 'Allowed', '75'],
    ['canceled', 'Canceled', '20']
  ] as const) {
    const control = screen.getByTestId(id)
    const bounds = control.element().getBoundingClientRect()
    await control.click({ position: { x: bounds.width * 0.75, y: bounds.height / 2 } })
    await expect.element(screen.getByRole('slider', { name: label })).toHaveValue(value)
  }
})

it('allows a track press while independently vetoing the native Control handler', async () => {
  const screen = await render(
    <div style={{ width: 240, padding: 16, display: 'grid', gap: 32 }}>
      <Slider.Root defaultValue={20}>
        <Slider.Control data-testid="allowed">
          <Slider.Track>
            <Slider.Indicator />
          </Slider.Track>
          <Slider.Thumb aria-label="Allowed" />
        </Slider.Control>
      </Slider.Root>
      <Slider.Root defaultValue={20}>
        <Slider.Control
          data-testid="vetoed"
          onPointerDown={(event) => event.preventBaseUIHandler()}
        >
          <Slider.Track>
            <Slider.Indicator />
          </Slider.Track>
          <Slider.Thumb aria-label="Vetoed" />
        </Slider.Control>
      </Slider.Root>
    </div>
  )
  for (const [id, label, value] of [
    ['allowed', 'Allowed', '75'],
    ['vetoed', 'Vetoed', '20']
  ] as const) {
    const control = screen.getByTestId(id)
    const bounds = control.element().getBoundingClientRect()
    // Press the bare track, not a thumb/input: no competing native input path can veto it.
    await control.click({ position: { x: bounds.width * 0.75, y: bounds.height / 2 } })
    await expect.element(screen.getByRole('slider', { name: label })).toHaveValue(value)
  }
})

// Public composition is the contract: measure actual presentation, not recipe class names.
it('gives an explicitly composed slider a 12px track and 16px thumb', async () => {
  const screen = await render(
    <div style={{ width: 240, padding: 16 }}>
      <Slider.Root defaultValue={25}>
        <Slider.Label>Volume</Slider.Label>
        <Slider.Value />
        <Slider.Control>
          <Slider.Track data-testid="track">
            <Slider.Indicator />
          </Slider.Track>
          <Slider.Thumb data-testid="thumb" />
        </Slider.Control>
      </Slider.Root>
    </div>
  )
  expect(getComputedStyle(screen.getByTestId('track').element()).height).toBe('12px')
  expect(getComputedStyle(screen.getByTestId('thumb').element()).width).toBe('16px')
  expect(getComputedStyle(screen.getByTestId('thumb').element()).height).toBe('16px')
})

it('changes and commits a single value through track presses, thumb drags and native keyboard focus', async () => {
  const form = createRef<HTMLFormElement>()
  const changes: Array<[number, string, number]> = []
  const commits: Array<[number, string]> = []
  const screen = await render(
    <form ref={form} style={{ width: 240, padding: 16 }}>
      <Slider.Root
        name="volume"
        defaultValue={20}
        step={5}
        onValueChange={(value, details) =>
          changes.push([value, details.reason, details.activeThumbIndex])
        }
        onValueCommitted={(value, details) => {
          expect(Object.keys(details).sort()).toEqual(['event', 'reason'])
          commits.push([value, details.reason])
        }}
      >
        <Slider.Label>Volume</Slider.Label>
        <Slider.Value />
        <Slider.Control data-testid="control">
          <Slider.Track>
            <Slider.Indicator />
          </Slider.Track>
          <Slider.Thumb data-testid="thumb" />
        </Slider.Control>
      </Slider.Root>
    </form>
  )
  const control = screen.getByTestId('control')
  const bounds = control.element().getBoundingClientRect()
  const input = screen.getByRole('slider', { name: 'Volume' })
  await control.click({ position: { x: bounds.width * 0.6, y: bounds.height / 2 } })
  await expect.element(input).toHaveValue('60')
  await expect.element(input).toHaveFocus()
  expect(changes.at(-1)).toEqual([60, 'track-press', 0])
  expect(commits.at(-1)).toEqual([60, 'track-press'])
  await userEvent.dragAndDrop(screen.getByTestId('thumb'), control, {
    targetPosition: { x: bounds.width * 0.3, y: bounds.height / 2 }
  })
  await expect.element(input).toHaveValue('30')
  expect(changes.at(-1)).toEqual([30, 'drag', 0])
  expect(commits.at(-1)).toEqual([30, 'drag'])
  for (const [key, value] of [
    ['{ArrowRight}', 35],
    ['{ArrowLeft}', 30],
    ['{PageUp}', 40],
    ['{PageDown}', 30],
    ['{Home}', 0],
    ['{End}', 100]
  ] as const) {
    await userEvent.keyboard(key)
    await expect.element(input).toHaveValue(String(value))
    expect(changes.at(-1)).toEqual([value, 'keyboard', 0])
    expect(commits.at(-1)).toEqual([value, 'keyboard'])
    expect(new FormData(form.current!).get('volume')).toBe(String(value))
  }
})

it.each([2, 3])(
  'keeps %i explicit thumbs and repeated controlled updates in sync with form values',
  async (count) => {
    const form = createRef<HTMLFormElement>()
    function Example() {
      const [values, setValues] = useState<readonly number[]>(count === 2 ? [20, 80] : [20, 50, 80])
      return (
        <form ref={form} style={{ width: 240, padding: 16 }}>
          <button type="button" onClick={() => setValues(count === 2 ? [10, 90] : [10, 50, 90])}>
            Set endpoints
          </button>
          <button type="button" onClick={() => setValues(count === 2 ? [20, 80] : [20, 50, 80])}>
            Restore values
          </button>
          <Slider.Root name="range" value={values} onValueChange={setValues} step={5}>
            <Slider.Label>Range</Slider.Label>
            <Slider.Value />
            <Slider.Control data-testid="control">
              <Slider.Track>
                <Slider.Indicator data-testid="indicator" />
              </Slider.Track>
              <Slider.Thumb index={0} aria-label="Start" data-testid="start" />
              {count === 3 && <Slider.Thumb index={1} aria-label="Middle" />}
              <Slider.Thumb index={count - 1} aria-label="End" />
            </Slider.Control>
          </Slider.Root>
        </form>
      )
    }
    const screen = await render(<Example />)
    const start = screen.getByRole('slider', { name: 'Start' })
    const control = screen.getByTestId('control')
    const bounds = control.element().getBoundingClientRect()
    for (let cycle = 0; cycle < 2; cycle++) {
      await screen.getByRole('button', { name: 'Set endpoints' }).click()
      await expect.element(start).toHaveValue('10')
      expect(new FormData(form.current!).getAll('range')).toEqual(
        count === 2 ? ['10', '90'] : ['10', '50', '90']
      )
      await control.click({ position: { x: bounds.width * 0.2, y: bounds.height / 2 } })
      await expect.element(start).toHaveValue('20')
      await userEvent.dragAndDrop(screen.getByTestId('start'), control, {
        targetPosition: { x: bounds.width * 0.3, y: bounds.height / 2 }
      })
      await expect.element(start).toHaveValue('30')
      await expect.element(start).toHaveFocus()
      await userEvent.keyboard('{ArrowRight}')
      await expect.element(start).toHaveValue('35')
      expect(new FormData(form.current!).getAll('range')).toEqual(
        count === 2 ? ['35', '90'] : ['35', '50', '90']
      )
      const indicator = screen.getByTestId('indicator').element().getBoundingClientRect()
      expect(indicator.width).toBeCloseTo(bounds.width * 0.55, 1)
      await screen.getByRole('button', { name: 'Restore values' }).click()
      await expect.element(start).toHaveValue('20')
    }
  }
)
