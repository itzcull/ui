import { useRef, useState } from 'react'
import { Form } from '@cullenlabs/ui/form'
import { Fieldset } from '@cullenlabs/ui/fieldset'
import { Field } from '@cullenlabs/ui/field'
import { Input } from '@cullenlabs/ui/input'
import { Checkbox } from '@cullenlabs/ui/checkbox'
import { Button } from '@cullenlabs/ui/button'

export function FormContractExample() {
  const actions = useRef<Form.Actions>(null)
  const [submitted, setSubmitted] = useState('Not submitted')
  return (
    <section aria-label="Form contract">
      <Form<{ recipient: string; updates: boolean }>
        aria-label="Fixture delivery form"
        actionsRef={actions}
        className="consumer-form"
        onFormSubmit={(values) => setSubmitted(JSON.stringify(values))}
      >
        <Fieldset.Root>
          <Fieldset.Legend>Fixture form delivery</Fieldset.Legend>
          <Field.Root name="recipient">
            <Field.Label>Form recipient</Field.Label>
            <Input required />
            <Field.Error match="valueMissing">Enter a recipient</Field.Error>
          </Field.Root>
          <Field.Root name="updates" orientation="horizontal">
            <Checkbox.Root value="yes">
              <Checkbox.Indicator aria-hidden="true">✓</Checkbox.Indicator>
            </Checkbox.Root>
            <Field.Label>Form updates</Field.Label>
          </Field.Root>
        </Fieldset.Root>
        <Button
          type="button"
          variant="outline"
          onClick={() => actions.current?.validate('recipient')}
        >
          Validate fixture recipient
        </Button>
        <Button type="submit">Submit fixture form</Button>
        <output aria-label="Fixture form submission">{submitted}</output>
      </Form>
      <Form aria-label="Fixture inline form" style={{ padding: 17 }} />
      <Form hidden data-testid="fixture-hidden-form" />
    </section>
  )
}
