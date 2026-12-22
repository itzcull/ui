import { useId, useRef, useState } from 'react'
import { Tooltip } from '@cullenlabs/ui/tooltip'
import type * as Public from '@cullenlabs/ui/tooltip'
import type * as Upstream from '@base-ui/react/tooltip'

type Assert<T extends true> = T
type Equal<A, B> =
  (<T>() => T extends A ? 1 : 2) extends <T>() => T extends B ? 1 : 2 ? true : false

export type TooltipContract = [
  Assert<Equal<keyof typeof Tooltip, keyof typeof Upstream.Tooltip>>,
  Assert<Equal<Public.TooltipTrigger, Upstream.TooltipTrigger>>,
  Assert<Equal<typeof Tooltip.Root, typeof Upstream.Tooltip.Root>>,
  Assert<Equal<typeof Tooltip.Trigger, typeof Upstream.Tooltip.Trigger>>,
  Assert<Equal<typeof Tooltip.Portal, typeof Upstream.Tooltip.Portal>>,
  Assert<Equal<typeof Tooltip.Positioner, typeof Upstream.Tooltip.Positioner>>,
  Assert<Equal<typeof Tooltip.Popup, typeof Upstream.Tooltip.Popup>>,
  Assert<Equal<typeof Tooltip.Arrow, typeof Upstream.Tooltip.Arrow>>,
  Assert<Equal<typeof Tooltip.Provider, typeof Upstream.Tooltip.Provider>>,
  Assert<Equal<typeof Tooltip.Viewport, typeof Upstream.Tooltip.Viewport>>,
  Assert<Equal<typeof Tooltip.createHandle, typeof Upstream.Tooltip.createHandle>>,
  Assert<Equal<typeof Tooltip.Handle, typeof Upstream.Tooltip.Handle>>,
  Assert<Equal<Tooltip.Root.Props, Upstream.Tooltip.Root.Props>>,
  Assert<Equal<Public.TooltipRootProps, Upstream.TooltipRootProps>>,
  Assert<Equal<Tooltip.Root.State, Upstream.Tooltip.Root.State>>,
  Assert<Equal<Public.TooltipRootState, Upstream.TooltipRootState>>,
  Assert<Equal<Tooltip.Root.Actions, Upstream.Tooltip.Root.Actions>>,
  Assert<Equal<Public.TooltipRootActions, Upstream.TooltipRootActions>>,
  Assert<Equal<Tooltip.Root.ChangeEventReason, Upstream.Tooltip.Root.ChangeEventReason>>,
  Assert<Equal<Public.TooltipRootChangeEventReason, Upstream.TooltipRootChangeEventReason>>,
  Assert<Equal<Tooltip.Root.ChangeEventDetails, Upstream.Tooltip.Root.ChangeEventDetails>>,
  Assert<Equal<Public.TooltipRootChangeEventDetails, Upstream.TooltipRootChangeEventDetails>>,
  Assert<Equal<Tooltip.Trigger.Props, Upstream.Tooltip.Trigger.Props>>,
  Assert<Equal<Public.TooltipTriggerProps, Upstream.TooltipTriggerProps>>,
  Assert<Equal<Tooltip.Trigger.State, Upstream.Tooltip.Trigger.State>>,
  Assert<Equal<Public.TooltipTriggerState, Upstream.TooltipTriggerState>>,
  Assert<Equal<Tooltip.Portal.Props, Upstream.Tooltip.Portal.Props>>,
  Assert<Equal<Public.TooltipPortalProps, Upstream.TooltipPortalProps>>,
  Assert<Equal<Tooltip.Portal.State, Upstream.Tooltip.Portal.State>>,
  Assert<Equal<Public.TooltipPortalState, Upstream.TooltipPortalState>>,
  Assert<Equal<Tooltip.Positioner.Props, Upstream.Tooltip.Positioner.Props>>,
  Assert<Equal<Public.TooltipPositionerProps, Upstream.TooltipPositionerProps>>,
  Assert<Equal<Tooltip.Positioner.State, Upstream.Tooltip.Positioner.State>>,
  Assert<Equal<Public.TooltipPositionerState, Upstream.TooltipPositionerState>>,
  Assert<Equal<Tooltip.Popup.Props, Upstream.Tooltip.Popup.Props>>,
  Assert<Equal<Public.TooltipPopupProps, Upstream.TooltipPopupProps>>,
  Assert<Equal<Tooltip.Popup.State, Upstream.Tooltip.Popup.State>>,
  Assert<Equal<Public.TooltipPopupState, Upstream.TooltipPopupState>>,
  Assert<Equal<Tooltip.Arrow.Props, Upstream.Tooltip.Arrow.Props>>,
  Assert<Equal<Public.TooltipArrowProps, Upstream.TooltipArrowProps>>,
  Assert<Equal<Tooltip.Arrow.State, Upstream.Tooltip.Arrow.State>>,
  Assert<Equal<Public.TooltipArrowState, Upstream.TooltipArrowState>>,
  Assert<Equal<Tooltip.Provider.Props, Upstream.Tooltip.Provider.Props>>,
  Assert<Equal<Public.TooltipProviderProps, Upstream.TooltipProviderProps>>,
  Assert<Equal<Tooltip.Provider.State, Upstream.Tooltip.Provider.State>>,
  Assert<Equal<Public.TooltipProviderState, Upstream.TooltipProviderState>>,
  Assert<Equal<Tooltip.Viewport.Props, Upstream.Tooltip.Viewport.Props>>,
  Assert<Equal<Tooltip.Viewport.State, Upstream.Tooltip.Viewport.State>>,
  Assert<
    Equal<Tooltip.Root.Props<{ label: string }>, Upstream.Tooltip.Root.Props<{ label: string }>>
  >,
  Assert<
    Equal<Public.TooltipRootProps<{ label: string }>, Upstream.TooltipRootProps<{ label: string }>>
  >,
  Assert<
    Equal<
      Tooltip.Trigger.Props<{ label: string }>,
      Upstream.Tooltip.Trigger.Props<{ label: string }>
    >
  >,
  Assert<
    Equal<
      Public.TooltipTriggerProps<{ label: string }>,
      Upstream.TooltipTriggerProps<{ label: string }>
    >
  >,
  Assert<Equal<Tooltip.Handle<number>, Upstream.Tooltip.Handle<number>>>
]

