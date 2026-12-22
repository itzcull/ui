import { createRef, useState } from 'react'
import { AlertDialog } from '@cullenlabs/ui/alert-dialog'
import type * as Public from '@cullenlabs/ui/alert-dialog'
import type * as Upstream from '@base-ui/react/alert-dialog'

type Assert<T extends true> = T
type Equal<A, B> =
  (<T>() => T extends A ? 1 : 2) extends <T>() => T extends B ? 1 : 2 ? true : false

export type AlertDialogContract = [
  Assert<Equal<keyof typeof AlertDialog, keyof typeof Upstream.AlertDialog>>,
  Assert<Equal<Public.AlertDialogRootProps, AlertDialog.Root.Props>>,
  Assert<Equal<Public.AlertDialogRootProps['size'], Public.AlertDialogVariants['size']>>,
  Assert<Equal<Public.AlertDialogRootProps['size'], 'default' | 'sm' | undefined>>,

  Assert<Equal<typeof AlertDialog.Portal, typeof Upstream.AlertDialog.Portal>>,
  Assert<Equal<typeof AlertDialog.Trigger, typeof Upstream.AlertDialog.Trigger>>,
  Assert<Equal<typeof AlertDialog.Close, typeof Upstream.AlertDialog.Close>>,
  Assert<Equal<typeof AlertDialog.Backdrop, typeof Upstream.AlertDialog.Backdrop>>,
  Assert<Equal<typeof AlertDialog.Popup, typeof Upstream.AlertDialog.Popup>>,
  Assert<Equal<typeof AlertDialog.Viewport, typeof Upstream.AlertDialog.Viewport>>,
  Assert<Equal<typeof AlertDialog.Title, typeof Upstream.AlertDialog.Title>>,
  Assert<Equal<typeof AlertDialog.Description, typeof Upstream.AlertDialog.Description>>,
  Assert<Equal<typeof AlertDialog.createHandle, typeof Upstream.AlertDialog.createHandle>>,
  Assert<Equal<typeof AlertDialog.Handle, typeof Upstream.AlertDialog.Handle>>,
  Assert<Equal<Omit<Public.AlertDialogRootProps, 'size'>, Upstream.AlertDialogRootProps>>,
  Assert<Equal<Omit<AlertDialog.Root.Props, 'size'>, Upstream.AlertDialog.Root.Props>>,
  Assert<Equal<Public.AlertDialogRootState, Upstream.AlertDialogRootState>>,
  Assert<Equal<AlertDialog.Root.State, Upstream.AlertDialog.Root.State>>,
  Assert<Equal<Public.AlertDialogRootActions, Upstream.AlertDialogRootActions>>,
  Assert<Equal<AlertDialog.Root.Actions, Upstream.AlertDialog.Root.Actions>>,
  Assert<Equal<Public.AlertDialogRootChangeEventReason, Upstream.AlertDialogRootChangeEventReason>>,
  Assert<Equal<AlertDialog.Root.ChangeEventReason, Upstream.AlertDialog.Root.ChangeEventReason>>,
  Assert<
    Equal<Public.AlertDialogRootChangeEventDetails, Upstream.AlertDialogRootChangeEventDetails>
  >,
  Assert<Equal<AlertDialog.Root.ChangeEventDetails, Upstream.AlertDialog.Root.ChangeEventDetails>>,
  Assert<Equal<AlertDialog.Portal.Props, Upstream.AlertDialog.Portal.Props>>,
  Assert<Equal<AlertDialog.Portal.State, Upstream.AlertDialog.Portal.State>>,
  Assert<Equal<AlertDialog.Trigger.Props, Upstream.AlertDialog.Trigger.Props>>,
  Assert<Equal<AlertDialog.Trigger.State, Upstream.AlertDialog.Trigger.State>>,
  Assert<Equal<AlertDialog.Close.Props, Upstream.AlertDialog.Close.Props>>,
  Assert<Equal<AlertDialog.Close.State, Upstream.AlertDialog.Close.State>>,
  Assert<Equal<AlertDialog.Backdrop.Props, Upstream.AlertDialog.Backdrop.Props>>,
  Assert<Equal<AlertDialog.Backdrop.State, Upstream.AlertDialog.Backdrop.State>>,
  Assert<Equal<AlertDialog.Popup.Props, Upstream.AlertDialog.Popup.Props>>,
  Assert<Equal<AlertDialog.Popup.State, Upstream.AlertDialog.Popup.State>>,
  Assert<Equal<AlertDialog.Viewport.Props, Upstream.AlertDialog.Viewport.Props>>,
  Assert<Equal<AlertDialog.Viewport.State, Upstream.AlertDialog.Viewport.State>>,
  Assert<Equal<AlertDialog.Title.Props, Upstream.AlertDialog.Title.Props>>,
  Assert<Equal<AlertDialog.Title.State, Upstream.AlertDialog.Title.State>>,
  Assert<Equal<AlertDialog.Description.Props, Upstream.AlertDialog.Description.Props>>,
  Assert<Equal<AlertDialog.Description.State, Upstream.AlertDialog.Description.State>>,
  Assert<
    Equal<
      Omit<Public.AlertDialogRootProps<{ project: string }>, 'size'>,
      Upstream.AlertDialogRootProps<{ project: string }>
    >
  >,
  Assert<
    Equal<
      Omit<AlertDialog.Root.Props<{ project: string }>, 'size'>,
      Upstream.AlertDialog.Root.Props<{ project: string }>
    >
  >,
  Assert<
    Equal<
      AlertDialog.Trigger.Props<{ project: string }>,
      Upstream.AlertDialog.Trigger.Props<{ project: string }>
    >
  >,
  Assert<
    Equal<AlertDialog.Handle<{ project: string }>, Upstream.AlertDialog.Handle<{ project: string }>>
  >
]

