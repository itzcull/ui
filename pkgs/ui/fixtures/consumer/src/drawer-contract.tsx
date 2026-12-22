import { createRef, useState } from 'react'
import { Drawer } from '@cullenlabs/ui/drawer'
import type * as Public from '@cullenlabs/ui/drawer'
import type * as Upstream from '@base-ui/react/drawer'

export type Assert<T extends true> = T
export type Equal<A, B> =
  (<T>() => T extends A ? 1 : 2) extends <T>() => T extends B ? 1 : 2 ? true : false

export type DrawerContract = [
  Assert<Equal<Public.DrawerTrigger, Upstream.DrawerTrigger>>,
  Assert<Equal<Public.DrawerPortal, Upstream.DrawerPortal>>,
  Assert<Equal<Public.DrawerClose, Upstream.DrawerClose>>,
  Assert<Equal<Public.DrawerTitle, Upstream.DrawerTitle>>,
  Assert<Equal<Public.DrawerDescription, Upstream.DrawerDescription>>,
  Assert<
    Equal<typeof Drawer.VirtualKeyboardProvider, typeof Upstream.Drawer.VirtualKeyboardProvider>
  >,
  Assert<
    Equal<Drawer.VirtualKeyboardProvider.Props, Upstream.Drawer.VirtualKeyboardProvider.Props>
  >,
  Assert<
    Equal<Drawer.VirtualKeyboardProvider.State, Upstream.Drawer.VirtualKeyboardProvider.State>
  >,
  Assert<
    Equal<Public.DrawerVirtualKeyboardProviderProps, Upstream.DrawerVirtualKeyboardProviderProps>
  >,
  Assert<
    Equal<Public.DrawerVirtualKeyboardProviderState, Upstream.DrawerVirtualKeyboardProviderState>
  >,
  Assert<Equal<typeof Drawer.Provider, typeof Upstream.Drawer.Provider>>,
  Assert<Equal<Public.DrawerProviderProps, Upstream.DrawerProviderProps>>,
  Assert<Equal<Drawer.Provider.Props, Upstream.Drawer.Provider.Props>>,
  Assert<Equal<Public.DrawerProviderState, Upstream.DrawerProviderState>>,
  Assert<Equal<Drawer.Provider.State, Upstream.Drawer.Provider.State>>,
  Assert<Equal<typeof Drawer.Indent, typeof Upstream.Drawer.Indent>>,
  Assert<Equal<Public.DrawerIndentProps, Upstream.DrawerIndentProps>>,
  Assert<Equal<Drawer.Indent.Props, Upstream.Drawer.Indent.Props>>,
  Assert<Equal<Public.DrawerIndentState, Upstream.DrawerIndentState>>,
  Assert<Equal<Drawer.Indent.State, Upstream.Drawer.Indent.State>>,
  Assert<Equal<typeof Drawer.IndentBackground, typeof Upstream.Drawer.IndentBackground>>,
  Assert<Equal<Public.DrawerIndentBackgroundProps, Upstream.DrawerIndentBackgroundProps>>,
  Assert<Equal<Drawer.IndentBackground.Props, Upstream.Drawer.IndentBackground.Props>>,
  Assert<Equal<Public.DrawerIndentBackgroundState, Upstream.DrawerIndentBackgroundState>>,
  Assert<Equal<Drawer.IndentBackground.State, Upstream.Drawer.IndentBackground.State>>,
  Assert<Equal<typeof Drawer.SwipeArea, typeof Upstream.Drawer.SwipeArea>>,
  Assert<Equal<Public.DrawerSwipeAreaProps, Upstream.DrawerSwipeAreaProps>>,
  Assert<Equal<Drawer.SwipeArea.Props, Upstream.Drawer.SwipeArea.Props>>,
  Assert<Equal<Public.DrawerSwipeAreaState, Upstream.DrawerSwipeAreaState>>,
  Assert<Equal<Drawer.SwipeArea.State, Upstream.Drawer.SwipeArea.State>>,
  Assert<Equal<typeof Drawer.Content, typeof Upstream.Drawer.Content>>,
  Assert<Equal<Public.DrawerContentProps, Upstream.DrawerContentProps>>,
  Assert<Equal<Drawer.Content.Props, Upstream.Drawer.Content.Props>>,
  Assert<Equal<Public.DrawerContentState, Upstream.DrawerContentState>>,
  Assert<Equal<Drawer.Content.State, Upstream.Drawer.Content.State>>,
  Assert<
    Equal<
      Public.DrawerRootSnapPointChangeEventDetails,
      Upstream.DrawerRootSnapPointChangeEventDetails
    >
  >,
  Assert<
    Equal<Drawer.Root.SnapPointChangeEventDetails, Upstream.Drawer.Root.SnapPointChangeEventDetails>
  >,
  Assert<
    Equal<
      Public.DrawerRootSnapPointChangeEventReason,
      Upstream.DrawerRootSnapPointChangeEventReason
    >
  >,
  Assert<
    Equal<Drawer.Root.SnapPointChangeEventReason, Upstream.Drawer.Root.SnapPointChangeEventReason>
  >,
  Assert<Equal<Drawer.Root.SnapPoint, Upstream.Drawer.Root.SnapPoint>>,
  Assert<Equal<keyof typeof Drawer, keyof typeof Upstream.Drawer>>,
  Assert<Equal<typeof Drawer.Root, typeof Upstream.Drawer.Root>>,
  Assert<Equal<typeof Drawer.Portal, typeof Upstream.Drawer.Portal>>,
  Assert<Equal<typeof Drawer.Trigger, typeof Upstream.Drawer.Trigger>>,
  Assert<Equal<typeof Drawer.Close, typeof Upstream.Drawer.Close>>,
  Assert<Equal<typeof Drawer.Backdrop, typeof Upstream.Drawer.Backdrop>>,
  Assert<Equal<typeof Drawer.Popup, typeof Upstream.Drawer.Popup>>,
  Assert<Equal<typeof Drawer.Viewport, typeof Upstream.Drawer.Viewport>>,
  Assert<Equal<typeof Drawer.Title, typeof Upstream.Drawer.Title>>,
  Assert<Equal<typeof Drawer.Description, typeof Upstream.Drawer.Description>>,
  Assert<Equal<typeof Drawer.createHandle, typeof Upstream.Drawer.createHandle>>,
  Assert<Equal<typeof Drawer.Handle, typeof Upstream.Drawer.Handle>>,
  Assert<Equal<Public.DrawerRootProps, Upstream.DrawerRootProps>>,
  Assert<Equal<Drawer.Root.Props, Upstream.Drawer.Root.Props>>,
  Assert<Equal<Public.DrawerRootState, Upstream.DrawerRootState>>,
  Assert<Equal<Drawer.Root.State, Upstream.Drawer.Root.State>>,
  Assert<Equal<Public.DrawerRootActions, Upstream.DrawerRootActions>>,
  Assert<Equal<Drawer.Root.Actions, Upstream.Drawer.Root.Actions>>,
  Assert<Equal<Public.DrawerRootChangeEventReason, Upstream.DrawerRootChangeEventReason>>,
  Assert<Equal<Drawer.Root.ChangeEventReason, Upstream.Drawer.Root.ChangeEventReason>>,
  Assert<Equal<Public.DrawerRootChangeEventDetails, Upstream.DrawerRootChangeEventDetails>>,
  Assert<Equal<Drawer.Root.ChangeEventDetails, Upstream.Drawer.Root.ChangeEventDetails>>,
  Assert<Equal<Public.DrawerPortalProps, Upstream.DrawerPortalProps>>,
  Assert<Equal<Drawer.Portal.Props, Upstream.Drawer.Portal.Props>>,
  Assert<Equal<Public.DrawerPortalState, Upstream.DrawerPortalState>>,
  Assert<Equal<Drawer.Portal.State, Upstream.Drawer.Portal.State>>,
  Assert<Equal<Public.DrawerTriggerProps, Upstream.DrawerTriggerProps>>,
  Assert<Equal<Drawer.Trigger.Props, Upstream.Drawer.Trigger.Props>>,
  Assert<Equal<Public.DrawerTriggerState, Upstream.DrawerTriggerState>>,
  Assert<Equal<Drawer.Trigger.State, Upstream.Drawer.Trigger.State>>,
  Assert<Equal<Public.DrawerCloseProps, Upstream.DrawerCloseProps>>,
  Assert<Equal<Drawer.Close.Props, Upstream.Drawer.Close.Props>>,
  Assert<Equal<Public.DrawerCloseState, Upstream.DrawerCloseState>>,
  Assert<Equal<Drawer.Close.State, Upstream.Drawer.Close.State>>,
  Assert<Equal<Public.DrawerBackdropProps, Upstream.DrawerBackdropProps>>,
  Assert<Equal<Drawer.Backdrop.Props, Upstream.Drawer.Backdrop.Props>>,
  Assert<Equal<Public.DrawerBackdropState, Upstream.DrawerBackdropState>>,
  Assert<Equal<Drawer.Backdrop.State, Upstream.Drawer.Backdrop.State>>,
  Assert<Equal<Public.DrawerPopupProps, Upstream.DrawerPopupProps>>,
  Assert<Equal<Drawer.Popup.Props, Upstream.Drawer.Popup.Props>>,
  Assert<Equal<Public.DrawerPopupState, Upstream.DrawerPopupState>>,
  Assert<Equal<Drawer.Popup.State, Upstream.Drawer.Popup.State>>,
  Assert<Equal<Public.DrawerViewportProps, Upstream.DrawerViewportProps>>,
  Assert<Equal<Drawer.Viewport.Props, Upstream.Drawer.Viewport.Props>>,
  Assert<Equal<Public.DrawerViewportState, Upstream.DrawerViewportState>>,
  Assert<Equal<Drawer.Viewport.State, Upstream.Drawer.Viewport.State>>,
  Assert<Equal<Public.DrawerTitleProps, Upstream.DrawerTitleProps>>,
  Assert<Equal<Drawer.Title.Props, Upstream.Drawer.Title.Props>>,
  Assert<Equal<Public.DrawerTitleState, Upstream.DrawerTitleState>>,
  Assert<Equal<Drawer.Title.State, Upstream.Drawer.Title.State>>,
  Assert<Equal<Public.DrawerDescriptionProps, Upstream.DrawerDescriptionProps>>,
  Assert<Equal<Drawer.Description.Props, Upstream.Drawer.Description.Props>>,
  Assert<Equal<Public.DrawerDescriptionState, Upstream.DrawerDescriptionState>>,
  Assert<Equal<Drawer.Description.State, Upstream.Drawer.Description.State>>,
  Assert<
    Equal<
      Public.DrawerRootProps<{ project: string }>,
      Upstream.DrawerRootProps<{ project: string }>
    >
  >,
  Assert<
    Equal<Drawer.Root.Props<{ project: string }>, Upstream.Drawer.Root.Props<{ project: string }>>
  >,
  Assert<
    Equal<
      Public.DrawerTriggerProps<{ project: string }>,
      Upstream.DrawerTriggerProps<{ project: string }>
    >
  >,
  Assert<
    Equal<
      Drawer.Trigger.Props<{ project: string }>,
      Upstream.Drawer.Trigger.Props<{ project: string }>
    >
  >,
  Assert<Equal<Drawer.Handle<{ project: string }>, Upstream.Drawer.Handle<{ project: string }>>>
]

