import { createRef } from 'react'
import { RadioGroup as UpstreamRadioGroup } from '@base-ui/react/radio-group'
import type * as Upstream from '@base-ui/react/radio-group'
import { RadioGroup, RadioGroupItem } from '@cullenlabs/ui/radio-group'
import type * as Public from '@cullenlabs/ui/radio-group'

type Assert<T extends true> = T
type Equal<A, B> =
  (<T>() => T extends A ? 1 : 2) extends <T>() => T extends B ? 1 : 2 ? true : false

export type RadioGroupContract = [
  Assert<Equal<Exclude<keyof typeof Public, 'RadioGroupItem'>, keyof typeof Upstream>>,
  Assert<Equal<typeof RadioGroup, typeof UpstreamRadioGroup>>,
  Assert<Equal<RadioGroup.Props, UpstreamRadioGroup.Props>>,
  Assert<Equal<RadioGroup.Props<number>, UpstreamRadioGroup.Props<number>>>,
  Assert<
    Equal<RadioGroup.Props<{ id: string } | null>, UpstreamRadioGroup.Props<{ id: string } | null>>
  >,
  Assert<Equal<RadioGroup.State, UpstreamRadioGroup.State>>,
  Assert<Equal<RadioGroup.ChangeEventReason, UpstreamRadioGroup.ChangeEventReason>>,
  Assert<Equal<RadioGroup.ChangeEventDetails, UpstreamRadioGroup.ChangeEventDetails>>,
  Assert<Equal<Public.RadioGroupProps, Upstream.RadioGroupProps>>,
  Assert<Equal<Public.RadioGroupProps<number>, Upstream.RadioGroupProps<number>>>,
  Assert<Equal<Public.RadioGroupState, Upstream.RadioGroupState>>,
  Assert<Equal<Public.RadioGroupChangeEventReason, Upstream.RadioGroupChangeEventReason>>,
  Assert<Equal<Public.RadioGroupChangeEventDetails, Upstream.RadioGroupChangeEventDetails>>
]

// Compile-only: runtime callback support is established independently in browser parity coverage.
export function RadioGroupTypeExample() {
  const item = <RadioGroupItem value="email" aria-label="Email" />
  return (
    <>
      {item}
      <RadioGroup
        defaultValue={2}
        onValueChange={(value, details) => {
          const numeric: Assert<Equal<typeof value, number>> = true
          const reason: 'none' = details.reason
          details.cancel()
          void [numeric, reason, details.event, details.isCanceled]
        }}
      />
      <RadioGroup
        value={{ id: 'email' }}
        onValueChange={(value) => {
          const object: Assert<Equal<typeof value, { id: string }>> = true
          void object
        }}
      />
      <RadioGroup<'email' | 'text' | null>
        value={null}
        defaultValue="email"
        ref={createRef<HTMLDivElement>()}
        inputRef={(input) => {
          const native: HTMLInputElement | null = input
          return () => {
            void native
          }
        }}
        className={(state) =>
          state.readOnly && state.required && state.disabled ? 'custom' : undefined
        }
        style={(state) => ({ opacity: state.valid === false ? 0.5 : 1 })}
        render={(props, state) => <section {...props} data-focused={state.focused} />}
        onKeyDown={(event) => event.preventBaseUIHandler()}
      />
    </>
  )
}

function rejectedContracts() {
  // @ts-expect-error Installed Group is callable, not a parts namespace.
  const root = <RadioGroup.Root />
  // @ts-expect-error Radio children are explicitly composed, never a Group Item.
  const item = <RadioGroup.Item />
  // @ts-expect-error No options composition API.
  const options = <RadioGroup options={[]} />
  // @ts-expect-error No orientation API in installed Group.
  const orientation = <RadioGroup orientation="horizontal" />
  // @ts-expect-error No loopFocus API in installed Group.
  const loop = <RadioGroup loopFocus={false} />
  // @ts-expect-error No presentation variants.
  const variant = <RadioGroup variant="outline" />
  // @ts-expect-error Explicit generic constrains selected values.
  const value = <RadioGroup<number> value="email" />
  // @ts-expect-error Explicit generic constrains initial values too.
  const initial = <RadioGroup<number> defaultValue="email" />
  const callback = (
    <RadioGroup<number>
      // @ts-expect-error Change values retain numeric inference.
      onValueChange={(next: string) => {
        void next
      }}
    />
  )
  // @ts-expect-error Group ref is div, not button.
  const ref = <RadioGroup ref={createRef<HTMLButtonElement>()} />
  // @ts-expect-error inputRef targets a native input, not a div.
  const inputRef = <RadioGroup inputRef={createRef<HTMLDivElement>()} />
  // @ts-expect-error State is Field state plus readOnly/required, not selected value.
  const state = <RadioGroup className={(current) => String(current.value)} />
  return [
    root,
    item,
    options,
    orientation,
    loop,
    variant,
    value,
    initial,
    callback,
    ref,
    inputRef,
    state
  ]
}
void rejectedContracts
