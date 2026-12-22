import { createRef } from 'react'
import { Radio as NativeRadio } from '@base-ui/react/radio'
import type * as Native from '@base-ui/react/radio'
import { Radio } from '@cullenlabs/ui/radio'
import type * as Public from '@cullenlabs/ui/radio'

type Assert<T extends true> = T
type Equal<A, B> =
  (<T>() => T extends A ? 1 : 2) extends <T>() => T extends B ? 1 : 2 ? true : false

export type RadioContract = [
  Assert<Equal<keyof typeof Public, keyof typeof Native>>,
  Assert<Equal<keyof typeof Radio, keyof typeof NativeRadio>>,
  Assert<Equal<typeof Radio.Root, typeof NativeRadio.Root>>,
  Assert<Equal<typeof Radio.Indicator, typeof NativeRadio.Indicator>>,
  Assert<Equal<Radio.Root.Props, NativeRadio.Root.Props>>,
  Assert<Equal<Radio.Root.Props<number>, NativeRadio.Root.Props<number>>>,
  Assert<Equal<Radio.Root.Props<'one'>, NativeRadio.Root.Props<'one'>>>,
  Assert<Equal<Radio.Root.Props<{ id: number }>, NativeRadio.Root.Props<{ id: number }>>>,
  Assert<Equal<Radio.Root.Props['ref'], NativeRadio.Root.Props['ref']>>,
  Assert<Equal<Radio.Root.Props['inputRef'], NativeRadio.Root.Props['inputRef']>>,
  Assert<Equal<Radio.Root.State, NativeRadio.Root.State>>,
  Assert<Equal<Radio.Indicator.Props, NativeRadio.Indicator.Props>>,
  Assert<Equal<Radio.Indicator.State, NativeRadio.Indicator.State>>,
  Assert<Equal<Public.RadioRootProps, Native.RadioRootProps>>,
  Assert<Equal<Public.RadioRootProps<number>, Native.RadioRootProps<number>>>,
  Assert<Equal<Public.RadioRootState, Native.RadioRootState>>,
  Assert<Equal<Public.RadioIndicatorProps, Native.RadioIndicatorProps>>,
  Assert<Equal<Public.RadioIndicatorState, Native.RadioIndicatorState>>
]

export function RadioTypeExample() {
  return (
    <>
      <Radio.Root<number>
        value={1}
        ref={createRef<HTMLSpanElement>()}
        inputRef={createRef<HTMLInputElement>()}
        required
        readOnly
        disabled
        nativeButton
        render={<button />}
        onClick={(event) => {
          const element: HTMLSpanElement = event.currentTarget
          void element
          event.preventBaseUIHandler()
        }}
        className={(state) => `${state.checked}-${state.disabled}-${state.required}-${state.valid}`}
        style={(state) => ({ opacity: state.readOnly ? 0.5 : 1 })}
      >
        <Radio.Indicator
          ref={createRef<HTMLSpanElement>()}
          keepMounted
          className={(state) => `${state.checked}-${state.transitionStatus}`}
          style={(state) => ({ opacity: state.checked ? 1 : 0 })}
          render={(props, state) => <span {...props} title={String(state.checked)} />}
        >
          Caller mark
        </Radio.Indicator>
      </Radio.Root>
      <Radio.Root value={{ id: 1 }} render={(props) => <span {...props} />} />
    </>
  )
}

function rejectedContracts() {
  // @ts-expect-error Native value is required.
  const missing = <Radio.Root />
  // @ts-expect-error An explicit value generic must not widen.
  const value = <Radio.Root<number> value="one" />
  // @ts-expect-error Root has no independent checked API.
  const checked = <Radio.Root value="one" checked />
  // @ts-expect-error Selection belongs to the real group collaborator.
  const defaultChecked = <Radio.Root value="one" defaultChecked />
  // @ts-expect-error There is no invented change callback.
  const change = <Radio.Root value="one" onCheckedChange={() => {}} />
  // @ts-expect-error There are no style variants.
  const variant = <Radio.Root value="one" variant="outline" />
  // @ts-expect-error There are no style sizes.
  const size = <Radio.Root value="one" size="sm" />
  // @ts-expect-error No Group alias in the Radio namespace.
  const group = <Radio.Group />
  // @ts-expect-error No implicitly composed Item.
  const item = <Radio.Item value="one" />
  // @ts-expect-error Glyphs are explicit caller children, not a public helper.
  const dot = <Radio.Dot />
  // @ts-expect-error inputRef must target the native input rather than the visible span.
  const inputRef = <Radio.Root value="one" inputRef={createRef<HTMLSpanElement>()} />
  // @ts-expect-error Indicator is not generic.
  const indicator = <Radio.Indicator<number> />
  return [
    missing,
    value,
    checked,
    defaultChecked,
    change,
    variant,
    size,
    group,
    item,
    dot,
    inputRef,
    indicator
  ]
}
void rejectedContracts
