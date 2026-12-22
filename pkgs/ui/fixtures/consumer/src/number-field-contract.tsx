import { createRef, type ComponentRef, type Ref } from 'react'
import { NumberField as UpstreamNumberField } from '@base-ui/react/number-field'
import type * as Upstream from '@base-ui/react/number-field'
import { NumberField } from '@cullenlabs/ui/number-field'
import type * as Public from '@cullenlabs/ui/number-field'

type Assert<T extends true> = T
type Equal<A, B> =
  (<T>() => T extends A ? 1 : 2) extends <T>() => T extends B ? 1 : 2 ? true : false

export type NumberFieldContract = [
  Assert<Equal<keyof typeof Public, keyof typeof Upstream>>,
  Assert<
    Equal<
      keyof typeof NumberField,
      'Root' | 'Group' | 'Input' | 'Increment' | 'Decrement' | 'ScrubArea' | 'ScrubAreaCursor'
    >
  >,
  Assert<Equal<typeof NumberField.Root, typeof UpstreamNumberField.Root>>,
  Assert<Equal<NumberField.Root.Props, UpstreamNumberField.Root.Props>>,
  Assert<Equal<Public.NumberFieldRootProps, Upstream.NumberFieldRootProps>>,
  Assert<Equal<NumberField.Root.State, UpstreamNumberField.Root.State>>,
  Assert<Equal<Public.NumberFieldRootState, Upstream.NumberFieldRootState>>,
  Assert<Equal<ComponentRef<typeof NumberField.Root>, HTMLDivElement>>,
  Assert<Equal<typeof NumberField.Group, typeof UpstreamNumberField.Group>>,
  Assert<Equal<NumberField.Group.Props, UpstreamNumberField.Group.Props>>,
  Assert<Equal<Public.NumberFieldGroupProps, Upstream.NumberFieldGroupProps>>,
  Assert<Equal<NumberField.Group.State, UpstreamNumberField.Group.State>>,
  Assert<Equal<Public.NumberFieldGroupState, Upstream.NumberFieldGroupState>>,
  Assert<Equal<ComponentRef<typeof NumberField.Group>, HTMLDivElement>>,
  Assert<Equal<typeof NumberField.Input, typeof UpstreamNumberField.Input>>,
  Assert<Equal<NumberField.Input.Props, UpstreamNumberField.Input.Props>>,
  Assert<Equal<Public.NumberFieldInputProps, Upstream.NumberFieldInputProps>>,
  Assert<Equal<NumberField.Input.State, UpstreamNumberField.Input.State>>,
  Assert<Equal<Public.NumberFieldInputState, Upstream.NumberFieldInputState>>,
  Assert<Equal<ComponentRef<typeof NumberField.Input>, HTMLInputElement>>,
  Assert<Equal<typeof NumberField.Increment, typeof UpstreamNumberField.Increment>>,
  Assert<Equal<NumberField.Increment.Props, UpstreamNumberField.Increment.Props>>,
  Assert<Equal<Public.NumberFieldIncrementProps, Upstream.NumberFieldIncrementProps>>,
  Assert<Equal<NumberField.Increment.State, UpstreamNumberField.Increment.State>>,
  Assert<Equal<Public.NumberFieldIncrementState, Upstream.NumberFieldIncrementState>>,
  Assert<Equal<ComponentRef<typeof NumberField.Increment>, HTMLButtonElement>>,
  Assert<Equal<typeof NumberField.Decrement, typeof UpstreamNumberField.Decrement>>,
  Assert<Equal<NumberField.Decrement.Props, UpstreamNumberField.Decrement.Props>>,
  Assert<Equal<Public.NumberFieldDecrementProps, Upstream.NumberFieldDecrementProps>>,
  Assert<Equal<NumberField.Decrement.State, UpstreamNumberField.Decrement.State>>,
  Assert<Equal<Public.NumberFieldDecrementState, Upstream.NumberFieldDecrementState>>,
  Assert<Equal<ComponentRef<typeof NumberField.Decrement>, HTMLButtonElement>>,
  Assert<Equal<typeof NumberField.ScrubArea, typeof UpstreamNumberField.ScrubArea>>,
  Assert<Equal<NumberField.ScrubArea.Props, UpstreamNumberField.ScrubArea.Props>>,
  Assert<Equal<Public.NumberFieldScrubAreaProps, Upstream.NumberFieldScrubAreaProps>>,
  Assert<Equal<NumberField.ScrubArea.State, UpstreamNumberField.ScrubArea.State>>,
  Assert<Equal<Public.NumberFieldScrubAreaState, Upstream.NumberFieldScrubAreaState>>,
  Assert<Equal<ComponentRef<typeof NumberField.ScrubArea>, HTMLSpanElement>>,
  Assert<Equal<typeof NumberField.ScrubAreaCursor, typeof UpstreamNumberField.ScrubAreaCursor>>,
  Assert<Equal<NumberField.ScrubAreaCursor.Props, UpstreamNumberField.ScrubAreaCursor.Props>>,
  Assert<Equal<Public.NumberFieldScrubAreaCursorProps, Upstream.NumberFieldScrubAreaCursorProps>>,
  Assert<Equal<NumberField.ScrubAreaCursor.State, UpstreamNumberField.ScrubAreaCursor.State>>,
  Assert<Equal<Public.NumberFieldScrubAreaCursorState, Upstream.NumberFieldScrubAreaCursorState>>,
  Assert<Equal<ComponentRef<typeof NumberField.ScrubAreaCursor>, HTMLSpanElement>>,
  Assert<Equal<NumberField.Root.ChangeEventReason, UpstreamNumberField.Root.ChangeEventReason>>,
  Assert<Equal<Public.NumberFieldRootChangeEventReason, Upstream.NumberFieldRootChangeEventReason>>,
  Assert<Equal<NumberField.Root.ChangeEventDetails, UpstreamNumberField.Root.ChangeEventDetails>>,
  Assert<
    Equal<Public.NumberFieldRootChangeEventDetails, Upstream.NumberFieldRootChangeEventDetails>
  >,
  Assert<Equal<NumberField.Root.CommitEventReason, UpstreamNumberField.Root.CommitEventReason>>,
  Assert<Equal<Public.NumberFieldRootCommitEventReason, Upstream.NumberFieldRootCommitEventReason>>,
  Assert<Equal<NumberField.Root.CommitEventDetails, UpstreamNumberField.Root.CommitEventDetails>>,
  Assert<
    Equal<Public.NumberFieldRootCommitEventDetails, Upstream.NumberFieldRootCommitEventDetails>
  >,
  Assert<Equal<NumberField.Root.Props['inputRef'], Ref<HTMLInputElement> | undefined>>,
  Assert<Equal<NumberField.Root.Props['value'], number | null | undefined>>,
  Assert<Equal<NumberField.Root.Props['defaultValue'], number | undefined>>,
  Assert<Equal<keyof NumberField.Root.CommitEventDetails, 'reason' | 'event'>>
]

function rejectedContracts() {
  // @ts-expect-error Numeric entry does not accept a string value.
  const stringValue = <NumberField.Root value="3" />
  // @ts-expect-error Null is a controlled empty value, not an uncontrolled default.
  const nullDefault = <NumberField.Root defaultValue={null} />
  // @ts-expect-error No new presentation variants are added.
  const variant = <NumberField.Increment variant="outline" />
  // @ts-expect-error Root is not generic.
  const generic = <NumberField.Root<number> />
  // @ts-expect-error Visible Input forwards an HTMLInputElement ref.
  const ref = <NumberField.Input ref={createRef<HTMLDivElement>()} />
  const commit = (
    <NumberField.Root
      onValueCommitted={(_value, details) => {
        // @ts-expect-error Commit details are generic events, not cancellable changes.
        details.cancel()
      }}
    />
  )
  return [stringValue, nullDefault, variant, generic, ref, commit]
}
void rejectedContracts
