import { createRef, type RefObject } from 'react'
import { render } from 'vitest-browser-react'
import { userEvent } from 'vitest/browser'
import { Slider } from '@cullenlabs/ui/slider'
import { Slider as NativeSlider } from '@base-ui/react/slider'
import '@cullenlabs/ui/styles.css'

function attachedElement<T extends HTMLElement>(ref: RefObject<T | null>): T {
  const element = ref.current
  if (!element || !element.isConnected)
    throw new Error('Slider ref must point to a connected element')
  return element
}

for (const [source, Parts] of [
  ['raw', NativeSlider],
  ['public', Slider]
] as const) {
  it(`${source} keeps refs, custom rendering and live presentation callbacks connected to native values`, async (context) => {
    const refs = {
      root: createRef<HTMLDivElement>(),
      control: createRef<HTMLDivElement>(),
      track: createRef<HTMLDivElement>(),
      indicator: createRef<HTMLDivElement>(),
      thumb: createRef<HTMLDivElement>(),
      label: createRef<HTMLDivElement>(),
      value: createRef<HTMLOutputElement>(),
      input: createRef<HTMLInputElement>()
    }
    const states: { part: string; state: Slider.Root.State }[] = []
    const focused: { target: EventTarget; currentTarget: EventTarget }[] = []
    function presentation(part: string) {
      return {
        className: (state: Slider.Root.State) => `caller-${part}-${state.values[0]}`,
        style: (state: Slider.Root.State) => {
          states.push({ part, state })
          return { outlineOffset: state.values[0] === 35 ? 5 : 3 }
        }
      }
    }
    const screen = await render(
      <div style={{ width: 240, padding: 16 }}>
        <Parts.Root
          defaultValue={30}
          step={5}
          locale="de-DE"
          format={{ minimumFractionDigits: 1 }}
          ref={refs.root}
          {...presentation('root')}
          render={(props, state) => <section {...props} data-value={state.values[0]} />}
        >
          <Parts.Label ref={refs.label} style={{ letterSpacing: 2 }}>
            Gain
          </Parts.Label>
          <Parts.Value ref={refs.value}>
            {(formatted, values) => `${formatted.join(' / ')}: ${values.join(',')}`}
          </Parts.Value>
          <Parts.Control ref={refs.control} {...presentation('control')} render={<article />}>
            <Parts.Track ref={refs.track} {...presentation('track')}>
              <Parts.Indicator ref={refs.indicator} {...presentation('indicator')} />
            </Parts.Track>
            <Parts.Thumb
              ref={refs.thumb}
              inputRef={refs.input}
              {...presentation('thumb')}
              getAriaLabel={(index) => `Channel ${index + 1}`}
              getAriaValueText={(formatted, value, index) =>
                `${formatted} units; raw ${value}; channel ${index + 1}`
              }
              onFocus={(event) =>
                focused.push({ target: event.target, currentTarget: event.currentTarget })
              }
            />
          </Parts.Control>
        </Parts.Root>
      </div>
    )
    const input = screen.getByRole('slider', { name: 'Channel 1' })
    expect(refs.input.current).toBe(input.element())
    expect(attachedElement(refs.thumb).contains(refs.input.current)).toBe(true)
    expect(attachedElement(refs.root).tagName).toBe('SECTION')
    expect(attachedElement(refs.control).tagName).toBe('ARTICLE')
    expect(attachedElement(refs.value).tagName).toBe('OUTPUT')
    await screen.getByText('Gain', { exact: true }).click()
    await expect.element(input).toHaveFocus()
    expect(focused).toEqual([{ target: refs.input.current, currentTarget: refs.thumb.current }])
    await userEvent.keyboard('{ArrowRight}')
    await expect.element(input).toHaveValue('35')
    await expect.element(input).toHaveAttribute('aria-valuetext', '35,0 units; raw 35; channel 1')
    expect(attachedElement(refs.value).textContent).toBe('35,0: 35')
    expect(attachedElement(refs.root).getAttribute('data-value')).toBe('35')
    for (const part of ['root', 'control', 'track', 'indicator', 'thumb'] as const) {
      const element = refs[part].current!
      expect(element.classList.contains(`caller-${part}-35`)).toBe(true)
      expect(getComputedStyle(element).outlineOffset).toBe('5px')
      expect(states.filter((record) => record.part === part).at(-1)?.state).toMatchObject({
        values: [35],
        orientation: 'horizontal',
        step: 5,
        disabled: false
      })
    }
    expect(getComputedStyle(refs.label.current!).letterSpacing).toBe('2px')
    Object.assign(context.task.meta, {
      sliderPresentation: {
        source,
        states,
        inputType: attachedElement(refs.input).type,
        focusTarget: attachedElement(refs.input).tagName,
        focusCurrentTarget: attachedElement(refs.thumb).tagName
      }
    })
    await screen.unmount()
    for (const ref of Object.values(refs)) expect(ref.current).toBeNull()
  })
}

