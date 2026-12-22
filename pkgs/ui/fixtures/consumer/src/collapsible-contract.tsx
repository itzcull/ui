import { createRef, useRef, useState } from 'react'
import { Collapsible } from '@cullenlabs/ui/collapsible'
import type * as Public from '@cullenlabs/ui/collapsible'
import type * as Upstream from '@base-ui/react/collapsible'

type Assert<T extends true> = T
type Equal<A, B> =
  (<T>() => T extends A ? 1 : 2) extends <T>() => T extends B ? 1 : 2 ? true : false

export type CollapsibleContract = [
  Assert<Equal<keyof typeof Public, keyof typeof Upstream>>,
  Assert<Equal<typeof Collapsible, typeof Upstream.Collapsible>>,
  Assert<Equal<Collapsible.Root.Props, Upstream.Collapsible.Root.Props>>,
  Assert<Equal<Public.CollapsibleRootProps, Upstream.CollapsibleRootProps>>,
  Assert<Equal<Public.CollapsibleRoot.Props, Upstream.CollapsibleRoot.Props>>,
  Assert<Equal<Collapsible.Root.State, Upstream.Collapsible.Root.State>>,
  Assert<Equal<Public.CollapsibleRootState, Upstream.CollapsibleRootState>>,
  Assert<Equal<Public.CollapsibleRoot.State, Upstream.CollapsibleRoot.State>>,
  Assert<Equal<Collapsible.Root.ChangeEventReason, Upstream.Collapsible.Root.ChangeEventReason>>,
  Assert<Equal<Public.CollapsibleRootChangeEventReason, Upstream.CollapsibleRootChangeEventReason>>,
  Assert<
    Equal<Public.CollapsibleRoot.ChangeEventReason, Upstream.CollapsibleRoot.ChangeEventReason>
  >,
  Assert<Equal<Collapsible.Root.ChangeEventDetails, Upstream.Collapsible.Root.ChangeEventDetails>>,
  Assert<
    Equal<Public.CollapsibleRootChangeEventDetails, Upstream.CollapsibleRootChangeEventDetails>
  >,
  Assert<
    Equal<Public.CollapsibleRoot.ChangeEventDetails, Upstream.CollapsibleRoot.ChangeEventDetails>
  >,
  Assert<Equal<Collapsible.Trigger.Props, Upstream.Collapsible.Trigger.Props>>,
  Assert<Equal<Public.CollapsibleTriggerProps, Upstream.CollapsibleTriggerProps>>,
  Assert<Equal<Public.CollapsibleTrigger.Props, Upstream.CollapsibleTrigger.Props>>,
  Assert<Equal<Collapsible.Trigger.State, Upstream.Collapsible.Trigger.State>>,
  Assert<Equal<Public.CollapsibleTriggerState, Upstream.CollapsibleTriggerState>>,
  Assert<Equal<Public.CollapsibleTrigger.State, Upstream.CollapsibleTrigger.State>>,
  Assert<Equal<Collapsible.Panel.Props, Upstream.Collapsible.Panel.Props>>,
  Assert<Equal<Public.CollapsiblePanelProps, Upstream.CollapsiblePanelProps>>,
  Assert<Equal<Public.CollapsiblePanel.Props, Upstream.CollapsiblePanel.Props>>,
  Assert<Equal<Collapsible.Panel.State, Upstream.Collapsible.Panel.State>>,
  Assert<Equal<Public.CollapsiblePanelState, Upstream.CollapsiblePanelState>>,
  Assert<Equal<Public.CollapsiblePanel.State, Upstream.CollapsiblePanel.State>>
]

function rejectedContracts() {
  // @ts-expect-error Content is not an installed part.
  const content = <Collapsible.Content />
  // @ts-expect-error No imperative actions handle is installed.
  const actions = <Collapsible.Root actions={{ current: null }} />
  // @ts-expect-error No open-complete callback is installed.
  const complete = <Collapsible.Root onOpenChangeComplete={() => {}} />
  // @ts-expect-error No recipe choices: this family is unstyled.
  const variant = <Collapsible.Root variant="outline" />
  // @ts-expect-error No implicit trigger or panel composition.
  const items = <Collapsible.Root items={['One']} />
  // @ts-expect-error No public helper handle is installed.
  const handle = Collapsible.createHandle()
  // @ts-expect-error Ref type remains the installed HTMLButtonElement contract.
  const ref = <Collapsible.Trigger ref={createRef<HTMLDivElement>()} />
  return [content, actions, complete, variant, items, handle, ref]
}
void rejectedContracts

export function CollapsibleContractExample() {
  const root = useRef<HTMLDivElement>(null)
  const trigger = useRef<HTMLButtonElement>(null)
  const panel = useRef<HTMLDivElement>(null)
  const [reason, setReason] = useState<Collapsible.Root.ChangeEventReason>()
  return (
    <section aria-label="Collapsible contract">
      <Collapsible.Root
        ref={root}
        className="consumer-collapsible-root"
        onOpenChange={(_open, details) => setReason(details.reason)}
        render={<div />}
      >
        <Collapsible.Trigger
          ref={trigger}
          className={(state) => (state.disabled ? undefined : 'consumer-collapsible-trigger')}
          style={(state) => ({ letterSpacing: state.open ? 3 : 1 })}
          render={(props, state) => <button {...props} data-fixture-open={state.open} />}
        >
          Fixture disclosure
        </Collapsible.Trigger>
        <Collapsible.Panel
          ref={panel}
          keepMounted
          className={(state) => (state.open ? 'consumer-collapsible-panel' : undefined)}
          style={{ borderRadius: 5 }}
          render={(props, state) => (
            <div {...props} data-fixture-transition={state.transitionStatus} />
          )}
        >
          <label>
            Fixture draft
            <input defaultValue="initial" />
          </label>
        </Collapsible.Panel>
      </Collapsible.Root>
      <Collapsible.Root hidden>
        <Collapsible.Trigger>Fixture hidden disclosure</Collapsible.Trigger>
      </Collapsible.Root>
      <output>Fixture disclosure reason: {reason ?? 'waiting'}</output>
    </section>
  )
}
