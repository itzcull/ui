import { useState } from 'react'
import { Slider } from '@cullenlabs/ui/slider'
import { Button } from '@cullenlabs/ui/button'

export function SliderContractExample() {
  const [range, setRange] = useState<readonly number[]>([20, 80])
  const [submitted, setSubmitted] = useState('Not submitted')
  return (
    <section aria-label="Slider contract" className="consumer-slider-example">
      <h2>Scalar and range sliders</h2>
      <form
        aria-label="Fixture slider values"
        onSubmit={(event) => {
          event.preventDefault()
          const data = new FormData(event.currentTarget)
          setSubmitted(`volume=${data.get('volume')}; range=${data.getAll('range').join(',')}`)
        }}
      >
        <Slider.Root name="volume" defaultValue={20} step={5}>
          <Slider.Label>Fixture volume</Slider.Label>
          <Slider.Value data-testid="fixture-volume-value" />
          <Slider.Control data-testid="fixture-volume-control" className="consumer-slider-control">
            <Slider.Track>
              <Slider.Indicator />
            </Slider.Track>
            <Slider.Thumb data-testid="fixture-volume-thumb" />
          </Slider.Control>
        </Slider.Root>
        <Slider.Root
          name="range"
          value={range}
          onValueChange={setRange}
          step={5}
          className="consumer-slider-range"
        >
          <Slider.Label>Fixture range</Slider.Label>
          <Slider.Value data-testid="fixture-range-value" style={{ letterSpacing: 2 }} />
          <Slider.Control data-testid="fixture-range-control" className="consumer-slider-control">
            <Slider.Track className="consumer-slider-track" data-testid="fixture-range-track">
              <Slider.Indicator />
            </Slider.Track>
            <Slider.Thumb
              index={0}
              aria-label="Fixture range start"
              data-testid="fixture-range-start"
            />
            <Slider.Thumb
              index={1}
              aria-label="Fixture range end"
              data-testid="fixture-range-end"
            />
          </Slider.Control>
        </Slider.Root>
        <div className="consumer-slider-actions">
          <Button type="button" onClick={() => setRange([10, 90])}>
            Set fixture endpoints
          </Button>
          <Button type="button" onClick={() => setRange([20, 80])}>
            Restore fixture values
          </Button>
          <Button type="submit">Read fixture values</Button>
        </div>
        <output data-testid="fixture-submitted">{submitted}</output>
      </form>
    </section>
  )
}
