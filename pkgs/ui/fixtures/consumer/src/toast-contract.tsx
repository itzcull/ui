import { createRef } from 'react'
import { Toast } from '@cullenlabs/ui/toast'
import type * as Public from '@cullenlabs/ui/toast'
import { Toast as Native } from '@base-ui/react/toast'
import type * as Upstream from '@base-ui/react/toast'

type Assert<T extends true> = T
type Equal<A, B> =
  (<T>() => T extends A ? 1 : 2) extends <T>() => T extends B ? 1 : 2 ? true : false
type Data = { project: string }
export type ToastContract = [
  Assert<Equal<keyof typeof Public, keyof typeof Upstream>>,
  Assert<Equal<keyof typeof Toast, keyof typeof Native>>,
  Assert<Equal<typeof Toast.Provider, typeof Native.Provider>>,
  Assert<Equal<typeof Toast.Viewport, typeof Native.Viewport>>,
  Assert<Equal<typeof Toast.Root, typeof Native.Root>>,
  Assert<Equal<typeof Toast.Content, typeof Native.Content>>,
  Assert<Equal<typeof Toast.Description, typeof Native.Description>>,
  Assert<Equal<typeof Toast.Title, typeof Native.Title>>,
  Assert<Equal<typeof Toast.Close, typeof Native.Close>>,
  Assert<Equal<typeof Toast.Action, typeof Native.Action>>,
  Assert<Equal<typeof Toast.Portal, typeof Native.Portal>>,
  Assert<Equal<typeof Toast.Positioner, typeof Native.Positioner>>,
  Assert<Equal<typeof Toast.Arrow, typeof Native.Arrow>>,
  Assert<Equal<typeof Toast.useToastManager, typeof Native.useToastManager>>,
  Assert<Equal<typeof Toast.createToastManager, typeof Native.createToastManager>>,
  Assert<Equal<Toast.Root.ToastObject, Native.Root.ToastObject>>,
  Assert<Equal<Toast.Root.ToastObject<Data>, Public.ToastRootToastObject<Data>>>,
  Assert<Equal<Public.ToastRootToastObject<Data>, Upstream.ToastRootToastObject<Data>>>,
  Assert<Equal<Public.ToastObject<Data>, Upstream.ToastObject<Data>>>,
  Assert<Equal<Public.ToastManager<Data>, Upstream.ToastManager<Data>>>,
  Assert<Equal<Public.ToastManagerEvent, Upstream.ToastManagerEvent>>,
  Assert<Equal<Public.UseToastManagerReturnValue<Data>, Upstream.UseToastManagerReturnValue<Data>>>,
  Assert<Equal<Public.ToastManagerAddOptions<Data>, Upstream.ToastManagerAddOptions<Data>>>,
  Assert<Equal<Public.ToastManagerUpdateOptions<Data>, Upstream.ToastManagerUpdateOptions<Data>>>,
  Assert<
    Equal<
      Public.ToastManagerPromiseOptions<number, Data>,
      Upstream.ToastManagerPromiseOptions<number, Data>
    >
  >,
  Assert<Equal<Public.ToastManagerPositionerProps, Upstream.ToastManagerPositionerProps>>,
  Assert<Equal<Toast.Provider.Props, Public.ToastProviderProps>>,
  Assert<Equal<Toast.Provider.State, Public.ToastProviderState>>,
  Assert<Equal<Toast.Viewport.Props, Public.ToastViewportProps>>,
  Assert<Equal<Toast.Viewport.State, Public.ToastViewportState>>,
  Assert<Equal<Toast.Root.Props, Public.ToastRootProps>>,
  Assert<Equal<Toast.Root.State, Public.ToastRootState>>,
  Assert<Equal<Toast.Content.Props, Public.ToastContentProps>>,
  Assert<Equal<Toast.Content.State, Public.ToastContentState>>,
  Assert<Equal<Toast.Title.Props, Public.ToastTitleProps>>,
  Assert<Equal<Toast.Title.State, Public.ToastTitleState>>,
  Assert<Equal<Toast.Description.Props, Public.ToastDescriptionProps>>,
  Assert<Equal<Toast.Description.State, Public.ToastDescriptionState>>,
  Assert<Equal<Toast.Action.Props, Public.ToastActionProps>>,
  Assert<Equal<Toast.Action.State, Public.ToastActionState>>,
  Assert<Equal<Toast.Close.Props, Public.ToastCloseProps>>,
  Assert<Equal<Toast.Close.State, Public.ToastCloseState>>,
  Assert<Equal<Toast.Portal.Props, Public.ToastPortalProps>>,
  Assert<Equal<Toast.Portal.State, Public.ToastPortalState>>,
  Assert<Equal<Toast.Positioner.Props, Public.ToastPositionerProps>>,
  Assert<Equal<Toast.Positioner.State, Public.ToastPositionerState>>,
  Assert<Equal<Toast.Arrow.Props, Public.ToastArrowProps>>,
  Assert<Equal<Toast.Arrow.State, Public.ToastArrowState>>
]

