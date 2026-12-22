import { createRef, type ComponentRef } from 'react'
import { Form as UpstreamForm } from '@base-ui/react/form'
import type * as Upstream from '@base-ui/react/form'
import { Form } from '@cullenlabs/ui/form'
import type * as Public from '@cullenlabs/ui/form'

type Assert<T extends true> = T
type Equal<A, B> =
  (<T>() => T extends A ? 1 : 2) extends <T>() => T extends B ? 1 : 2 ? true : false

type Delivery = { recipient: string; updates: boolean }
export type FormContract = [
  Assert<Equal<keyof typeof Public, keyof typeof Upstream>>,
  Assert<Equal<typeof Form, typeof UpstreamForm>>,
  Assert<Equal<Form.Props<Delivery>, UpstreamForm.Props<Delivery>>>,
  Assert<Equal<Form.Values<Delivery>, UpstreamForm.Values<Delivery>>>,
  Assert<Equal<Form.State, UpstreamForm.State>>,
  Assert<Equal<Form.Actions, UpstreamForm.Actions>>,
  Assert<Equal<Form.ValidationMode, UpstreamForm.ValidationMode>>,
  Assert<Equal<Form.SubmitEventReason, UpstreamForm.SubmitEventReason>>,
  Assert<Equal<Form.SubmitEventDetails, UpstreamForm.SubmitEventDetails>>,
  Assert<Equal<Public.FormProps<Delivery>, Upstream.FormProps<Delivery>>>,
  Assert<Equal<Public.FormState, Upstream.FormState>>,
  Assert<Equal<Public.FormActions, Upstream.FormActions>>,
  Assert<Equal<Public.FormValidationMode, Upstream.FormValidationMode>>,
  Assert<Equal<Public.FormSubmitEventReason, Upstream.FormSubmitEventReason>>,
  Assert<Equal<Public.FormSubmitEventDetails, Upstream.FormSubmitEventDetails>>,
  Assert<Equal<ComponentRef<typeof Form>, HTMLFormElement>>
]

export function FormTypeExample() {
  const actions = createRef<Form.Actions>()
  const inferred = <Form onFormSubmit={(values: Delivery) => values.recipient.toUpperCase()} />
  const explicit = (
    <Form<Delivery>
      ref={createRef<HTMLFormElement>()}
      actionsRef={actions}
      errors={{ recipient: ['Choose another recipient'] }}
      method="post"
      action="/local-delivery"
      encType="multipart/form-data"
      autoComplete="off"
      className={(_state: Form.State) => 'caller-form'}
      style={(_state: Form.State) => ({ display: 'grid' })}
      render={(props, _state: Form.State) => <form {...props} />}
      onSubmit={(event) => {
        event.preventDefault()
        new FormData(event.currentTarget)
      }}
      onReset={(event) => event.currentTarget.checkValidity()}
      onFormSubmit={(values, details) => {
        values.recipient.toUpperCase()
        values.updates.valueOf()
        const reason: 'none' = details.reason
        const nativeEvent: Event = details.event
        nativeEvent.preventDefault()
        // @ts-expect-error Generic submit details are not cancellable change details.
        details.cancel()
        // @ts-expect-error No change-event cancellation state.
        void details.isCanceled
        // @ts-expect-error Explicit generic values retain their field types.
        values.recipient.toFixed()
        void reason
      }}
    />
  )
  actions.current?.validate('recipient')
  actions.current?.validate()
  return (
    <>
      {inferred}
      {explicit}
      <Form render={<form />} className="caller" style={{ gap: 12 }} />
    </>
  )
}

function rejectedContracts() {
  // @ts-expect-error Form is callable, not a compound namespace with Root.
  const root = <Form.Root />
  // @ts-expect-error No layout variant.
  const variant = <Form variant="stack" />
  // @ts-expect-error No sizing recipe.
  const size = <Form size="sm" />
  // @ts-expect-error No controlled-values convenience API.
  const values = <Form values={{ recipient: 'Ada' }} />
  // @ts-expect-error No resolver integration.
  const resolver = <Form resolver={() => null} />
  // @ts-expect-error No default submit button or loading behavior.
  const loading = <Form loading />
  // @ts-expect-error Ref must target a form, not a div.
  const ref = <Form ref={createRef<HTMLDivElement>()} />
  // @ts-expect-error Upstream does not provide a value-change lifecycle.
  const change = <Form onValuesChange={() => {}} />
  // @ts-expect-error Validation modes are the installed union.
  const mode = <Form validationMode="onTouched" />
  // @ts-expect-error Errors contain messages, not booleans.
  const errors = <Form errors={{ recipient: true }} />
  return [root, variant, size, values, resolver, loading, ref, change, mode, errors]
}
void rejectedContracts