it.each(['light', 'dark'])(
  'preserves earlier CSS, inline overrides and hidden parts in %s',
  async (theme) => {
    const wasDark = document.documentElement.classList.contains('dark')
    document.documentElement.classList.toggle('dark', theme === 'dark')
    const stylesheet = document.createElement('style')
    stylesheet.textContent = `.slider-test-scope { --primary: rgb(20, 60, 90); font-family: monospace; } .slider-test-track { height: 18px; border-radius: 2px; } .slider-test-thumb { width: 24px; height: 24px; }`
    document.head.prepend(stylesheet)
    try {
      const screen = await render(
        <div className="slider-test-scope" style={{ width: 240, padding: 16 }}>
          <Slider.Root defaultValue={25}>
            <Slider.Label data-testid="label">Extended volume</Slider.Label>
            <Slider.Control>
              <Slider.Track
                className="slider-test-track"
                data-testid="track"
                style={{ height: 20 }}
              >
                <Slider.Indicator data-testid="indicator" />
              </Slider.Track>
              <Slider.Thumb className="slider-test-thumb" data-testid="thumb" />
            </Slider.Control>
          </Slider.Root>
          <Slider.Root hidden data-testid="hidden" defaultValue={10}>
            <Slider.Control>
              <Slider.Track>
                <Slider.Indicator />
              </Slider.Track>
              <Slider.Thumb aria-label="Hidden" />
            </Slider.Control>
          </Slider.Root>
        </div>
      )
      expect(getComputedStyle(screen.getByTestId('label').element()).fontFamily).toBe('monospace')
      expect(getComputedStyle(screen.getByTestId('track').element()).height).toBe('20px')
      expect(getComputedStyle(screen.getByTestId('track').element()).borderRadius).toBe('2px')
      expect(getComputedStyle(screen.getByTestId('thumb').element()).width).toBe('24px')
      expect(getComputedStyle(screen.getByTestId('indicator').element()).backgroundColor).toBe(
        'rgb(20, 60, 90)'
      )
      await expect.element(screen.getByTestId('hidden')).not.toBeVisible()
      expect(screen.getByTestId('hidden').element().getBoundingClientRect().height).toBe(0)
    } finally {
      stylesheet.remove()
      document.documentElement.classList.toggle('dark', wasDark)
    }
  }
)

it('associates all range inputs with a form outside the slider', async () => {
  const form = createRef<HTMLFormElement>()
  const screen = await render(
    <>
      <form id="slider-settings" ref={form} />
      <Slider.Root
        form="slider-settings"
        name="range"
        defaultValue={[20, 80]}
        style={{ width: 240 }}
      >
        <Slider.Control>
          <Slider.Track>
            <Slider.Indicator />
          </Slider.Track>
          <Slider.Thumb index={0} aria-label="Start" />
          <Slider.Thumb index={1} aria-label="End" />
        </Slider.Control>
      </Slider.Root>
    </>
  )
  expect(new FormData(form.current!).getAll('range')).toEqual(['20', '80'])
  await userEvent.tab()
  await expect.element(screen.getByRole('slider', { name: 'Start' })).toHaveFocus()
  await userEvent.keyboard('{ArrowRight}')
  expect(new FormData(form.current!).getAll('range')).toEqual(['21', '80'])
})
