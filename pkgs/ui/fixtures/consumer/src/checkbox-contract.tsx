import { useRef, useState } from 'react'
import { Checkbox as UpstreamCheckbox } from '@base-ui/react/checkbox'
import type * as Upstream from '@base-ui/react/checkbox'
import { Checkbox } from '@cullenlabs/ui/checkbox'
import type * as Public from '@cullenlabs/ui/checkbox'

type Assert<T extends true> = T
type Equal<A, B> =
  (<T>() => T extends A ? 1 : 2) extends <T>() => T extends B ? 1 : 2 ? true : false

export type CheckboxContract = [
  Assert<Equal<keyof typeof Checkbox, keyof typeof UpstreamCheckbox>>,
  Assert<Equal<keyof typeof Public, keyof typeof Upstream>>,
  Assert<Equal<typeof Public.PARENT_CHECKBOX, typeof Upstream.PARENT_CHECKBOX>>,
  Assert<Equal<typeof Checkbox.Root, typeof UpstreamCheckbox.Root>>,
  Assert<Equal<typeof Public.CheckboxRoot, typeof Upstream.CheckboxRoot>>,
  Assert<Equal<Checkbox.Root.Props, UpstreamCheckbox.Root.Props>>,
  Assert<Equal<Public.CheckboxRoot.Props, Upstream.CheckboxRoot.Props>>,
  Assert<Equal<Public.CheckboxRootProps, Upstream.CheckboxRootProps>>,
  Assert<Equal<Checkbox.Root.State, UpstreamCheckbox.Root.State>>,
  Assert<Equal<Public.CheckboxRoot.State, Upstream.CheckboxRoot.State>>,
  Assert<Equal<Public.CheckboxRootState, Upstream.CheckboxRootState>>,
  Assert<Equal<Checkbox.Root.ChangeEventReason, UpstreamCheckbox.Root.ChangeEventReason>>,
  Assert<Equal<Public.CheckboxRoot.ChangeEventReason, Upstream.CheckboxRoot.ChangeEventReason>>,
  Assert<Equal<Public.CheckboxRootChangeEventReason, Upstream.CheckboxRootChangeEventReason>>,
  Assert<Equal<Checkbox.Root.ChangeEventDetails, UpstreamCheckbox.Root.ChangeEventDetails>>,
  Assert<Equal<Public.CheckboxRoot.ChangeEventDetails, Upstream.CheckboxRoot.ChangeEventDetails>>,
  Assert<Equal<Public.CheckboxRootChangeEventDetails, Upstream.CheckboxRootChangeEventDetails>>,
  Assert<Equal<typeof Checkbox.Indicator, typeof UpstreamCheckbox.Indicator>>,
  Assert<Equal<typeof Public.CheckboxIndicator, typeof Upstream.CheckboxIndicator>>,
  Assert<Equal<Checkbox.Indicator.Props, UpstreamCheckbox.Indicator.Props>>,
  Assert<Equal<Public.CheckboxIndicator.Props, Upstream.CheckboxIndicator.Props>>,
  Assert<Equal<Public.CheckboxIndicatorProps, Upstream.CheckboxIndicatorProps>>,
  Assert<Equal<Checkbox.Indicator.State, UpstreamCheckbox.Indicator.State>>,
  Assert<Equal<Public.CheckboxIndicator.State, Upstream.CheckboxIndicator.State>>,
  Assert<Equal<Public.CheckboxIndicatorState, Upstream.CheckboxIndicatorState>>
]

function rejectedContracts() {
  // @ts-expect-error Mixed state uses separate indeterminate boolean.
  const mixed = <Checkbox.Root checked="indeterminate" />
  // @ts-expect-error No evidenced size option.
  const size = <Checkbox.Root size="sm" />
  // @ts-expect-error No invented style variants.
  const variant = <Checkbox.Root variant="default" />
  // @ts-expect-error Only Root and Indicator exist.
  const content = <Checkbox.Content />
  // @ts-expect-error No namespace constant exists upstream.
  const constant = Checkbox.PARENT_CHECKBOX
  // @ts-expect-error No callable facade.
  const legacy = <Checkbox />
  // @ts-expect-error Indicator derives checked state from Root.
  const indicator = <Checkbox.Indicator checked />
  return [mixed, size, variant, content, constant, legacy, indicator]
}
void rejectedContracts

export function CheckboxContractExample() {
  const rootRef = useRef<HTMLElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)
  const indicatorRef = useRef<HTMLSpanElement>(null)
  const [checked, setChecked] = useState(false)
  const [reason, setReason] = useState<Checkbox.Root.ChangeEventReason>()
  return (
    <section aria-label="Checkbox contract">
      <label htmlFor="fixture-checkbox">Fixture preference</label>
      <Checkbox.Root
        id="fixture-checkbox"
        name="preference"
        value="yes"
        uncheckedValue="no"
        ref={rootRef}
        inputRef={inputRef}
        checked={checked}
        onCheckedChange={(next, details) => {
          setChecked(next)
          setReason(details.reason)
        }}
        className={() => 'consumer-checkbox-root'}
        style={(state) => ({ letterSpacing: state.checked ? 2 : 0 })}
        render={(props, state) => <span {...props} data-fixture-checked={state.checked} />}
      >
        <Checkbox.Indicator
          ref={indicatorRef}
          keepMounted
          className={() => 'consumer-checkbox-indicator'}
          style={(state) => ({ opacity: state.checked ? 0.9 : 1 })}
          render={<em />}
        >
          <svg className="consumer-checkbox-icon" aria-hidden="true" viewBox="0 0 14 14">
            <path d="m2 7 3 3 7-7" fill="none" stroke="currentColor" />
          </svg>
        </Checkbox.Indicator>
      </Checkbox.Root>
      <output>Fixture checkbox reason: {reason ?? 'waiting'}</output>
    </section>
  )
}
