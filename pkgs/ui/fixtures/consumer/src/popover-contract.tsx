import { createRef } from 'react'
import { Popover } from '@cullenlabs/ui/popover'
import { Popover as Native } from '@base-ui/react/popover'
import type * as Public from '@cullenlabs/ui/popover'
import type * as Upstream from '@base-ui/react/popover'

type Assert<T extends true> = T
type Equal<A, B> =
  (<T>() => T extends A ? 1 : 2) extends <T>() => T extends B ? 1 : 2 ? true : false

export type PopoverContract = [
  Assert<Equal<keyof typeof Popover, keyof typeof Native>>,
  Assert<Equal<Public.PopoverTrigger, Upstream.PopoverTrigger>>,
  Assert<Equal<typeof Popover.Root, typeof Native.Root>>,
  Assert<Equal<typeof Popover.Trigger, typeof Native.Trigger>>,
  Assert<Equal<typeof Popover.Portal, typeof Native.Portal>>,
  Assert<Equal<typeof Popover.Positioner, typeof Native.Positioner>>,
  Assert<Equal<typeof Popover.Popup, typeof Native.Popup>>,
  Assert<Equal<typeof Popover.Arrow, typeof Native.Arrow>>,
  Assert<Equal<typeof Popover.Backdrop, typeof Native.Backdrop>>,
  Assert<Equal<typeof Popover.Title, typeof Native.Title>>,
  Assert<Equal<typeof Popover.Description, typeof Native.Description>>,
  Assert<Equal<typeof Popover.Close, typeof Native.Close>>,
  Assert<Equal<typeof Popover.Viewport, typeof Native.Viewport>>,
  Assert<Equal<typeof Popover.createHandle, typeof Native.createHandle>>,
  Assert<Equal<typeof Popover.Handle, typeof Native.Handle>>,
  Assert<Equal<Popover.Handle<{ label: string }>, Native.Handle<{ label: string }>>>,
  Assert<Equal<Popover.Root.Props, Native.Root.Props>>,
  Assert<Equal<Popover.Root.Props<number>, Native.Root.Props<number>>>,
  Assert<Equal<Public.PopoverRootProps<number>, Upstream.PopoverRootProps<number>>>,
  Assert<Equal<Public.PopoverRootProps, Upstream.PopoverRootProps>>,
  Assert<Equal<Popover.Root.State, Native.Root.State>>,
  Assert<Equal<Public.PopoverRootState, Upstream.PopoverRootState>>,
  Assert<Equal<Popover.Root.Actions, Native.Root.Actions>>,
  Assert<Equal<Public.PopoverRootActions, Upstream.PopoverRootActions>>,
  Assert<Equal<Popover.Root.ChangeEventReason, Native.Root.ChangeEventReason>>,
  Assert<Equal<Public.PopoverRootChangeEventReason, Upstream.PopoverRootChangeEventReason>>,
  Assert<Equal<Popover.Root.ChangeEventDetails, Native.Root.ChangeEventDetails>>,
  Assert<Equal<Public.PopoverRootChangeEventDetails, Upstream.PopoverRootChangeEventDetails>>,
  Assert<Equal<Popover.Trigger.Props, Native.Trigger.Props>>,
  Assert<Equal<Popover.Trigger.Props<number>, Native.Trigger.Props<number>>>,
  Assert<Equal<Public.PopoverTriggerProps<number>, Upstream.PopoverTriggerProps<number>>>,
  Assert<Equal<Public.PopoverTriggerProps, Upstream.PopoverTriggerProps>>,
  Assert<Equal<Popover.Trigger.State, Native.Trigger.State>>,
  Assert<Equal<Public.PopoverTriggerState, Upstream.PopoverTriggerState>>,
  Assert<Equal<Popover.Portal.Props, Native.Portal.Props>>,
  Assert<Equal<Public.PopoverPortalProps, Upstream.PopoverPortalProps>>,
  Assert<Equal<Popover.Portal.State, Native.Portal.State>>,
  Assert<Equal<Public.PopoverPortalState, Upstream.PopoverPortalState>>,
  Assert<Equal<Popover.Positioner.Props, Native.Positioner.Props>>,
  Assert<Equal<Public.PopoverPositionerProps, Upstream.PopoverPositionerProps>>,
  Assert<Equal<Popover.Positioner.State, Native.Positioner.State>>,
  Assert<Equal<Public.PopoverPositionerState, Upstream.PopoverPositionerState>>,
  Assert<Equal<Popover.Popup.Props, Native.Popup.Props>>,
  Assert<Equal<Public.PopoverPopupProps, Upstream.PopoverPopupProps>>,
  Assert<Equal<Popover.Popup.State, Native.Popup.State>>,
  Assert<Equal<Public.PopoverPopupState, Upstream.PopoverPopupState>>,
  Assert<Equal<Popover.Arrow.Props, Native.Arrow.Props>>,
  Assert<Equal<Public.PopoverArrowProps, Upstream.PopoverArrowProps>>,
  Assert<Equal<Popover.Arrow.State, Native.Arrow.State>>,
  Assert<Equal<Public.PopoverArrowState, Upstream.PopoverArrowState>>,
  Assert<Equal<Popover.Backdrop.Props, Native.Backdrop.Props>>,
  Assert<Equal<Public.PopoverBackdropProps, Upstream.PopoverBackdropProps>>,
  Assert<Equal<Popover.Backdrop.State, Native.Backdrop.State>>,
  Assert<Equal<Public.PopoverBackdropState, Upstream.PopoverBackdropState>>,
  Assert<Equal<Popover.Title.Props, Native.Title.Props>>,
  Assert<Equal<Public.PopoverTitleProps, Upstream.PopoverTitleProps>>,
  Assert<Equal<Popover.Title.State, Native.Title.State>>,
  Assert<Equal<Public.PopoverTitleState, Upstream.PopoverTitleState>>,
  Assert<Equal<Popover.Description.Props, Native.Description.Props>>,
  Assert<Equal<Public.PopoverDescriptionProps, Upstream.PopoverDescriptionProps>>,
  Assert<Equal<Popover.Description.State, Native.Description.State>>,
  Assert<Equal<Public.PopoverDescriptionState, Upstream.PopoverDescriptionState>>,
  Assert<Equal<Popover.Close.Props, Native.Close.Props>>,
  Assert<Equal<Public.PopoverCloseProps, Upstream.PopoverCloseProps>>,
  Assert<Equal<Popover.Close.State, Native.Close.State>>,
  Assert<Equal<Public.PopoverCloseState, Upstream.PopoverCloseState>>,
  Assert<Equal<Popover.Viewport.Props, Native.Viewport.Props>>,
  Assert<Equal<Public.PopoverViewportProps, Upstream.PopoverViewportProps>>,
  Assert<Equal<Popover.Viewport.State, Native.Viewport.State>>,
  Assert<Equal<Public.PopoverViewportState, Upstream.PopoverViewportState>>
]

