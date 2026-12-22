import { createRef, type ComponentPropsWithRef } from 'react'
import {
  Input as UpstreamInput,
  type InputProps as UpstreamProps,
  type InputState as UpstreamState,
  type InputChangeEventReason as UpstreamReason,
  type InputChangeEventDetails as UpstreamDetails
} from '@base-ui/react/input'
import {
  Input,
  type InputProps,
  type InputState,
  type InputChangeEventReason,
  type InputChangeEventDetails
} from '@cullenlabs/ui/input'

type Assert<T extends true> = T
type Equal<A, B> =
  (<T>() => T extends A ? 1 : 2) extends <T>() => T extends B ? 1 : 2 ? true : false

export type InputContract = [
  Assert<Equal<InputProps, UpstreamProps>>,
  Assert<Equal<InputState, UpstreamState>>,
  Assert<Equal<InputChangeEventReason, UpstreamReason>>,
  Assert<Equal<InputChangeEventDetails, UpstreamDetails>>,
  Assert<Equal<Input.Props, UpstreamInput.Props>>,
  Assert<Equal<Input.State, UpstreamInput.State>>,
  Assert<Equal<Input.ChangeEventReason, UpstreamInput.ChangeEventReason>>,
  Assert<Equal<Input.ChangeEventDetails, UpstreamInput.ChangeEventDetails>>,
  Assert<Equal<ComponentPropsWithRef<typeof Input>, ComponentPropsWithRef<typeof UpstreamInput>>>,
  Assert<Equal<InputProps['size'], number | undefined>>,
  Assert<Equal<Extract<'variant' | 'rounded', keyof InputProps>, never>>
]

export function InputContractExample() {
  const ref = createRef<HTMLElement>()
  const onValueChange: NonNullable<Input.Props['onValueChange']> = (_value, details) => {
    const reason: Input.ChangeEventReason = details.reason
    if (reason !== 'none') details.cancel()
  }
  return (
    <>
      <Input aria-label="Earlier input CSS" className="consumer-input" size={32} />
      <Input
        aria-label="Input callbacks"
        ref={ref}
        disabled
        className={(state: InputState) => (state.disabled ? 'consumer-input' : undefined)}
        style={(state) => ({ letterSpacing: state.disabled ? '2px' : undefined })}
        onValueChange={onValueChange}
      />
      <Input aria-label="Element input" render={<input />} />
      <Input
        aria-label="Callback input"
        render={(props, state) => <input {...props} data-available={!state.disabled} />}
      />
    </>
  )
}