export function TooltipContractExample() {
  const [handle] = useState(() => Tooltip.createHandle<{ label: string }>())
  const id = useId()
  const trigger = useRef<HTMLButtonElement>(null)
  const actions = useRef<Tooltip.Root.Actions>(null)
  const portal = useRef<HTMLDivElement>(null)
  const positioner = useRef<HTMLDivElement>(null)
  const popup = useRef<HTMLDivElement>(null)
  const viewport = useRef<HTMLDivElement>(null)
  const arrow = useRef<HTMLDivElement>(null)
  return (
    <Tooltip.Provider delay={0} closeDelay={100} timeout={400}>
      <Tooltip.Trigger
        id="fixture-tooltip-trigger"
        aria-describedby={id}
        handle={handle}
        payload={{ label: 'Fixture hint' }}
        ref={trigger}
        className={(state) => (state.open ? 'fixture-tooltip-active' : undefined)}
        style={(state) => ({ letterSpacing: state.open ? 2 : 0 })}
      >
        Inspect fixture hint
      </Tooltip.Trigger>
      <Tooltip.Root handle={handle} actionsRef={actions}>
        {({ payload }) => {
          const inferred: Assert<Equal<typeof payload, { label: string } | undefined>> = true
          void inferred
          return (
            <Tooltip.Portal ref={portal}>
              <Tooltip.Positioner
                side="bottom"
                sideOffset={8}
                ref={positioner}
                className={(state) => (state.open ? 'consumer-tooltip-positioner' : undefined)}
              >
                <Tooltip.Popup
                  id={id}
                  role="tooltip"
                  ref={popup}
                  className={(state) => (state.open ? 'consumer-tooltip-popup' : undefined)}
                  style={(state) => ({ letterSpacing: state.open ? 2 : 0 })}
                  render={(props, state) => <section {...props} data-fixture-open={state.open} />}
                >
                  <Tooltip.Viewport ref={viewport}>{payload?.label}</Tooltip.Viewport>
                  <Tooltip.Arrow ref={arrow} className="consumer-tooltip-arrow" />
                </Tooltip.Popup>
              </Tooltip.Positioner>
            </Tooltip.Portal>
          )
        }}
      </Tooltip.Root>
    </Tooltip.Provider>
  )
}

export const tooltipHandle: Tooltip.Handle<number> = new Tooltip.Handle<number>()
export const tooltipActions: Tooltip.Root.Actions = { close() {}, unmount() {} }
export const tooltipTriggerProps = {
  handle: tooltipHandle,
  payload: 42
} satisfies Tooltip.Trigger.Props<number>

// Negative compile cases deliberately assert that removed/composition/style props are rejected.
// @ts-expect-error Tooltip is a namespace, not a composed callable component.
export const legacyTooltip = <Tooltip />
// @ts-expect-error Content is replaced by explicitly composed Popup/Portal/Positioner.
export const legacyContent = <Tooltip.Content />
// @ts-expect-error Placement belongs to Positioner, not Popup.
export const misplacedSide = <Tooltip.Popup side="top" />
// @ts-expect-error There are no invented Tooltip style variants.
export const unsupportedVariant = <Tooltip.Root variant="default" />
// @ts-expect-error Timing belongs to Provider or Trigger, not Root.
export const misplacedDelay = <Tooltip.Root delay={0} />
// @ts-expect-error Provider is not a DOM part and does not accept classes.
export const styledProvider = <Tooltip.Provider className="provider" />
// @ts-expect-error Handle payloads remain typed.
export const invalidPayload = <Tooltip.Trigger handle={tooltipHandle} payload="wrong" />
// @ts-expect-error Legacy flat composition exports are removed.
export type RemovedContent = Public.TooltipContent
// @ts-expect-error Legacy flat Provider export is removed.
export type RemovedProvider = Public.TooltipProvider
