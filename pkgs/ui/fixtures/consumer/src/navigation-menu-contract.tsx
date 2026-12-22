import { createRef, type ComponentRef } from 'react'
import { NavigationMenu as UpstreamNavigationMenu } from '@base-ui/react/navigation-menu'
import type * as Upstream from '@base-ui/react/navigation-menu'
import { NavigationMenu } from '@cullenlabs/ui/navigation-menu'
import type * as Public from '@cullenlabs/ui/navigation-menu'

type Assert<T extends true> = T
type Equal<A, B> =
  (<T>() => T extends A ? 1 : 2) extends <T>() => T extends B ? 1 : 2 ? true : false

export type NavigationMenuContract = [
  Assert<Equal<keyof typeof Public, keyof typeof Upstream>>,
  Assert<
    Equal<
      keyof typeof NavigationMenu,
      | 'Root'
      | 'List'
      | 'Item'
      | 'Content'
      | 'Trigger'
      | 'Portal'
      | 'Positioner'
      | 'Viewport'
      | 'Backdrop'
      | 'Popup'
      | 'Arrow'
      | 'Link'
      | 'Icon'
    >
  >,
  Assert<Equal<typeof NavigationMenu.Root, typeof UpstreamNavigationMenu.Root>>,
  Assert<Equal<ComponentRef<typeof NavigationMenu.Root>, HTMLElement>>,
  Assert<Equal<NavigationMenu.Root.Props, UpstreamNavigationMenu.Root.Props>>,
  Assert<Equal<NavigationMenu.Root.Props<number>, UpstreamNavigationMenu.Root.Props<number>>>,
  Assert<Equal<NavigationMenu.Root.Value, UpstreamNavigationMenu.Root.Value>>,
  Assert<
    Equal<
      NavigationMenu.Root.Value<{ id: number }>,
      UpstreamNavigationMenu.Root.Value<{ id: number }>
    >
  >,
  Assert<Equal<Public.NavigationMenuRootProps<number>, Upstream.NavigationMenuRootProps<number>>>,
  Assert<Equal<Public.NavigationMenuRootProps, Upstream.NavigationMenuRootProps>>,
  Assert<Equal<NavigationMenu.Root.State, UpstreamNavigationMenu.Root.State>>,
  Assert<Equal<Public.NavigationMenuRootState, Upstream.NavigationMenuRootState>>,
  Assert<Equal<NavigationMenu.Root.Actions, UpstreamNavigationMenu.Root.Actions>>,
  Assert<Equal<Public.NavigationMenuRootActions, Upstream.NavigationMenuRootActions>>,
  Assert<
    Equal<NavigationMenu.Root.ChangeEventReason, UpstreamNavigationMenu.Root.ChangeEventReason>
  >,
  Assert<
    Equal<Public.NavigationMenuRootChangeEventReason, Upstream.NavigationMenuRootChangeEventReason>
  >,
  Assert<
    Equal<NavigationMenu.Root.ChangeEventDetails, UpstreamNavigationMenu.Root.ChangeEventDetails>
  >,
  Assert<
    Equal<
      Public.NavigationMenuRootChangeEventDetails,
      Upstream.NavigationMenuRootChangeEventDetails
    >
  >,
  Assert<Equal<typeof NavigationMenu.List, typeof UpstreamNavigationMenu.List>>,
  Assert<Equal<ComponentRef<typeof NavigationMenu.List>, HTMLUListElement>>,
  Assert<Equal<NavigationMenu.List.Props, UpstreamNavigationMenu.List.Props>>,
  Assert<Equal<Public.NavigationMenuListProps, Upstream.NavigationMenuListProps>>,
  Assert<Equal<NavigationMenu.List.State, UpstreamNavigationMenu.List.State>>,
  Assert<Equal<Public.NavigationMenuListState, Upstream.NavigationMenuListState>>,
  Assert<Equal<typeof NavigationMenu.Item, typeof UpstreamNavigationMenu.Item>>,
  Assert<Equal<ComponentRef<typeof NavigationMenu.Item>, HTMLLIElement>>,
  Assert<Equal<NavigationMenu.Item.Props, UpstreamNavigationMenu.Item.Props>>,
  Assert<Equal<Public.NavigationMenuItemProps, Upstream.NavigationMenuItemProps>>,
  Assert<Equal<NavigationMenu.Item.State, UpstreamNavigationMenu.Item.State>>,
  Assert<Equal<Public.NavigationMenuItemState, Upstream.NavigationMenuItemState>>,
  Assert<Equal<typeof NavigationMenu.Content, typeof UpstreamNavigationMenu.Content>>,
  Assert<Equal<ComponentRef<typeof NavigationMenu.Content>, HTMLDivElement>>,
  Assert<Equal<NavigationMenu.Content.Props, UpstreamNavigationMenu.Content.Props>>,
  Assert<Equal<Public.NavigationMenuContentProps, Upstream.NavigationMenuContentProps>>,
  Assert<Equal<NavigationMenu.Content.State, UpstreamNavigationMenu.Content.State>>,
  Assert<Equal<Public.NavigationMenuContentState, Upstream.NavigationMenuContentState>>,
  Assert<Equal<typeof NavigationMenu.Trigger, typeof UpstreamNavigationMenu.Trigger>>,
  Assert<Equal<ComponentRef<typeof NavigationMenu.Trigger>, HTMLButtonElement>>,
  Assert<Equal<NavigationMenu.Trigger.Props, UpstreamNavigationMenu.Trigger.Props>>,
  Assert<Equal<Public.NavigationMenuTriggerProps, Upstream.NavigationMenuTriggerProps>>,
  Assert<Equal<NavigationMenu.Trigger.State, UpstreamNavigationMenu.Trigger.State>>,
  Assert<Equal<Public.NavigationMenuTriggerState, Upstream.NavigationMenuTriggerState>>,
  Assert<Equal<typeof NavigationMenu.Portal, typeof UpstreamNavigationMenu.Portal>>,
  Assert<Equal<ComponentRef<typeof NavigationMenu.Portal>, HTMLDivElement>>,
  Assert<Equal<NavigationMenu.Portal.Props, UpstreamNavigationMenu.Portal.Props>>,
  Assert<Equal<Public.NavigationMenuPortalProps, Upstream.NavigationMenuPortalProps>>,
  Assert<Equal<NavigationMenu.Portal.State, UpstreamNavigationMenu.Portal.State>>,
  Assert<Equal<Public.NavigationMenuPortalState, Upstream.NavigationMenuPortalState>>,
  Assert<Equal<typeof NavigationMenu.Positioner, typeof UpstreamNavigationMenu.Positioner>>,
  Assert<Equal<ComponentRef<typeof NavigationMenu.Positioner>, HTMLDivElement>>,
  Assert<Equal<NavigationMenu.Positioner.Props, UpstreamNavigationMenu.Positioner.Props>>,
  Assert<Equal<Public.NavigationMenuPositionerProps, Upstream.NavigationMenuPositionerProps>>,
  Assert<Equal<NavigationMenu.Positioner.State, UpstreamNavigationMenu.Positioner.State>>,
  Assert<Equal<Public.NavigationMenuPositionerState, Upstream.NavigationMenuPositionerState>>,
  Assert<Equal<typeof NavigationMenu.Viewport, typeof UpstreamNavigationMenu.Viewport>>,
  Assert<Equal<ComponentRef<typeof NavigationMenu.Viewport>, HTMLDivElement>>,
  Assert<Equal<NavigationMenu.Viewport.Props, UpstreamNavigationMenu.Viewport.Props>>,
  Assert<Equal<Public.NavigationMenuViewportProps, Upstream.NavigationMenuViewportProps>>,
  Assert<Equal<NavigationMenu.Viewport.State, UpstreamNavigationMenu.Viewport.State>>,
  Assert<Equal<Public.NavigationMenuViewportState, Upstream.NavigationMenuViewportState>>,
  Assert<Equal<typeof NavigationMenu.Backdrop, typeof UpstreamNavigationMenu.Backdrop>>,
  Assert<Equal<ComponentRef<typeof NavigationMenu.Backdrop>, HTMLDivElement>>,
  Assert<Equal<NavigationMenu.Backdrop.Props, UpstreamNavigationMenu.Backdrop.Props>>,
  Assert<Equal<Public.NavigationMenuBackdropProps, Upstream.NavigationMenuBackdropProps>>,
  Assert<Equal<NavigationMenu.Backdrop.State, UpstreamNavigationMenu.Backdrop.State>>,
  Assert<Equal<Public.NavigationMenuBackdropState, Upstream.NavigationMenuBackdropState>>,
  Assert<Equal<typeof NavigationMenu.Popup, typeof UpstreamNavigationMenu.Popup>>,
  Assert<Equal<ComponentRef<typeof NavigationMenu.Popup>, HTMLElement>>,
  Assert<Equal<NavigationMenu.Popup.Props, UpstreamNavigationMenu.Popup.Props>>,
  Assert<Equal<Public.NavigationMenuPopupProps, Upstream.NavigationMenuPopupProps>>,
  Assert<Equal<NavigationMenu.Popup.State, UpstreamNavigationMenu.Popup.State>>,
  Assert<Equal<Public.NavigationMenuPopupState, Upstream.NavigationMenuPopupState>>,
  Assert<Equal<typeof NavigationMenu.Arrow, typeof UpstreamNavigationMenu.Arrow>>,
  Assert<Equal<ComponentRef<typeof NavigationMenu.Arrow>, HTMLDivElement>>,
  Assert<Equal<NavigationMenu.Arrow.Props, UpstreamNavigationMenu.Arrow.Props>>,
  Assert<Equal<Public.NavigationMenuArrowProps, Upstream.NavigationMenuArrowProps>>,
  Assert<Equal<NavigationMenu.Arrow.State, UpstreamNavigationMenu.Arrow.State>>,
  Assert<Equal<Public.NavigationMenuArrowState, Upstream.NavigationMenuArrowState>>,
  Assert<Equal<typeof NavigationMenu.Link, typeof UpstreamNavigationMenu.Link>>,
  Assert<Equal<ComponentRef<typeof NavigationMenu.Link>, HTMLAnchorElement>>,
  Assert<Equal<NavigationMenu.Link.Props, UpstreamNavigationMenu.Link.Props>>,
  Assert<Equal<Public.NavigationMenuLinkProps, Upstream.NavigationMenuLinkProps>>,
  Assert<Equal<NavigationMenu.Link.State, UpstreamNavigationMenu.Link.State>>,
  Assert<Equal<Public.NavigationMenuLinkState, Upstream.NavigationMenuLinkState>>,
  Assert<Equal<typeof NavigationMenu.Icon, typeof UpstreamNavigationMenu.Icon>>,
  Assert<Equal<ComponentRef<typeof NavigationMenu.Icon>, HTMLSpanElement>>,
  Assert<Equal<NavigationMenu.Icon.Props, UpstreamNavigationMenu.Icon.Props>>,
  Assert<Equal<Public.NavigationMenuIconProps, Upstream.NavigationMenuIconProps>>,
  Assert<Equal<NavigationMenu.Icon.State, UpstreamNavigationMenu.Icon.State>>,
  Assert<Equal<Public.NavigationMenuIconState, Upstream.NavigationMenuIconState>>,
  Assert<Equal<keyof NavigationMenu.Root.State, 'open' | 'nested'>>,
  Assert<Equal<keyof NavigationMenu.List.State, 'open'>>
]

