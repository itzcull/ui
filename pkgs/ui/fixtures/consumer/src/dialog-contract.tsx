import { createRef, useState } from 'react'
import { Dialog } from '@cullenlabs/ui/dialog'
import type * as Public from '@cullenlabs/ui/dialog'
import type * as Upstream from '@base-ui/react/dialog'

type Assert<T extends true> = T
type Equal<A, B> =
  (<T>() => T extends A ? 1 : 2) extends <T>() => T extends B ? 1 : 2 ? true : false

export type DialogContract = [
  Assert<Equal<keyof typeof Dialog, keyof typeof Upstream.Dialog>>,
  Assert<Equal<typeof Dialog.Root, typeof Upstream.Dialog.Root>>,
  Assert<Equal<typeof Dialog.Portal, typeof Upstream.Dialog.Portal>>,
  Assert<Equal<typeof Dialog.Trigger, typeof Upstream.Dialog.Trigger>>,
  Assert<Equal<typeof Dialog.Close, typeof Upstream.Dialog.Close>>,
  Assert<Equal<typeof Dialog.Backdrop, typeof Upstream.Dialog.Backdrop>>,
  Assert<Equal<typeof Dialog.Popup, typeof Upstream.Dialog.Popup>>,
  Assert<Equal<typeof Dialog.Viewport, typeof Upstream.Dialog.Viewport>>,
  Assert<Equal<typeof Dialog.Title, typeof Upstream.Dialog.Title>>,
  Assert<Equal<typeof Dialog.Description, typeof Upstream.Dialog.Description>>,
  Assert<Equal<typeof Dialog.createHandle, typeof Upstream.Dialog.createHandle>>,
  Assert<Equal<typeof Dialog.Handle, typeof Upstream.Dialog.Handle>>,
  Assert<Equal<Public.DialogRootProps, Upstream.DialogRootProps>>,
  Assert<Equal<Dialog.Root.Props, Upstream.Dialog.Root.Props>>,
  Assert<Equal<Public.DialogRootState, Upstream.DialogRootState>>,
  Assert<Equal<Dialog.Root.State, Upstream.Dialog.Root.State>>,
  Assert<Equal<Public.DialogRootActions, Upstream.DialogRootActions>>,
  Assert<Equal<Dialog.Root.Actions, Upstream.Dialog.Root.Actions>>,
  Assert<Equal<Public.DialogRootChangeEventReason, Upstream.DialogRootChangeEventReason>>,
  Assert<Equal<Dialog.Root.ChangeEventReason, Upstream.Dialog.Root.ChangeEventReason>>,
  Assert<Equal<Public.DialogRootChangeEventDetails, Upstream.DialogRootChangeEventDetails>>,
  Assert<Equal<Dialog.Root.ChangeEventDetails, Upstream.Dialog.Root.ChangeEventDetails>>,
  Assert<Equal<Public.DialogPortalProps, Upstream.DialogPortalProps>>,
  Assert<Equal<Dialog.Portal.Props, Upstream.Dialog.Portal.Props>>,
  Assert<Equal<Public.DialogPortalState, Upstream.DialogPortalState>>,
  Assert<Equal<Dialog.Portal.State, Upstream.Dialog.Portal.State>>,
  Assert<Equal<Public.DialogTriggerProps, Upstream.DialogTriggerProps>>,
  Assert<Equal<Dialog.Trigger.Props, Upstream.Dialog.Trigger.Props>>,
  Assert<Equal<Public.DialogTriggerState, Upstream.DialogTriggerState>>,
  Assert<Equal<Dialog.Trigger.State, Upstream.Dialog.Trigger.State>>,
  Assert<Equal<Public.DialogCloseProps, Upstream.DialogCloseProps>>,
  Assert<Equal<Dialog.Close.Props, Upstream.Dialog.Close.Props>>,
  Assert<Equal<Public.DialogCloseState, Upstream.DialogCloseState>>,
  Assert<Equal<Dialog.Close.State, Upstream.Dialog.Close.State>>,
  Assert<Equal<Public.DialogBackdropProps, Upstream.DialogBackdropProps>>,
  Assert<Equal<Dialog.Backdrop.Props, Upstream.Dialog.Backdrop.Props>>,
  Assert<Equal<Public.DialogBackdropState, Upstream.DialogBackdropState>>,
  Assert<Equal<Dialog.Backdrop.State, Upstream.Dialog.Backdrop.State>>,
  Assert<Equal<Public.DialogPopupProps, Upstream.DialogPopupProps>>,
  Assert<Equal<Dialog.Popup.Props, Upstream.Dialog.Popup.Props>>,
  Assert<Equal<Public.DialogPopupState, Upstream.DialogPopupState>>,
  Assert<Equal<Dialog.Popup.State, Upstream.Dialog.Popup.State>>,
  Assert<Equal<Public.DialogViewportProps, Upstream.DialogViewportProps>>,
  Assert<Equal<Dialog.Viewport.Props, Upstream.Dialog.Viewport.Props>>,
  Assert<Equal<Public.DialogViewportState, Upstream.DialogViewportState>>,
  Assert<Equal<Dialog.Viewport.State, Upstream.Dialog.Viewport.State>>,
  Assert<Equal<Public.DialogTitleProps, Upstream.DialogTitleProps>>,
  Assert<Equal<Dialog.Title.Props, Upstream.Dialog.Title.Props>>,
  Assert<Equal<Public.DialogTitleState, Upstream.DialogTitleState>>,
  Assert<Equal<Dialog.Title.State, Upstream.Dialog.Title.State>>,
  Assert<Equal<Public.DialogDescriptionProps, Upstream.DialogDescriptionProps>>,
  Assert<Equal<Dialog.Description.Props, Upstream.Dialog.Description.Props>>,
  Assert<Equal<Public.DialogDescriptionState, Upstream.DialogDescriptionState>>,
  Assert<Equal<Dialog.Description.State, Upstream.Dialog.Description.State>>,
  Assert<
    Equal<
      Public.DialogRootProps<{ project: string }>,
      Upstream.DialogRootProps<{ project: string }>
    >
  >,
  Assert<
    Equal<Dialog.Root.Props<{ project: string }>, Upstream.Dialog.Root.Props<{ project: string }>>
  >,
  Assert<
    Equal<
      Public.DialogTriggerProps<{ project: string }>,
      Upstream.DialogTriggerProps<{ project: string }>
    >
  >,
  Assert<
    Equal<
      Dialog.Trigger.Props<{ project: string }>,
      Upstream.Dialog.Trigger.Props<{ project: string }>
    >
  >,
  Assert<Equal<Dialog.Handle<{ project: string }>, Upstream.Dialog.Handle<{ project: string }>>>
]