// Negative tests reject the independent Vaul and convenience composition APIs.
export function rejectedDrawerProps() {
  // @ts-expect-error Vaul direction is not Base UI swipeDirection.
  const direction = <Drawer.Root direction="bottom" />
  // @ts-expect-error asChild is a Vaul/Radix API; Base UI uses render.
  const asChild = <Drawer.Trigger asChild />
  // @ts-expect-error Close controls are explicit caller composition.
  const close = <Drawer.Popup showCloseButton />
  // @ts-expect-error A decorative grip is caller-owned.
  const grip = <Drawer.Root showSwipeHandle />
  // @ts-expect-error There are no invented style variants.
  const variant = <Drawer.Root variant="compact" />
  // @ts-expect-error Header is not an installed part.
  const header = <Drawer.Header />
  // @ts-expect-error Footer is not an installed part.
  const footer = <Drawer.Footer />
  // @ts-expect-error Backdrop is not named Overlay.
  const overlay = <Drawer.Overlay />
  return [direction, asChild, close, grip, variant, header, footer, overlay]
}

export function DrawerPayloadContract() {
  const [handle] = useState(() => Drawer.createHandle<{ project: string }>())
  return (
    <>
      <Drawer.Trigger
        handle={handle}
        payload={{ project: 'Atlas' }}
        ref={createRef<HTMLButtonElement>()}
      >
        Inspect
      </Drawer.Trigger>
      <Drawer.Root
        handle={handle}
        actionsRef={createRef<Drawer.Root.Actions>()}
        modal="trap-focus"
        swipeDirection="up"
        snapPoints={[0.5, 1, 240, '148px', '30rem']}
        defaultSnapPoint={0.5}
        snapToSequentialPoints
        onSnapPointChange={(_, details) => details.cancel()}
        onOpenChange={(_, details) => details.preventUnmountOnClose()}
      >
        {({ payload }) => {
          const inferred: Assert<Equal<typeof payload, { project: string } | undefined>> = true
          void inferred
          return (
            <Drawer.Portal>
              <Drawer.Viewport>
                <Drawer.Popup initialFocus={false} finalFocus={() => true}>
                  <Drawer.Title>{payload?.project}</Drawer.Title>
                  <Drawer.Content ref={createRef<HTMLDivElement>()} />
                </Drawer.Popup>
              </Drawer.Viewport>
            </Drawer.Portal>
          )
        }}
      </Drawer.Root>
    </>
  )
}
export const drawerHandle: Drawer.Handle<number> = new Drawer.Handle<number>()
