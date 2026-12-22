import { useRef, useState } from 'react'
import { Menu } from '@cullenlabs/ui/menu'
import type * as Public from '@cullenlabs/ui/menu'
import type * as Upstream from '@base-ui/react/menu'

type Assert<T extends true> = T
type Equal<A, B> =
  (<T>() => T extends A ? 1 : 2) extends <T>() => T extends B ? 1 : 2 ? true : false
type Fields<T> = { [K in keyof T]: T[K] }
export type MenuContract = [
  Assert<Equal<keyof typeof Menu, keyof typeof Upstream.Menu>>,
  Assert<Equal<typeof Menu.Arrow, typeof Upstream.Menu.Arrow>>,
  Assert<Equal<Menu.Arrow.Props, Upstream.Menu.Arrow.Props>>,
  Assert<Equal<Public.MenuArrowProps, Upstream.MenuArrowProps>>,
  Assert<Equal<Menu.Arrow.State, Upstream.Menu.Arrow.State>>,
  Assert<Equal<Public.MenuArrowState, Upstream.MenuArrowState>>,
  Assert<Equal<typeof Menu.Backdrop, typeof Upstream.Menu.Backdrop>>,
  Assert<Equal<Menu.Backdrop.Props, Upstream.Menu.Backdrop.Props>>,
  Assert<Equal<Public.MenuBackdropProps, Upstream.MenuBackdropProps>>,
  Assert<Equal<Menu.Backdrop.State, Upstream.Menu.Backdrop.State>>,
  Assert<Equal<Public.MenuBackdropState, Upstream.MenuBackdropState>>,
  Assert<
    Equal<
      Fields<Omit<Menu.CheckboxItem.Props, keyof Public.MenuCheckboxItemVariants>>,
      Fields<Upstream.Menu.CheckboxItem.Props>
    >
  >,
  Assert<
    Equal<
      Pick<Menu.CheckboxItem.Props, keyof Public.MenuCheckboxItemVariants>,
      Public.MenuCheckboxItemVariants
    >
  >,
  Assert<Equal<Menu.CheckboxItem.Props, Public.MenuCheckboxItemProps>>,
  Assert<Equal<Menu.CheckboxItem.State, Upstream.Menu.CheckboxItem.State>>,
  Assert<Equal<Public.MenuCheckboxItemState, Upstream.MenuCheckboxItemState>>,
  Assert<Equal<Menu.CheckboxItem.ChangeEventReason, Upstream.Menu.CheckboxItem.ChangeEventReason>>,
  Assert<
    Equal<Public.MenuCheckboxItemChangeEventReason, Upstream.MenuCheckboxItemChangeEventReason>
  >,
  Assert<
    Equal<Menu.CheckboxItem.ChangeEventDetails, Upstream.Menu.CheckboxItem.ChangeEventDetails>
  >,
  Assert<
    Equal<Public.MenuCheckboxItemChangeEventDetails, Upstream.MenuCheckboxItemChangeEventDetails>
  >,
  Assert<Equal<typeof Menu.CheckboxItemIndicator, typeof Upstream.Menu.CheckboxItemIndicator>>,
  Assert<Equal<Menu.CheckboxItemIndicator.Props, Upstream.Menu.CheckboxItemIndicator.Props>>,
  Assert<Equal<Public.MenuCheckboxItemIndicatorProps, Upstream.MenuCheckboxItemIndicatorProps>>,
  Assert<Equal<Menu.CheckboxItemIndicator.State, Upstream.Menu.CheckboxItemIndicator.State>>,
  Assert<Equal<Public.MenuCheckboxItemIndicatorState, Upstream.MenuCheckboxItemIndicatorState>>,
  Assert<Equal<typeof Menu.Group, typeof Upstream.Menu.Group>>,
  Assert<Equal<Menu.Group.Props, Upstream.Menu.Group.Props>>,
  Assert<Equal<Public.MenuGroupProps, Upstream.MenuGroupProps>>,
  Assert<Equal<Menu.Group.State, Upstream.Menu.Group.State>>,
  Assert<Equal<Public.MenuGroupState, Upstream.MenuGroupState>>,
  Assert<
    Equal<
      Fields<Omit<Menu.GroupLabel.Props, keyof Public.MenuGroupLabelVariants>>,
      Fields<Upstream.Menu.GroupLabel.Props>
    >
  >,
  Assert<
    Equal<
      Pick<Menu.GroupLabel.Props, keyof Public.MenuGroupLabelVariants>,
      Public.MenuGroupLabelVariants
    >
  >,
  Assert<Equal<Menu.GroupLabel.Props, Public.MenuGroupLabelProps>>,
  Assert<Equal<Menu.GroupLabel.State, Upstream.Menu.GroupLabel.State>>,
  Assert<Equal<Public.MenuGroupLabelState, Upstream.MenuGroupLabelState>>,
  Assert<
    Equal<
      Fields<Omit<Menu.Item.Props, keyof Public.MenuItemVariants>>,
      Fields<Upstream.Menu.Item.Props>
    >
  >,
  Assert<Equal<Pick<Menu.Item.Props, keyof Public.MenuItemVariants>, Public.MenuItemVariants>>,
  Assert<Equal<Menu.Item.Props, Public.MenuItemProps>>,
  Assert<Equal<Menu.Item.State, Upstream.Menu.Item.State>>,
  Assert<Equal<Public.MenuItemState, Upstream.MenuItemState>>,
  Assert<
    Equal<
      Fields<Omit<Menu.LinkItem.Props, keyof Public.MenuItemVariants>>,
      Fields<Upstream.Menu.LinkItem.Props>
    >
  >,
  Assert<Equal<Pick<Menu.LinkItem.Props, keyof Public.MenuItemVariants>, Public.MenuItemVariants>>,
  Assert<Equal<Menu.LinkItem.Props, Public.MenuLinkItemProps>>,
  Assert<Equal<Menu.LinkItem.State, Upstream.Menu.LinkItem.State>>,
  Assert<Equal<Public.MenuLinkItemState, Upstream.MenuLinkItemState>>,
  Assert<Equal<typeof Menu.Popup, typeof Upstream.Menu.Popup>>,
  Assert<Equal<Menu.Popup.Props, Upstream.Menu.Popup.Props>>,
  Assert<Equal<Public.MenuPopupProps, Upstream.MenuPopupProps>>,
  Assert<Equal<Menu.Popup.State, Upstream.Menu.Popup.State>>,
  Assert<Equal<Public.MenuPopupState, Upstream.MenuPopupState>>,
  Assert<Equal<typeof Menu.Portal, typeof Upstream.Menu.Portal>>,
  Assert<Equal<Menu.Portal.Props, Upstream.Menu.Portal.Props>>,
  Assert<Equal<Public.MenuPortalProps, Upstream.MenuPortalProps>>,
  Assert<Equal<Menu.Portal.State, Upstream.Menu.Portal.State>>,
  Assert<Equal<Public.MenuPortalState, Upstream.MenuPortalState>>,
  Assert<Equal<typeof Menu.Positioner, typeof Upstream.Menu.Positioner>>,
  Assert<Equal<Menu.Positioner.Props, Upstream.Menu.Positioner.Props>>,
  Assert<Equal<Public.MenuPositionerProps, Upstream.MenuPositionerProps>>,
  Assert<Equal<Menu.Positioner.State, Upstream.Menu.Positioner.State>>,
  Assert<Equal<Public.MenuPositionerState, Upstream.MenuPositionerState>>,
  Assert<Equal<typeof Menu.RadioGroup, typeof Upstream.Menu.RadioGroup>>,
  Assert<Equal<Menu.RadioGroup.Props, Upstream.Menu.RadioGroup.Props>>,
  Assert<Equal<Public.MenuRadioGroupProps, Upstream.MenuRadioGroupProps>>,
  Assert<Equal<Menu.RadioGroup.State, Upstream.Menu.RadioGroup.State>>,
  Assert<Equal<Public.MenuRadioGroupState, Upstream.MenuRadioGroupState>>,
  Assert<Equal<Menu.RadioGroup.ChangeEventReason, Upstream.Menu.RadioGroup.ChangeEventReason>>,
  Assert<Equal<Public.MenuRadioGroupChangeEventReason, Upstream.MenuRadioGroupChangeEventReason>>,
  Assert<Equal<Menu.RadioGroup.ChangeEventDetails, Upstream.Menu.RadioGroup.ChangeEventDetails>>,
  Assert<Equal<Public.MenuRadioGroupChangeEventDetails, Upstream.MenuRadioGroupChangeEventDetails>>,
  Assert<
    Equal<
      Fields<Omit<Menu.RadioItem.Props, keyof Public.MenuRadioItemVariants>>,
      Fields<Upstream.Menu.RadioItem.Props>
    >
  >,
  Assert<
    Equal<
      Pick<Menu.RadioItem.Props, keyof Public.MenuRadioItemVariants>,
      Public.MenuRadioItemVariants
    >
  >,
  Assert<Equal<Menu.RadioItem.Props, Public.MenuRadioItemProps>>,
  Assert<Equal<Menu.RadioItem.State, Upstream.Menu.RadioItem.State>>,
  Assert<Equal<Public.MenuRadioItemState, Upstream.MenuRadioItemState>>,
  Assert<Equal<typeof Menu.RadioItemIndicator, typeof Upstream.Menu.RadioItemIndicator>>,
  Assert<Equal<Menu.RadioItemIndicator.Props, Upstream.Menu.RadioItemIndicator.Props>>,
  Assert<Equal<Public.MenuRadioItemIndicatorProps, Upstream.MenuRadioItemIndicatorProps>>,
  Assert<Equal<Menu.RadioItemIndicator.State, Upstream.Menu.RadioItemIndicator.State>>,
  Assert<Equal<Public.MenuRadioItemIndicatorState, Upstream.MenuRadioItemIndicatorState>>,
  Assert<Equal<typeof Menu.Root, typeof Upstream.Menu.Root>>,
  Assert<Equal<Menu.Root.Props, Upstream.Menu.Root.Props>>,
  Assert<Equal<Public.MenuRootProps, Upstream.MenuRootProps>>,
  Assert<Equal<Menu.Root.State, Upstream.Menu.Root.State>>,
  Assert<Equal<Public.MenuRootState, Upstream.MenuRootState>>,
  Assert<Equal<Menu.Root.ChangeEventReason, Upstream.Menu.Root.ChangeEventReason>>,
  Assert<Equal<Public.MenuRootChangeEventReason, Upstream.MenuRootChangeEventReason>>,
  Assert<Equal<Menu.Root.ChangeEventDetails, Upstream.Menu.Root.ChangeEventDetails>>,
  Assert<Equal<Public.MenuRootChangeEventDetails, Upstream.MenuRootChangeEventDetails>>,
  Assert<Equal<Menu.Root.Actions, Upstream.Menu.Root.Actions>>,
  Assert<Equal<Public.MenuRootActions, Upstream.MenuRootActions>>,
  Assert<Equal<Menu.Root.Orientation, Upstream.Menu.Root.Orientation>>,
  Assert<Equal<Public.MenuRootOrientation, Upstream.MenuRootOrientation>>,
  Assert<Equal<typeof Menu.SubmenuRoot, typeof Upstream.Menu.SubmenuRoot>>,
  Assert<Equal<Menu.SubmenuRoot.Props, Upstream.Menu.SubmenuRoot.Props>>,
  Assert<Equal<Public.MenuSubmenuRootProps, Upstream.MenuSubmenuRootProps>>,
  Assert<Equal<Menu.SubmenuRoot.State, Upstream.Menu.SubmenuRoot.State>>,
  Assert<Equal<Public.MenuSubmenuRootState, Upstream.MenuSubmenuRootState>>,
  Assert<Equal<Menu.SubmenuRoot.ChangeEventReason, Upstream.Menu.SubmenuRoot.ChangeEventReason>>,
  Assert<Equal<Public.MenuSubmenuRootChangeEventReason, Upstream.MenuSubmenuRootChangeEventReason>>,
  Assert<Equal<Menu.SubmenuRoot.ChangeEventDetails, Upstream.Menu.SubmenuRoot.ChangeEventDetails>>,
  Assert<
    Equal<Public.MenuSubmenuRootChangeEventDetails, Upstream.MenuSubmenuRootChangeEventDetails>
  >,
  Assert<Equal<typeof Menu.Trigger, typeof Upstream.Menu.Trigger>>,
  Assert<Equal<Menu.Trigger.Props, Upstream.Menu.Trigger.Props>>,
  Assert<Equal<Public.MenuTriggerProps, Upstream.MenuTriggerProps>>,
  Assert<Equal<Menu.Trigger.State, Upstream.Menu.Trigger.State>>,
  Assert<Equal<Public.MenuTriggerState, Upstream.MenuTriggerState>>,
  Assert<Equal<typeof Menu.Viewport, typeof Upstream.Menu.Viewport>>,
  Assert<Equal<Menu.Viewport.Props, Upstream.Menu.Viewport.Props>>,
  Assert<Equal<Menu.Viewport.State, Upstream.Menu.Viewport.State>>,
  Assert<Equal<typeof Menu.Separator, typeof Upstream.Menu.Separator>>,
  Assert<Equal<Menu.Separator.Props, Upstream.Menu.Separator.Props>>,
  Assert<Equal<Menu.Separator.State, Upstream.Menu.Separator.State>>,
  Assert<
    Equal<
      Fields<Omit<Menu.SubmenuTrigger.Props, keyof Public.MenuSubmenuTriggerVariants>>,
      Fields<Upstream.Menu.SubmenuTrigger.Props>
    >
  >,
  Assert<
    Equal<
      Pick<Menu.SubmenuTrigger.Props, keyof Public.MenuSubmenuTriggerVariants>,
      Public.MenuSubmenuTriggerVariants
    >
  >,
  Assert<Equal<Menu.SubmenuTrigger.Props, Public.MenuSubmenuTriggerProps>>,
  Assert<Equal<Menu.SubmenuTrigger.State, Upstream.Menu.SubmenuTrigger.State>>,
  Assert<Equal<Public.MenuSubmenuTriggerState, Upstream.MenuSubmenuTriggerState>>,
  Assert<Equal<typeof Menu.createHandle, typeof Upstream.Menu.createHandle>>,
  Assert<Equal<typeof Menu.Handle, typeof Upstream.Menu.Handle>>,
  Assert<Equal<Menu.Handle<number>, Upstream.Menu.Handle<number>>>,
  Assert<Equal<Public.MenuParent, Upstream.MenuParent>>,
  Assert<Equal<Public.MenuTrigger, Upstream.MenuTrigger>>,
  Assert<Equal<Public.MenuViewport.Props, Upstream.MenuViewport.Props>>,
  Assert<Equal<Public.MenuViewport.State, Upstream.MenuViewport.State>>,
  Assert<Equal<typeof Public.useMenuSubmenuRootContext, typeof Upstream.useMenuSubmenuRootContext>>,
  Assert<Equal<Menu.Root.Props<{ label: string }>, Upstream.Menu.Root.Props<{ label: string }>>>,
  Assert<Equal<Menu.Trigger.Props<number>, Upstream.Menu.Trigger.Props<number>>>,
  Assert<Equal<Public.MenuRootProps<number>, Upstream.MenuRootProps<number>>>,
  Assert<Equal<Public.MenuTriggerProps<number>, Upstream.MenuTriggerProps<number>>>
]

