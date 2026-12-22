import { useState } from 'react'
import { RadioGroup } from '@base-ui/react/radio-group'
import { Radio } from '@cullenlabs/ui/radio'
import { Button } from '@cullenlabs/ui/button'

export function RadioContractExample() {
  const [saved, setSaved] = useState('Not saved')
  return (
    <form
      className="fixture-radio"
      onSubmit={(event) => {
        event.preventDefault()
        setSaved(`Saved: ${new FormData(event.currentTarget).get('delivery') ?? 'none'}`)
      }}
    >
      <fieldset>
        <legend>Radio delivery choice</legend>
        <RadioGroup name="delivery" aria-label="Radio delivery choice" className="fixture-radio">
          {(['Email', 'SMS'] as const).map((label) => (
            <label key={label} className="fixture-radio-option">
              <Radio.Root
                value={label.toLowerCase()}
                nativeButton
                render={<button type="button" />}
              >
                <Radio.Indicator>
                  <span aria-hidden="true">●</span>
                </Radio.Indicator>
              </Radio.Root>
              {label}
            </label>
          ))}
        </RadioGroup>
      </fieldset>
      <Button type="submit">Save radio choice</Button>
      <output>{saved}</output>
    </form>
  )
}
