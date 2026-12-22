import { useState } from 'react'
import { Progress } from '@cullenlabs/ui/progress'

export function ProgressContractExample() {
  const [value, setValue] = useState<number | null>(30)
  return (
    <section aria-label="Progress contract">
      <button type="button" onClick={() => setValue(10)}>
        Start transfer
      </button>
      <button type="button" onClick={() => setValue(30)}>
        Advance transfer
      </button>
      <button type="button" onClick={() => setValue(50)}>
        Complete transfer
      </button>
      <button type="button" onClick={() => setValue(null)}>
        Wait for transfer
      </button>
      <Progress.Root
        value={value}
        min={10}
        max={50}
        locale="de-DE"
        format={{ style: 'unit', unit: 'megabyte', minimumFractionDigits: 1 }}
        getAriaValueText={(formatted, current) =>
          current === null ? 'Waiting for transfer' : `${formatted} transferred`
        }
        className="consumer-progress"
      >
        <Progress.Label className="consumer-progress-label">Fixture transfer</Progress.Label>
        <Progress.Value className="consumer-progress-value">
          {(formatted, current) => `${formatted} (${current})`}
        </Progress.Value>
        <Progress.Track className="consumer-progress-track" data-testid="fixture-progress-track">
          <Progress.Indicator
            className="consumer-progress-indicator"
            data-testid="fixture-progress-indicator"
          />
        </Progress.Track>
      </Progress.Root>
    </section>
  )
}