export function MenuContractExample() {
  const [handle] = useState(() => Menu.createHandle<{ label: string }>())
  const [constructedHandle] = useState(() => new Menu.Handle<number>())
  const trigger = useRef<HTMLButtonElement>(null)
  const actions = useRef<Menu.Root.Actions>(null)
  const popup = useRef<HTMLDivElement>(null)
  return (
    <section id="fixture-menu">
      <Menu.Trigger
        id="fixture-menu-trigger"
        handle={handle}
        payload={{ label: 'Project' }}
        ref={trigger}
        className={(state) => (state.open ? 'fixture-menu-trigger-open' : undefined)}
        style={(state) => ({ letterSpacing: state.open ? 2 : 0 })}
      >
        Fixture menu
      </Menu.Trigger>
      <Menu.Root handle={handle} actionsRef={actions}>
        {({ payload }) => {
          const inferred: Assert<Equal<typeof payload, { label: string } | undefined>> = true
          void inferred
          return (
            <Menu.Portal className="fixture-menu-scope">
              <Menu.Backdrop data-testid="fixture-menu-backdrop" />
              <Menu.Positioner
                className="fixture-menu-positioner"
                side="bottom"
                align="start"
                sideOffset={8}
              >
                <Menu.Popup
                  ref={popup}
                  data-testid="fixture-menu-popup"
                  render={<section />}
                  className={(state) => (state.open ? 'fixture-menu-popup' : undefined)}
                  style={(state) => ({ letterSpacing: state.open ? 1 : 0 })}
                >
                  <Menu.Arrow data-testid="fixture-menu-arrow" />
                  <Menu.Viewport data-testid="fixture-menu-viewport">
                    <Menu.Group>
                      <Menu.GroupLabel inset className="fixture-menu-label">
                        {payload?.label}
                      </Menu.GroupLabel>
                      <Menu.Item inset variant="destructive" className="fixture-menu-item">
                        Delete fixture project
                      </Menu.Item>
                      <Menu.LinkItem href="#fixture-menu" inset className="fixture-menu-link">
                        Fixture link
                      </Menu.LinkItem>
                      <Menu.CheckboxItem className="fixture-menu-check" defaultChecked inset>
                        Notifications
                        <Menu.CheckboxItemIndicator className="fixture-menu-indicator">
                          ✓
                        </Menu.CheckboxItemIndicator>
                      </Menu.CheckboxItem>
                    </Menu.Group>
                    <Menu.Separator className="fixture-menu-separator" />
                    <Menu.RadioGroup
                      defaultValue={2}
                      onValueChange={(value, details) => {
                        // Installed 1.3.0 radio values are intentionally any, not generic.
                        const contract: Assert<
                          Equal<typeof value, Upstream.MenuRadioGroupProps['value']>
                        > = true
                        const reason: Menu.RadioGroup.ChangeEventReason = details.reason
                        void contract
                        void reason
                      }}
                    >
                      <Menu.RadioItem value={2} inset className="fixture-menu-radio">
                        Compact
                        <Menu.RadioItemIndicator className="fixture-menu-indicator">
                          •
                        </Menu.RadioItemIndicator>
                      </Menu.RadioItem>
                      <Menu.RadioItem value={3}>
                        Comfortable<Menu.RadioItemIndicator>•</Menu.RadioItemIndicator>
                      </Menu.RadioItem>
                    </Menu.RadioGroup>
                    <Menu.SubmenuRoot>
                      <Menu.SubmenuTrigger inset className="fixture-menu-subtrigger">
                        Share{' '}
                        <span aria-hidden="true" style={{ marginInlineStart: 'auto' }}>
                          ›
                        </span>
                      </Menu.SubmenuTrigger>
                      <Menu.Portal>
                        <Menu.Positioner side="inline-end" align="start" sideOffset={4}>
                          <Menu.Popup>
                            <Menu.Item>Email fixture</Menu.Item>
                          </Menu.Popup>
                        </Menu.Positioner>
                      </Menu.Portal>
                    </Menu.SubmenuRoot>
                  </Menu.Viewport>
                </Menu.Popup>
              </Menu.Positioner>
            </Menu.Portal>
          )
        }}
      </Menu.Root>
      <Menu.Root handle={constructedHandle} />
    </section>
  )
}

// Negative consumer examples guard props and parts that are not public, not runtime behavior.
export function MenuRejectedContracts() {
  // @ts-expect-error Root has no whole-menu destructive choice.
  const root = <Menu.Root variant="destructive" />
  // @ts-expect-error Position belongs on Positioner, not Popup.
  const popup = <Menu.Popup sideOffset={4} />
  // @ts-expect-error Items retain only the evidenced style choices.
  const item = <Menu.Item variant="primary" />
  // @ts-expect-error No behavioral Content composition remains.
  const content = <Menu.Content />
  // @ts-expect-error LinkItem does not gain Item's disabled prop.
  const link = <Menu.LinkItem disabled />
  // @ts-expect-error Checked means boolean, not a parallel tri-state abstraction.
  const check = <Menu.CheckboxItem checked="indeterminate" />
  // @ts-expect-error Group labels have alignment, not destructive styling.
  const label = <Menu.GroupLabel variant="destructive" />
  // @ts-expect-error No shortcut element is supplied by the library.
  const shortcut = <Menu.Shortcut />
  return (
    <>
      {root}
      {popup}
      {item}
      {content}
      {link}
      {check}
      {label}
      {shortcut}
    </>
  )
}