const handle = Popover.createHandle<{ label: string }>()
export const constructorHandle: Popover.Handle<number> = new Popover.Handle<number>()
const actions = createRef<Popover.Root.Actions>()
const div = createRef<HTMLDivElement>()
const heading = createRef<HTMLHeadingElement>()
const paragraph = createRef<HTMLParagraphElement>()
const button = createRef<HTMLButtonElement>()
export const inferredPayload = (
  <Popover.Root
    handle={handle}
    actionsRef={actions}
    defaultTriggerId="typed"
    modal="trap-focus"
    onOpenChange={(_, details) => {
      details.allowPropagation()
      details.preventUnmountOnClose()
    }}
  >
    {({ payload }) => {
      const inferred: Assert<Equal<typeof payload, { label: string } | undefined>> = true
      void inferred
      return (
        <Popover.Portal ref={div} keepMounted>
          <Popover.Backdrop ref={div} />
          <Popover.Positioner ref={div} sideOffset={({ anchor }) => anchor.height} alignOffset={2}>
            <Popover.Popup
              ref={div}
              initialFocus={false}
              finalFocus={button}
              style={(state) => ({ opacity: state.open ? 1 : 0 })}
            >
              <Popover.Title ref={heading}>{payload?.label}</Popover.Title>
              <Popover.Description ref={paragraph}>Details</Popover.Description>
              <Popover.Viewport ref={div}>
                <Popover.Arrow ref={div} />
              </Popover.Viewport>
              <Popover.Close ref={button}>Close</Popover.Close>
            </Popover.Popup>
          </Popover.Positioner>
        </Popover.Portal>
      )
    }}
  </Popover.Root>
)
export const typedTrigger = (
  <Popover.Trigger
    id="typed"
    handle={handle}
    payload={{ label: 'Typed' }}
    ref={button}
    openOnHover
    delay={300}
    closeDelay={0}
  />
)
export const controlled = (
  <Popover.Root<number>
    open
    triggerId="number"
    onOpenChangeComplete={(open) => {
      void open
    }}
  >
    {({ payload }) => payload?.toFixed()}
  </Popover.Root>
)

// Installed Trigger has an HTMLElement call-signature ref intersected with its
// button-prop ref. A contravariant callback supports actual custom elements.
const element = createRef<HTMLElement>()
const receiveElement = (node: HTMLElement | null) => {
  element.current = node
}
export const publicCallbackRef = (
  <Popover.Trigger ref={receiveElement} nativeButton={false} render={<span />} />
)
export const nativeCallbackRef = (
  <Native.Trigger ref={receiveElement} nativeButton={false} render={<span />} />
)
export const nativeButtonRef = <Native.Trigger ref={button} />
// @ts-expect-error Installed intersection rejects a general HTMLElement object ref.
export const publicObjectRef = <Popover.Trigger ref={element} />
// @ts-expect-error The raw installed declaration rejects the same object ref.
export const nativeObjectRef = <Native.Trigger ref={element} />
// @ts-expect-error Root does not render a DOM element.
export const rootRef = <Popover.Root ref={div} />
// @ts-expect-error Root has no presentation props.
export const rootClass = <Popover.Root className="root" />
// @ts-expect-error Namespace is not a composed component.
export const legacyRoot = <Popover />
// @ts-expect-error Content is replaced by explicit Popup/Positioner/Portal.
export const legacyContent = <Popover.Content />
// @ts-expect-error Header layout belongs to the caller.
export const legacyHeader = <Popover.Header />
// @ts-expect-error Placement belongs to Positioner, not Popup.
export const misplacedSide = <Popover.Popup side="top" />
// @ts-expect-error No new style options are added.
export const unsupportedSize = <Popover.Popup size="sm" />
// @ts-expect-error Timing belongs to Trigger.
export const rootDelay = <Popover.Root delay={0} />
// @ts-expect-error Handle payload remains constrained.
export const invalidPayload = <Popover.Trigger handle={handle} payload={42} />
export const invalidChild = (
  // @ts-expect-error Payload children are not implicitly any.
  <Popover.Root handle={handle}>{({ payload }) => payload?.missing}</Popover.Root>
)
// @ts-expect-error Modal supports only boolean or trap-focus.
export const invalidModal = <Popover.Root modal="dialog" />
// @ts-expect-error Flat exports are not public.
export type LegacyContent = Public.PopoverContent
