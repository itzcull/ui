import { createRef, useState } from 'react'
import { Accordion } from '@cullenlabs/ui/accordion'
import type * as Public from '@cullenlabs/ui/accordion'
import type * as Upstream from '@base-ui/react/accordion'

type Assert<T extends true> = T
type Equal<A, B> =
  (<T>() => T extends A ? 1 : 2) extends <T>() => T extends B ? 1 : 2 ? true : false

export type AccordionContract = [
  Assert<Equal<keyof typeof Accordion, keyof typeof Upstream.Accordion>>,
  Assert<Equal<typeof Accordion.Root, typeof Upstream.Accordion.Root>>,
  Assert<Equal<typeof Accordion.Item, typeof Upstream.Accordion.Item>>,
  Assert<Equal<typeof Accordion.Header, typeof Upstream.Accordion.Header>>,
  Assert<Equal<typeof Accordion.Trigger, typeof Upstream.Accordion.Trigger>>,
  Assert<Equal<typeof Accordion.Panel, typeof Upstream.Accordion.Panel>>,
  Assert<Equal<Public.AccordionValue<number>, Upstream.AccordionValue<number>>>,
  Assert<Equal<Public.AccordionRootProps<number>, Upstream.AccordionRootProps<number>>>,
  Assert<Equal<Public.AccordionRootState<number>, Upstream.AccordionRootState<number>>>,
  Assert<Equal<Public.AccordionRootChangeEventReason, Upstream.AccordionRootChangeEventReason>>,
  Assert<Equal<Public.AccordionRootChangeEventDetails, Upstream.AccordionRootChangeEventDetails>>,
  Assert<Equal<Public.AccordionItemProps, Upstream.AccordionItemProps>>,
  Assert<Equal<Public.AccordionItemState, Upstream.AccordionItemState>>,
  Assert<Equal<Public.AccordionItemChangeEventReason, Upstream.AccordionItemChangeEventReason>>,
  Assert<Equal<Public.AccordionItemChangeEventDetails, Upstream.AccordionItemChangeEventDetails>>,
  Assert<Equal<Public.AccordionHeaderProps, Upstream.AccordionHeaderProps>>,
  Assert<Equal<Public.AccordionHeaderState, Upstream.AccordionHeaderState>>,
  Assert<Equal<Public.AccordionTriggerProps, Upstream.AccordionTriggerProps>>,
  Assert<Equal<Public.AccordionTriggerState, Upstream.AccordionTriggerState>>,
  Assert<Equal<Public.AccordionPanelProps, Upstream.AccordionPanelProps>>,
  Assert<Equal<Public.AccordionPanelState, Upstream.AccordionPanelState>>,
  Assert<Equal<Accordion.Root.Props, Upstream.Accordion.Root.Props>>,
  Assert<Equal<Accordion.Root.State, Upstream.Accordion.Root.State>>,
  Assert<Equal<Accordion.Root.Value, Upstream.Accordion.Root.Value>>,
  Assert<Equal<Accordion.Root.Props<number>, Upstream.Accordion.Root.Props<number>>>,
  Assert<Equal<Accordion.Root.State<number>, Upstream.Accordion.Root.State<number>>>,
  Assert<Equal<Accordion.Root.Value<number>, Upstream.Accordion.Root.Value<number>>>,
  Assert<Equal<Accordion.Root.ChangeEventDetails, Upstream.Accordion.Root.ChangeEventDetails>>,
  Assert<Equal<Accordion.Root.ChangeEventReason, Upstream.Accordion.Root.ChangeEventReason>>,
  Assert<Equal<Accordion.Item.Props, Upstream.Accordion.Item.Props>>,
  Assert<Equal<Accordion.Item.State, Upstream.Accordion.Item.State>>,
  Assert<Equal<Accordion.Item.ChangeEventDetails, Upstream.Accordion.Item.ChangeEventDetails>>,
  Assert<Equal<Accordion.Item.ChangeEventReason, Upstream.Accordion.Item.ChangeEventReason>>,
  Assert<Equal<Accordion.Header.Props, Upstream.Accordion.Header.Props>>,
  Assert<Equal<Accordion.Header.State, Upstream.Accordion.Header.State>>,
  Assert<Equal<Accordion.Trigger.Props, Upstream.Accordion.Trigger.Props>>,
  Assert<Equal<Accordion.Trigger.State, Upstream.Accordion.Trigger.State>>,
  Assert<Equal<Accordion.Panel.Props, Upstream.Accordion.Panel.Props>>,
  Assert<Equal<Accordion.Panel.State, Upstream.Accordion.Panel.State>>
]

export function AccordionContractExample() {
  const [value, setValue] = useState([1])
  return (
    <Accordion.Root
      value={value}
      multiple
      ref={createRef<HTMLDivElement>()}
      className={(state) => {
        const inferred: Assert<Equal<typeof state.value, number[]>> = true
        void inferred
        return state.value.length ? 'consumer-accordion-root' : undefined
      }}
      onValueChange={(next, details) => {
        const inferred: Assert<Equal<typeof next, number[]>> = true
        void inferred
        if (!details.isCanceled) setValue(next)
      }}
    >
      {[1, 2].map((number) => (
        <Accordion.Item
          key={number}
          value={number}
          ref={createRef<HTMLDivElement>()}
          className={(state) => (state.open ? 'consumer-accordion-item' : undefined)}
        >
          <Accordion.Header
            ref={createRef<HTMLHeadingElement>()}
            render={<h4 />}
            className="consumer-accordion-header"
          >
            <Accordion.Trigger
              ref={createRef<HTMLElement>()}
              className={(state) => (state.open ? 'consumer-accordion-trigger' : undefined)}
              style={(state) => ({ letterSpacing: state.open ? '2px' : undefined })}
              render={(props, state) => <button {...props} data-consumer-open={state.open} />}
            >
              Fixture section {number}
            </Accordion.Trigger>
          </Accordion.Header>
          <Accordion.Panel ref={createRef<HTMLDivElement>()} className="consumer-accordion-panel">
            <div style={{ paddingBottom: 16 }}>Fixture answer {number}</div>
          </Accordion.Panel>
        </Accordion.Item>
      ))}
    </Accordion.Root>
  )
}

// No explicit type argument: both uncontrolled and object-valued callbacks must infer the value.
export const inferredAccordion = (
  <Accordion.Root
    defaultValue={[{ id: 1 }]}
    onValueChange={(value) => {
      const inferred: Assert<Equal<typeof value, { id: number }[]>> = true
      void inferred
    }}
    style={(state) => ({ opacity: state.value[0]?.id ? 1 : 0.5 })}
  />
)
