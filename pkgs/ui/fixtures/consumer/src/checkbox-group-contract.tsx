import { useRef, useState } from 'react'
import { CheckboxGroup as UpstreamCheckboxGroup } from '@base-ui/react/checkbox-group'
import type * as Upstream from '@base-ui/react/checkbox-group'
import { CheckboxGroup } from '@cullenlabs/ui/checkbox-group'
import type {
  CheckboxGroupProps,
  CheckboxGroupState,
  CheckboxGroupChangeEventReason,
  CheckboxGroupChangeEventDetails
} from '@cullenlabs/ui/checkbox-group'
import type * as Public from '@cullenlabs/ui/checkbox-group'
import { Checkbox } from '@cullenlabs/ui/checkbox'

type Assert<T extends true> = T
type Equal<A, B> =
  (<T>() => T extends A ? 1 : 2) extends <T>() => T extends B ? 1 : 2 ? true : false

export type CheckboxGroupContract = [
  Assert<Equal<keyof typeof Public, keyof typeof Upstream>>,
  Assert<Equal<typeof CheckboxGroup, typeof UpstreamCheckboxGroup>>,
  Assert<Equal<CheckboxGroup.Props, UpstreamCheckboxGroup.Props>>,
  Assert<Equal<CheckboxGroup.State, UpstreamCheckboxGroup.State>>,
  Assert<Equal<CheckboxGroup.ChangeEventReason, UpstreamCheckboxGroup.ChangeEventReason>>,
  Assert<Equal<CheckboxGroup.ChangeEventDetails, UpstreamCheckboxGroup.ChangeEventDetails>>,
  Assert<Equal<CheckboxGroupProps, Upstream.CheckboxGroupProps>>,
  Assert<Equal<CheckboxGroupState, Upstream.CheckboxGroupState>>,
  Assert<Equal<CheckboxGroupChangeEventReason, Upstream.CheckboxGroupChangeEventReason>>,
  Assert<Equal<CheckboxGroupChangeEventDetails, Upstream.CheckboxGroupChangeEventDetails>>
]

function rejectedContracts() {
  // @ts-expect-error Installed Group is callable, not a parts namespace.
  const root = <CheckboxGroup.Root />
  // @ts-expect-error Indicators belong to explicit Checkbox children.
  const indicator = <CheckboxGroup.Indicator />
  // @ts-expect-error No runtime helper constant is public on Group.
  const constant = CheckboxGroup.PARENT_CHECKBOX
  // @ts-expect-error No implicit options composition.
  const options = <CheckboxGroup options={['email']} />
  // @ts-expect-error No evidenced size choice.
  const size = <CheckboxGroup size="sm" />
  // @ts-expect-error No orientation recipe choice.
  const orientation = <CheckboxGroup orientation="horizontal" />
  // @ts-expect-error Values are strings, not arbitrary primitive items.
  const values = <CheckboxGroup value={[1]} />
  // @ts-expect-error Installed component is not generic.
  const generic = <CheckboxGroup<string> />
  // @ts-expect-error Form names belong to Field or Checkbox, not Group.
  const name = <CheckboxGroup name="channels" />
  return [root, indicator, constant, options, size, orientation, values, generic, name]
}
void rejectedContracts

export function CheckboxGroupContractExample() {
  const ref = useRef<HTMLDivElement>(null)
  const [value, setValue] = useState(['email'])
  const [reason, setReason] = useState<CheckboxGroup.ChangeEventReason>()
  return (
    <section aria-label="CheckboxGroup contract">
      <CheckboxGroup
        ref={ref}
        aria-label="Fixture channels"
        value={value}
        onValueChange={(next, details) => {
          setValue(next)
          setReason(details.reason)
        }}
        className={() => 'consumer-checkbox-group'}
        style={(state) => ({ letterSpacing: state.disabled ? 0 : 2 })}
        render={(props, state) => <div {...props} data-fixture-disabled={state.disabled} />}
      >
        <label>
          <Checkbox.Root value="email">
            <Checkbox.Indicator aria-hidden="true">✓</Checkbox.Indicator>
          </Checkbox.Root>
          Fixture email
        </label>
        <label>
          <Checkbox.Root value="text">
            <Checkbox.Indicator aria-hidden="true">✓</Checkbox.Indicator>
          </Checkbox.Root>
          Fixture text
        </label>
      </CheckboxGroup>
      <output>Fixture group reason: {reason ?? 'waiting'}</output>
    </section>
  )
}