export function DialogContractExample() {
  const [handle] = useState(() => Dialog.createHandle<{ project: string }>())
  const actions = createRef<Dialog.Root.Actions>()
  return (
    <>
      <Dialog.Trigger
        ref={createRef<HTMLButtonElement>()}
        handle={handle}
        payload={{ project: 'Atlas' }}
        className={(state) => (state.open ? 'consumer-dialog-trigger' : undefined)}
        style={(state) => ({ letterSpacing: state.open ? 2 : 0 })}
      >
        Inspect fixture project
      </Dialog.Trigger>
      <Dialog.Root handle={handle} actionsRef={actions}>
        {({ payload }) => {
          const inferred: Assert<Equal<typeof payload, { project: string } | undefined>> = true
          void inferred
          return (
            <Dialog.Portal ref={createRef<HTMLDivElement>()}>
              <Dialog.Backdrop className="consumer-dialog-backdrop" />
              <Dialog.Viewport className="consumer-dialog-viewport">
                <Dialog.Popup
                  ref={createRef<HTMLDivElement>()}
                  className={(state) => (state.open ? 'consumer-dialog-popup' : undefined)}
                  render={(props, state) => <div {...props} data-consumer-open={state.open} />}
                >
                  <Dialog.Title
                    className="consumer-dialog-title"
                    ref={createRef<HTMLHeadingElement>()}
                  >
                    {payload?.project}
                  </Dialog.Title>
                  <Dialog.Description
                    className="consumer-dialog-description"
                    ref={createRef<HTMLParagraphElement>()}
                  >
                    Detached trigger payload
                  </Dialog.Description>
                  <Dialog.Close
                    className="consumer-dialog-close"
                    ref={createRef<HTMLButtonElement>()}
                  >
                    Close fixture project
                  </Dialog.Close>
                </Dialog.Popup>
              </Dialog.Viewport>
            </Dialog.Portal>
          )
        }}
      </Dialog.Root>
    </>
  )
}

// The constructor and helper preserve the same generic handle contract.
export const dialogHandle: Dialog.Handle<number> = new Dialog.Handle<number>()
export const dialogActions: Dialog.Root.Actions = { close() {}, unmount() {} }
export const dialogTriggerProps = {
  handle: dialogHandle,
  payload: 42
} satisfies Dialog.Trigger.Props<number>
export const dialogRootProps = {
  handle: dialogHandle,
  modal: 'trap-focus'
} satisfies Dialog.Root.Props<number>