function rejectedContracts() {
  // @ts-expect-error Positioning is explicit on Positioner.
  const align = <NavigationMenu.Root align="start" />
  // @ts-expect-error No viewport convenience.
  const viewport = <NavigationMenu.Root viewport={false} />
  // @ts-expect-error Root uses value, not open.
  const open = <NavigationMenu.Root open />
  // @ts-expect-error An explicitly numeric Root rejects string values.
  const generic = <NavigationMenu.Root<number> value="wrong" />
  // @ts-expect-error Content does not position itself.
  const content = <NavigationMenu.Content side="bottom" />
  // @ts-expect-error No invented styling options.
  const variant = <NavigationMenu.Trigger variant="default" />
  // @ts-expect-error Link is a native anchor, not a disabled menu item.
  const disabled = <NavigationMenu.Link disabled />
  // @ts-expect-error No read-only control semantics.
  const readonly = <NavigationMenu.Link readOnly />
  // @ts-expect-error Root ref is HTMLElement.
  const ref = <NavigationMenu.Root ref={createRef<SVGSVGElement>()} />
  // @ts-expect-error Icon and Arrow are distinct; no Indicator alias.
  const indicator = <NavigationMenu.Indicator />
  return [align, viewport, open, generic, content, variant, disabled, readonly, ref, indicator]
}
void rejectedContracts