export function AlertDialogContractExample() {
  const [handle] = useState(() => AlertDialog.createHandle<{ project: string }>())
  const actions = createRef<AlertDialog.Root.Actions>()
  return (
    <>
      <AlertDialog.Trigger
        ref={createRef<HTMLButtonElement>()}
        handle={handle}
        payload={{ project: 'Atlas' }}
        className={(state) => (state.open ? 'consumer-alert-dialog-trigger' : undefined)}
        style={(state) => ({ letterSpacing: state.open ? 2 : 0 })}
      >
        Confirm fixture project
      </AlertDialog.Trigger>
      <AlertDialog.Root handle={handle} actionsRef={actions}>
        {({ payload }) => {
          const inferred: Assert<Equal<typeof payload, { project: string } | undefined>> = true
          void inferred
          return (
            <AlertDialog.Portal ref={createRef<HTMLDivElement>()}>
              <AlertDialog.Backdrop className="consumer-alert-dialog-backdrop" />
              <AlertDialog.Viewport className="consumer-alert-dialog-viewport">
                <AlertDialog.Popup
                  ref={createRef<HTMLDivElement>()}
                  className={(state) => (state.open ? 'consumer-alert-dialog-popup' : undefined)}
                  render={(props, state) => <div {...props} data-consumer-open={state.open} />}
                >
                  <AlertDialog.Title
                    className="consumer-alert-dialog-title"
                    ref={createRef<HTMLHeadingElement>()}
                  >
                    {payload?.project}
                  </AlertDialog.Title>
                  <AlertDialog.Description
                    className="consumer-alert-dialog-description"
                    ref={createRef<HTMLParagraphElement>()}
                  >
                    Detached trigger payload
                  </AlertDialog.Description>
                  <AlertDialog.Close
                    className="consumer-alert-dialog-close"
                    ref={createRef<HTMLButtonElement>()}
                  >
                    Cancel fixture project
                  </AlertDialog.Close>
                </AlertDialog.Popup>
              </AlertDialog.Viewport>
            </AlertDialog.Portal>
          )
        }}
      </AlertDialog.Root>
    </>
  )
}

// The constructor and helper preserve the same generic handle contract.
export const alertDialogHandle: AlertDialog.Handle<number> = new AlertDialog.Handle<number>()
export const alertDialogActions: AlertDialog.Root.Actions = { close() {}, unmount() {} }
export const alertDialogTriggerProps = {
  handle: alertDialogHandle,
  payload: 42
} satisfies AlertDialog.Trigger.Props<number>
export const alertDialogRootProps = {
  handle: alertDialogHandle,
  size: 'sm'
} satisfies AlertDialog.Root.Props<number>

export function NumericAlertDialogContract() {
  const handle = AlertDialog.createHandle<number>()
  return (
    <AlertDialog.Root handle={handle} size="default">
      {({ payload }) => {
        const inferred: Assert<Equal<typeof payload, number | undefined>> = true
        void inferred
        return <span>{payload}</span>
      }}
    </AlertDialog.Root>
  )
}
// These intentionally invalid examples protect the public styling/behavior boundary.
// @ts-expect-error AlertDialog is always modal; Dialog-only modes are not supported.
const unsupportedModal = <AlertDialog.Root modal={false} />
// @ts-expect-error AlertDialog always blocks pointer dismissal.
const unsupportedPointerDismissal = <AlertDialog.Root disablePointerDismissal={false} />
// @ts-expect-error Only evidenced recipe sizes are supported.
const unsupportedSize = <AlertDialog.Root size="lg" />
// @ts-expect-error Style selection belongs to Root, not Popup.
const unsupportedPopupSize = <AlertDialog.Popup size="sm" />
// @ts-expect-error No invented destructive variant; compose a consumer Button.
const unsupportedVariant = <AlertDialog.Root variant="destructive" />
void [
  unsupportedModal,
  unsupportedPointerDismissal,
  unsupportedSize,
  unsupportedPopupSize,
  unsupportedVariant
]
