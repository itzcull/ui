import { createRef } from 'react'
import { Menubar as UpstreamMenubar } from '@base-ui/react/menubar'
import type * as Upstream from '@base-ui/react/menubar'
import { Menubar } from '@cullenlabs/ui/menubar'
import type { MenubarProps, MenubarState } from '@cullenlabs/ui/menubar'
import type * as Public from '@cullenlabs/ui/menubar'

type Assert<T extends true> = T
type Equal<A, B> =
  (<T>() => T extends A ? 1 : 2) extends <T>() => T extends B ? 1 : 2 ? true : false

export type MenubarContract = [
  Assert<Equal<keyof typeof Public, keyof typeof Upstream>>,
  Assert<Equal<typeof Menubar, typeof UpstreamMenubar>>,
  Assert<Equal<Menubar.Props, UpstreamMenubar.Props>>,
  Assert<Equal<Menubar.State, UpstreamMenubar.State>>,
  Assert<Equal<MenubarProps, Upstream.MenubarProps>>,
  Assert<Equal<MenubarState, Upstream.MenubarState>>
]

function contracts() {
  const supported = (
    <Menubar
      ref={createRef<HTMLDivElement>()}
      disabled
      modal={false}
      orientation="vertical"
      loopFocus={false}
      className={(state) => `${state.orientation}-${state.modal}-${state.hasSubmenuOpen}`}
      style={(state) => ({ opacity: state.hasSubmenuOpen ? 1 : 0.8 })}
      render={(props, state) => <div {...props} data-open={state.hasSubmenuOpen} />}
    />
  )
  // @ts-expect-error Menubar is callable, not a Root namespace.
  const root = <Menubar.Root />
  // @ts-expect-error Trigger belongs to Menu, not Menubar.
  const trigger = <Menubar.Trigger />
  // @ts-expect-error Popup belongs to Menu, not Menubar.
  const popup = <Menubar.Popup />
  // @ts-expect-error No invented styling variants.
  const variant = <Menubar variant="outline" />
  // @ts-expect-error No size recipe choice.
  const size = <Menubar size="sm" />
  // @ts-expect-error No own open-change lifecycle.
  const lifecycle = <Menubar onOpenChange={() => {}} />
  // @ts-expect-error No actions handle on Menubar.
  const actions = <Menubar actionsRef={createRef()} />
  // @ts-expect-error Disability is a prop, not part of the installed State.
  const disabledState = <Menubar className={(state) => String(state.disabled)} />
  // @ts-expect-error The ref is a div, not a button.
  const ref = <Menubar ref={createRef<HTMLButtonElement>()} />
  return [supported, root, trigger, popup, variant, size, lifecycle, actions, disabledState, ref]
}
void contracts