export function ToastTypeExample() {
  const manager = Toast.useToastManager<Data>()
  const item: Toast.Root.ToastObject<Data> = { id: 'typed', data: { project: 'Draft' } }
  return (
    <Toast.Provider timeout={5000} limit={3}>
      <Toast.Portal container={createRef<HTMLDivElement>()}>
        <Toast.Viewport
          ref={createRef<HTMLDivElement>()}
          style={(state) => ({ opacity: state.expanded ? 1 : 0.9 })}
        >
          <Toast.Positioner toast={item} anchor={null} sideOffset={({ anchor }) => anchor.height}>
            <Toast.Root
              toast={item}
              ref={createRef<HTMLDivElement>()}
              swipeDirection={['down', 'right']}
              className={(state) => (state.limited ? 'limited' : state.type)}
              render={(props, state) => <div {...props} title={state.swipeDirection} />}
            >
              <Toast.Content style={(state) => ({ opacity: state.behind ? 0 : 1 })}>
                <Toast.Title ref={createRef<HTMLHeadingElement>()} />
                <Toast.Description ref={createRef<HTMLParagraphElement>()} />
                <Toast.Action
                  render={<button />}
                  onClick={() => manager.update(item.id, { data: { project: 'Updated' } })}
                >
                  Update
                </Toast.Action>
                <Toast.Close
                  ref={createRef<HTMLButtonElement>()}
                  onClick={(event) => event.preventBaseUIHandler()}
                >
                  Stay
                </Toast.Close>
              </Toast.Content>
              <Toast.Arrow ref={createRef<HTMLDivElement>()} />
            </Toast.Root>
          </Toast.Positioner>
        </Toast.Viewport>
      </Toast.Portal>
    </Toast.Provider>
  )
}

function managerContracts() {
  const manager = Toast.createToastManager<Data>()
  const id: string = manager.add({ data: { project: 'Draft', revision: 1 } })
  manager.update(id, { data: { project: 'Next', revision: 2 } })
  const promise: Promise<number> = manager.promise(Promise.resolve(3), {
    loading: 'Saving',
    success: (value) => ({ title: value.toFixed(), data: { project: 'Done' } }),
    error: 'Failed'
  })
  const unsubscribe: () => void = manager[' subscribe']((event: Public.ToastManagerEvent) => {
    void event.options
  })
  // Native defaults intentionally remain any, rather than replacing them with unknown.
  const nativeDefault = Toast.createToastManager()
  nativeDefault.add({ data: { arbitrary: true } })
  // @ts-expect-error Data must extend object.
  Toast.createToastManager<string>()
  // @ts-expect-error Required domain data cannot be silently dropped.
  manager.add({ data: { revision: 1 } })
  // @ts-expect-error Resolved promise Value remains number.
  const wrong: Promise<string> = promise
  return [unsubscribe, wrong]
}
function rejectedContracts() {
  // @ts-expect-error Root requires a native toast object.
  const missing = <Toast.Root />
  // @ts-expect-error Provider is not a DOM wrapper.
  const dom = <Toast.Provider className="provider" />
  // @ts-expect-error Provider accepts no DOM ref.
  const ref = <Toast.Provider ref={createRef<HTMLDivElement>()} />
  // @ts-expect-error No facade or implicit mapping.
  const toaster = Toast.Toaster
  // @ts-expect-error No singleton manager.
  const singleton = Public.toast
  // @ts-expect-error No library icon policy.
  const icon = Toast.Icon
  // @ts-expect-error No style options.
  const variant = <Toast.Action variant="outline" />
  // @ts-expect-error Positioner also requires the native toast object.
  const positioner = <Toast.Positioner />
  // @ts-expect-error No invented cancellation arguments on onClose.
  const cancel: Toast.Root.ToastObject = { id: 'x', onClose: (details) => details.cancel() }
  return [missing, dom, ref, toaster, singleton, icon, variant, positioner, cancel]
}
void managerContracts
void rejectedContracts
