import { useRef, type ComponentPropsWithRef } from 'react'
import { Field as UpstreamField } from '@base-ui/react/field'
import type * as Upstream from '@base-ui/react/field'
import { Field, type FieldVariants } from '@cullenlabs/ui/field'
import type * as Public from '@cullenlabs/ui/field'
import type { RecipeVariants } from '@vanilla-extract/recipes'
import type { fieldRoot } from '../../../src/components/field/field.css.ts'
import { Input } from '@cullenlabs/ui/input'
import {
  Field as FieldLayout,
  FieldGroup,
  FieldLabel,
  FieldError,
  FieldSeparator
} from '@cullenlabs/ui/field-layout'

type Assert<T extends true> = T
type Equal<A, B> =
  (<T>() => T extends A ? 1 : 2) extends <T>() => T extends B ? 1 : 2 ? true : false
type Materialize<T> = { [K in keyof T]: T[K] }

export type FieldContract = [
  Assert<Equal<typeof Public.FieldRoot, typeof Upstream.FieldRoot>>,
  Assert<Equal<Public.FieldRoot.Props, Upstream.FieldRoot.Props>>,
  Assert<Equal<Public.FieldRoot.State, Upstream.FieldRoot.State>>,
  Assert<Equal<typeof Public.FieldLabel, typeof Upstream.FieldLabel>>,
  Assert<Equal<Public.FieldLabel.Props, Upstream.FieldLabel.Props>>,
  Assert<Equal<Public.FieldLabel.State, Upstream.FieldLabel.State>>,
  Assert<Equal<typeof Public.FieldDescription, typeof Upstream.FieldDescription>>,
  Assert<Equal<Public.FieldDescription.Props, Upstream.FieldDescription.Props>>,
  Assert<Equal<Public.FieldDescription.State, Upstream.FieldDescription.State>>,
  Assert<Equal<typeof Public.FieldError, typeof Upstream.FieldError>>,
  Assert<Equal<Public.FieldError.Props, Upstream.FieldError.Props>>,
  Assert<Equal<Public.FieldError.State, Upstream.FieldError.State>>,
  Assert<Equal<typeof Public.FieldControl, typeof Upstream.FieldControl>>,
  Assert<Equal<Public.FieldControl.Props, Upstream.FieldControl.Props>>,
  Assert<Equal<Public.FieldControl.State, Upstream.FieldControl.State>>,
  Assert<Equal<typeof Public.FieldValidity, typeof Upstream.FieldValidity>>,
  Assert<Equal<Public.FieldValidity.Props, Upstream.FieldValidity.Props>>,
  Assert<Equal<Public.FieldValidity.State, Upstream.FieldValidity.State>>,
  Assert<Equal<typeof Public.FieldItem, typeof Upstream.FieldItem>>,
  Assert<Equal<Public.FieldItem.Props, Upstream.FieldItem.Props>>,
  Assert<Equal<Public.FieldItem.State, Upstream.FieldItem.State>>,
  Assert<Equal<Public.FieldRoot.Actions, Upstream.FieldRoot.Actions>>,
  Assert<Equal<Public.FieldControl.ChangeEventReason, Upstream.FieldControl.ChangeEventReason>>,
  Assert<Equal<Public.FieldControl.ChangeEventDetails, Upstream.FieldControl.ChangeEventDetails>>,
  Assert<Equal<Pick<Field.Root.Props, keyof FieldVariants>, FieldVariants>>,
  Assert<Equal<keyof typeof Field, keyof typeof UpstreamField>>,
  Assert<Equal<FieldVariants, NonNullable<RecipeVariants<typeof fieldRoot>>>>,
  Assert<Equal<Field.Root.Props, Public.FieldRootProps>>,
  Assert<
    Equal<
      Materialize<Omit<Field.Root.Props, keyof FieldVariants>>,
      Materialize<UpstreamField.Root.Props>
    >
  >,
  Assert<
    Equal<
      Materialize<Omit<ComponentPropsWithRef<typeof Field.Root>, keyof FieldVariants>>,
      Materialize<ComponentPropsWithRef<typeof UpstreamField.Root>>
    >
  >,
  Assert<Equal<Field.ValidityData, UpstreamField.ValidityData>>,
  Assert<Equal<Public.FieldValidityData, Upstream.FieldValidityData>>,
  Assert<Equal<Field.Root.Actions, UpstreamField.Root.Actions>>,
  Assert<Equal<Public.FieldRootActions, Upstream.FieldRootActions>>,
  Assert<Equal<Field.Root.State, UpstreamField.Root.State>>,
  Assert<Equal<Public.FieldRootState, Upstream.FieldRootState>>,
  Assert<Equal<Field.Label.Props, UpstreamField.Label.Props>>,
  Assert<Equal<Public.FieldLabelProps, Upstream.FieldLabelProps>>,
  Assert<Equal<Field.Label.State, UpstreamField.Label.State>>,
  Assert<Equal<Public.FieldLabelState, Upstream.FieldLabelState>>,
  Assert<Equal<typeof Field.Label, typeof UpstreamField.Label>>,
  Assert<Equal<Field.Description.Props, UpstreamField.Description.Props>>,
  Assert<Equal<Public.FieldDescriptionProps, Upstream.FieldDescriptionProps>>,
  Assert<Equal<Field.Description.State, UpstreamField.Description.State>>,
  Assert<Equal<Public.FieldDescriptionState, Upstream.FieldDescriptionState>>,
  Assert<Equal<typeof Field.Description, typeof UpstreamField.Description>>,
  Assert<Equal<Field.Error.Props, UpstreamField.Error.Props>>,
  Assert<Equal<Public.FieldErrorProps, Upstream.FieldErrorProps>>,
  Assert<Equal<Field.Error.State, UpstreamField.Error.State>>,
  Assert<Equal<Public.FieldErrorState, Upstream.FieldErrorState>>,
  Assert<Equal<typeof Field.Error, typeof UpstreamField.Error>>,
  Assert<Equal<Field.Control.Props, UpstreamField.Control.Props>>,
  Assert<Equal<Public.FieldControlProps, Upstream.FieldControlProps>>,
  Assert<Equal<Field.Control.State, UpstreamField.Control.State>>,
  Assert<Equal<Public.FieldControlState, Upstream.FieldControlState>>,
  Assert<Equal<typeof Field.Control, typeof UpstreamField.Control>>,
  Assert<Equal<Field.Validity.Props, UpstreamField.Validity.Props>>,
  Assert<Equal<Public.FieldValidityProps, Upstream.FieldValidityProps>>,
  Assert<Equal<Field.Validity.State, UpstreamField.Validity.State>>,
  Assert<Equal<Public.FieldValidityState, Upstream.FieldValidityState>>,
  Assert<Equal<typeof Field.Validity, typeof UpstreamField.Validity>>,
  Assert<Equal<Field.Item.Props, UpstreamField.Item.Props>>,
  Assert<Equal<Public.FieldItemProps, Upstream.FieldItemProps>>,
  Assert<Equal<Field.Item.State, UpstreamField.Item.State>>,
  Assert<Equal<Public.FieldItemState, Upstream.FieldItemState>>,
  Assert<Equal<typeof Field.Item, typeof UpstreamField.Item>>,
  Assert<Equal<Field.Control.ChangeEventDetails, UpstreamField.Control.ChangeEventDetails>>,
  Assert<Equal<Public.FieldControlChangeEventDetails, Upstream.FieldControlChangeEventDetails>>,
  Assert<Equal<Field.Control.ChangeEventReason, UpstreamField.Control.ChangeEventReason>>,
  Assert<Equal<Public.FieldControlChangeEventReason, Upstream.FieldControlChangeEventReason>>
]

