import { useState } from 'react'
import { Radio } from '@cullenlabs/ui/radio'
import { RadioGroup } from '@cullenlabs/ui/radio-group'
import { Field } from '@cullenlabs/ui/field'
import { Fieldset } from '@cullenlabs/ui/fieldset'
import { Button } from '@cullenlabs/ui/button'

export function RadioGroupContractExample() {
  const [cadence, setCadence] = useState<string | null>('daily')
  const [submitted, setSubmitted] = useState('Not submitted')
  return (
    <section aria-label="RadioGroup contract" className="consumer-radio-group-example">
      <h2>RadioGroup contract</h2>
      <p>Public RadioGroup with explicitly composed Radio buttons, labels and indicators.</p>
      <form
        aria-label="Fixture radio choices"
        className="consumer-radio-group-form"
        onSubmit={(event) => {
          event.preventDefault()
          setSubmitted(JSON.stringify(Object.fromEntries(new FormData(event.currentTarget))))
        }}
      >
        <Fieldset.Root>
          <Fieldset.Legend>Fixture update preferences</Fieldset.Legend>
          <Field.Root name="delivery">
            <Field.Label>Fixture delivery method</Field.Label>
            <Field.Description>Choose how to receive updates.</Field.Description>
            <RadioGroup defaultValue="email">
              {['Email', 'Text'].map((label) => (
                <Field.Item key={label} className="consumer-radio-group-choice">
                  <Field.Label>{label}</Field.Label>
                  <Radio.Root
                    value={label.toLowerCase()}
                    className="consumer-radio-group-radio"
                    nativeButton
                    render={<button type="button" />}
                  >
                    <Radio.Indicator aria-hidden="true">●</Radio.Indicator>
                  </Radio.Root>
                </Field.Item>
              ))}
            </RadioGroup>
          </Field.Root>
          <Field.Root name="cadence">
            <Field.Label>Fixture update frequency</Field.Label>
            <RadioGroup
              value={cadence}
              onValueChange={setCadence}
              className="consumer-radio-group-spaced"
              style={() => ({ padding: 13 })}
            >
              {['Daily', 'Weekly'].map((label) => (
                <Field.Item key={label} className="consumer-radio-group-choice">
                  <Field.Label>{label}</Field.Label>
                  <Radio.Root
                    value={label.toLowerCase()}
                    className="consumer-radio-group-radio"
                    nativeButton
                    render={<button type="button" />}
                  >
                    <Radio.Indicator aria-hidden="true">●</Radio.Indicator>
                  </Radio.Root>
                </Field.Item>
              ))}
            </RadioGroup>
          </Field.Root>
        </Fieldset.Root>
        <Button type="button" variant="outline" onClick={() => setCadence('daily')}>
          Use daily frequency
        </Button>
        <Button type="button" variant="outline" onClick={() => setCadence(null)}>
          Clear fixture frequency
        </Button>
        <output aria-label="Fixture frequency selected">{cadence ?? 'none'}</output>
        <Button type="submit">Submit fixture choices</Button>
        <output aria-label="Fixture choices submitted">{submitted}</output>
      </form>
    </section>
  )
}
