import { useState } from 'react'
import { NumberField } from '@cullenlabs/ui/number-field'
import { Field } from '@cullenlabs/ui/field'

export function NumberFieldContractExample() {
  const [value, setValue] = useState<number | null>(2)
  return (
    <section aria-label="NumberField contract">
      <Field.Root>
        <Field.Label>Fixture quantity</Field.Label>
        <NumberField.Root value={value} onValueChange={setValue} name="quantity" min={0} max={10}>
          <NumberField.ScrubArea>
            Drag quantity
            <NumberField.ScrubAreaCursor>
              <span aria-hidden="true">↔</span>
            </NumberField.ScrubAreaCursor>
          </NumberField.ScrubArea>
          <NumberField.Group className="consumer-number-group">
            <NumberField.Decrement aria-label="Decrease fixture quantity">−</NumberField.Decrement>
            <NumberField.Input className="consumer-number-input" />
            <NumberField.Increment aria-label="Increase fixture quantity">+</NumberField.Increment>
          </NumberField.Group>
        </NumberField.Root>
        <Field.Description>
          Type a number, use the arrow keys, or drag the scrub area.
        </Field.Description>
      </Field.Root>
      <output>{value === null ? 'Empty quantity' : `Quantity: ${value}`}</output>
    </section>
  )
}
