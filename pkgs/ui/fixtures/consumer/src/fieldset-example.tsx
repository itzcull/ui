import { useRef, useState } from 'react'
import { Fieldset } from '@cullenlabs/ui/fieldset'
import { Field } from '@cullenlabs/ui/field'
import { Input } from '@cullenlabs/ui/input'
import { Checkbox } from '@cullenlabs/ui/checkbox'

export function FieldsetContractExample() {
  const root = useRef<HTMLElement>(null)
  const legend = useRef<HTMLDivElement>(null)
  const [disabled, setDisabled] = useState(false)
  const [submitted, setSubmitted] = useState('Not submitted')
  return (
    <section aria-label="Fieldset contract">
      <button type="button" onClick={() => setDisabled(!disabled)}>
        {disabled ? 'Enable fixture group' : 'Disable fixture group'}
      </button>
      <form
        onSubmit={(event) => {
          event.preventDefault()
          setSubmitted(JSON.stringify(Object.fromEntries(new FormData(event.currentTarget))))
        }}
      >
        <Fieldset.Root
          ref={root}
          disabled={disabled}
          className={(state) => (state.disabled ? 'consumer-fieldset-disabled' : undefined)}
          style={(state) => ({ letterSpacing: state.disabled ? 1 : 0 })}
          render={(props) => <fieldset {...props} />}
        >
          <Fieldset.Legend ref={legend} render={<div />}>
            Fixture delivery
          </Fieldset.Legend>
          <Field.Root name="recipient">
            <Field.Label>Fixture recipient</Field.Label>
            <Input defaultValue="Ada" />
            <Field.Description>Who receives the delivery</Field.Description>
          </Field.Root>
          <Field.Root name="updates" orientation="horizontal">
            <Checkbox.Root value="yes" defaultChecked>
              <Checkbox.Indicator aria-hidden="true">✓</Checkbox.Indicator>
            </Checkbox.Root>
            <Field.Label>Fixture updates</Field.Label>
          </Field.Root>
          <Field.Root disabled name="locked">
            <Field.Label>Fixture locked</Field.Label>
            <Input defaultValue="Read only account" />
          </Field.Root>
        </Fieldset.Root>
        <button type="submit">Submit fixture group</button>
        <output aria-label="Fixture submission">{submitted}</output>
      </form>
      <Fieldset.Root className="consumer-fieldset">
        <Fieldset.Legend className="consumer-fieldset-legend">Fixture custom group</Fieldset.Legend>
        <span>Caller-owned content</span>
      </Fieldset.Root>
    </section>
  )
}
