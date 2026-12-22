import { useState } from 'react'
import { Meter } from '@cullenlabs/ui/meter'

export function MeterContractExample() {
  const [temperature, setTemperature] = useState(30)
  return (
    <section aria-label="Meter contract">
      <button type="button" onClick={() => setTemperature(10)}>
        Minimum temperature
      </button>
      <button type="button" onClick={() => setTemperature(50)}>
        Maximum temperature
      </button>
      <button type="button" onClick={() => setTemperature(30)}>
        Reset temperature
      </button>
      <Meter.Root
        value={temperature}
        min={10}
        max={50}
        locale="de-DE"
        format={{ style: 'unit', unit: 'celsius', minimumFractionDigits: 1 }}
        getAriaValueText={(formatted) => `${formatted} measured`}
        className="consumer-meter"
      >
        <Meter.Label className="consumer-meter-label">Fixture temperature</Meter.Label>
        <Meter.Value className="consumer-meter-value">
          {(formatted, value) => `${formatted} (${value})`}
        </Meter.Value>
        <Meter.Track className="consumer-meter-track" data-testid="fixture-meter-track">
          <Meter.Indicator
            className="consumer-meter-indicator"
            data-testid="fixture-meter-indicator"
          />
        </Meter.Track>
      </Meter.Root>
    </section>
  )
}