// These compile-only calls reject layout props and capabilities that Base UI does not have.
function rejectedContracts() {
  // @ts-expect-error The namespace is not a callable component.
  const legacy = <Field />
  // @ts-expect-error Error receives upstream match/children, not native helper aggregation.
  const errors = <Field.Error errors={[{ message: 'No' }]} />
  // @ts-expect-error Validity requires a render child, not static content.
  const validity = <Field.Validity>Static</Field.Validity>
  // @ts-expect-error No invented styling size on Root.
  const size = <Field.Root size="sm" />
  // @ts-expect-error Control size remains native numeric size.
  const control = <Field.Control size="sm" />
  // @ts-expect-error Orientation is the recipe-derived vocabulary only.
  const orientation = <Field.Root orientation="diagonal" />
  // @ts-expect-error Field has no generic value parameter.
  const generic = <Field.Root<string> />
  return [legacy, errors, validity, size, control, orientation, generic]
}
void rejectedContracts

export function FieldContractExample() {
  const actions = useRef<Field.Root.Actions>(null)
  const control = useRef<HTMLElement>(null)
  return (
    <section aria-label="Field fixture">
      <Field.Root
        name="project"
        validationMode="onChange"
        validate={(value) => (value === 'taken' ? 'Project is taken' : null)}
        actionsRef={actions}
        className="consumer-field-root"
      >
        <Field.Label className="consumer-field-label">Fixture project</Field.Label>
        <Field.Control
          ref={control}
          defaultValue="initial"
          className={(state) =>
            state.dirty ? 'consumer-field-control dirty' : 'consumer-field-control'
          }
          style={(state) => ({ letterSpacing: state.focused ? 2 : 1 })}
          render={(props) => <input {...props} data-consumer="control" />}
        />
        <Field.Description className="consumer-field-description">
          Choose a project.
        </Field.Description>
        <Field.Error className="consumer-field-error" />
        <Field.Validity>
          {({ error }) => <output aria-label="Fixture validity">{error || 'Ready'}</output>}
        </Field.Validity>
      </Field.Root>
      <button onClick={() => actions.current?.validate()}>Validate fixture</button>
      <Field.Root disabled invalid>
        <Field.Label>Unavailable fixture</Field.Label>
        <Input defaultValue="Disabled" />
        <Field.Error match>Caller error</Field.Error>
      </Field.Root>
      <FieldGroup>
        <FieldLayout>
          <FieldLabel htmlFor="legacy-fixture">Layout fixture</FieldLabel>
          <input id="legacy-fixture" />
          <FieldError errors={[{ message: 'Legacy error' }, { message: 'Legacy error' }]} />
        </FieldLayout>
        <FieldSeparator>Or</FieldSeparator>
      </FieldGroup>
    </section>
  )
}
