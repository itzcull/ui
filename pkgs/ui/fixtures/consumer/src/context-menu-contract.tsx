import { useRef } from 'react'
import { ContextMenu } from '@cullenlabs/ui/context-menu'
import type * as Public from '@cullenlabs/ui/context-menu'
import type * as Upstream from '@base-ui/react/context-menu'
// @ts-expect-error There is no flat Content composition.
import type { ContextMenuContent } from '@cullenlabs/ui/context-menu'
export type RejectedContextMenuContent = ContextMenuContent

type Assert<T extends true> = T
type Equal<A, B> =
  (<T>() => T extends A ? 1 : 2) extends <T>() => T extends B ? 1 : 2 ? true : false
type Fields<T> = { [K in keyof T]: T[K] }
export type ContextMenuContract = [
  Assert<Equal<typeof Public.ContextMenuRoot, typeof Upstream.ContextMenuRoot>>,
  Assert<Equal<Public.ContextMenuRoot.Props, Upstream.ContextMenuRoot.Props>>,
  Assert<Equal<Public.ContextMenuRoot.State, Upstream.ContextMenuRoot.State>>,
  Assert<
    Equal<Public.ContextMenuRoot.ChangeEventReason, Upstream.ContextMenuRoot.ChangeEventReason>
  >,
  Assert<
    Equal<Public.ContextMenuRoot.ChangeEventDetails, Upstream.ContextMenuRoot.ChangeEventDetails>
  >,
  Assert<Equal<typeof Public.ContextMenuTrigger, typeof Upstream.ContextMenuTrigger>>,
  Assert<Equal<Public.ContextMenuTrigger.Props, Upstream.ContextMenuTrigger.Props>>,
  Assert<Equal<Public.ContextMenuTrigger.State, Upstream.ContextMenuTrigger.State>>,
  Assert<Equal<keyof typeof ContextMenu, keyof typeof Upstream.ContextMenu>>,
  Assert<Equal<typeof ContextMenu.Root, typeof Upstream.ContextMenu.Root>>,
  Assert<Equal<ContextMenu.Root.Props, Upstream.ContextMenu.Root.Props>>,
  Assert<Equal<ContextMenu.Root.State, Upstream.ContextMenu.Root.State>>,
  Assert<Equal<ContextMenu.Root.ChangeEventReason, Upstream.ContextMenu.Root.ChangeEventReason>>,
  Assert<Equal<ContextMenu.Root.ChangeEventDetails, Upstream.ContextMenu.Root.ChangeEventDetails>>,
  Assert<Equal<typeof ContextMenu.Trigger, typeof Upstream.ContextMenu.Trigger>>,
  Assert<Equal<ContextMenu.Trigger.Props, Upstream.ContextMenu.Trigger.Props>>,
  Assert<Equal<ContextMenu.Trigger.State, Upstream.ContextMenu.Trigger.State>>,
  Assert<Equal<typeof ContextMenu.Backdrop, typeof Upstream.ContextMenu.Backdrop>>,
  Assert<Equal<ContextMenu.Backdrop.Props, Upstream.ContextMenu.Backdrop.Props>>,
  Assert<Equal<ContextMenu.Backdrop.State, Upstream.ContextMenu.Backdrop.State>>,
  Assert<Equal<typeof ContextMenu.Portal, typeof Upstream.ContextMenu.Portal>>,
  Assert<Equal<ContextMenu.Portal.Props, Upstream.ContextMenu.Portal.Props>>,
  Assert<Equal<ContextMenu.Portal.State, Upstream.ContextMenu.Portal.State>>,
  Assert<Equal<typeof ContextMenu.Positioner, typeof Upstream.ContextMenu.Positioner>>,
  Assert<Equal<ContextMenu.Positioner.Props, Upstream.ContextMenu.Positioner.Props>>,
  Assert<Equal<ContextMenu.Positioner.State, Upstream.ContextMenu.Positioner.State>>,
  Assert<Equal<typeof ContextMenu.Popup, typeof Upstream.ContextMenu.Popup>>,
  Assert<Equal<ContextMenu.Popup.Props, Upstream.ContextMenu.Popup.Props>>,
  Assert<Equal<ContextMenu.Popup.State, Upstream.ContextMenu.Popup.State>>,
  Assert<Equal<typeof ContextMenu.Arrow, typeof Upstream.ContextMenu.Arrow>>,
  Assert<Equal<ContextMenu.Arrow.Props, Upstream.ContextMenu.Arrow.Props>>,
  Assert<Equal<ContextMenu.Arrow.State, Upstream.ContextMenu.Arrow.State>>,
  Assert<Equal<typeof ContextMenu.Group, typeof Upstream.ContextMenu.Group>>,
  Assert<Equal<ContextMenu.Group.Props, Upstream.ContextMenu.Group.Props>>,
  Assert<Equal<ContextMenu.Group.State, Upstream.ContextMenu.Group.State>>,
  Assert<
    Equal<
      Fields<Omit<ContextMenu.GroupLabel.Props, keyof Public.ContextMenuGroupLabelVariants>>,
      Fields<Upstream.ContextMenu.GroupLabel.Props>
    >
  >,
  Assert<
    Equal<
      Pick<ContextMenu.GroupLabel.Props, keyof Public.ContextMenuGroupLabelVariants>,
      Public.ContextMenuGroupLabelVariants
    >
  >,
  Assert<Equal<ContextMenu.GroupLabel.Props, Public.ContextMenuGroupLabelProps>>,
  Assert<Equal<ContextMenu.GroupLabel.State, Upstream.ContextMenu.GroupLabel.State>>,
  Assert<
    Equal<
      Fields<Omit<ContextMenu.Item.Props, keyof Public.ContextMenuItemVariants>>,
      Fields<Upstream.ContextMenu.Item.Props>
    >
  >,
  Assert<
    Equal<
      Pick<ContextMenu.Item.Props, keyof Public.ContextMenuItemVariants>,
      Public.ContextMenuItemVariants
    >
  >,
  Assert<Equal<ContextMenu.Item.Props, Public.ContextMenuItemProps>>,
  Assert<Equal<ContextMenu.Item.State, Upstream.ContextMenu.Item.State>>,
  Assert<
    Equal<
      Fields<Omit<ContextMenu.CheckboxItem.Props, keyof Public.ContextMenuCheckboxItemVariants>>,
      Fields<Upstream.ContextMenu.CheckboxItem.Props>
    >
  >,
  Assert<
    Equal<
      Pick<ContextMenu.CheckboxItem.Props, keyof Public.ContextMenuCheckboxItemVariants>,
      Public.ContextMenuCheckboxItemVariants
    >
  >,
  Assert<Equal<ContextMenu.CheckboxItem.Props, Public.ContextMenuCheckboxItemProps>>,
  Assert<Equal<ContextMenu.CheckboxItem.State, Upstream.ContextMenu.CheckboxItem.State>>,
  Assert<
    Equal<
      ContextMenu.CheckboxItem.ChangeEventReason,
      Upstream.ContextMenu.CheckboxItem.ChangeEventReason
    >
  >,
  Assert<
    Equal<
      ContextMenu.CheckboxItem.ChangeEventDetails,
      Upstream.ContextMenu.CheckboxItem.ChangeEventDetails
    >
  >,
  Assert<
    Equal<
      typeof ContextMenu.CheckboxItemIndicator,
      typeof Upstream.ContextMenu.CheckboxItemIndicator
    >
  >,
  Assert<
    Equal<ContextMenu.CheckboxItemIndicator.Props, Upstream.ContextMenu.CheckboxItemIndicator.Props>
  >,
  Assert<
    Equal<ContextMenu.CheckboxItemIndicator.State, Upstream.ContextMenu.CheckboxItemIndicator.State>
  >,
  Assert<
    Equal<
      Fields<Omit<ContextMenu.LinkItem.Props, keyof Public.ContextMenuItemVariants>>,
      Fields<Upstream.ContextMenu.LinkItem.Props>
    >
  >,
  Assert<
    Equal<
      Pick<ContextMenu.LinkItem.Props, keyof Public.ContextMenuItemVariants>,
      Public.ContextMenuItemVariants
    >
  >,
  Assert<Equal<ContextMenu.LinkItem.Props, Public.ContextMenuLinkItemProps>>,
  Assert<Equal<ContextMenu.LinkItem.State, Upstream.ContextMenu.LinkItem.State>>,
  Assert<Equal<typeof ContextMenu.RadioGroup, typeof Upstream.ContextMenu.RadioGroup>>,
  Assert<Equal<ContextMenu.RadioGroup.Props, Upstream.ContextMenu.RadioGroup.Props>>,
  Assert<Equal<ContextMenu.RadioGroup.State, Upstream.ContextMenu.RadioGroup.State>>,
  Assert<
    Equal<
      ContextMenu.RadioGroup.ChangeEventReason,
      Upstream.ContextMenu.RadioGroup.ChangeEventReason
    >
  >,
  Assert<
    Equal<
      ContextMenu.RadioGroup.ChangeEventDetails,
      Upstream.ContextMenu.RadioGroup.ChangeEventDetails
    >
  >,
  Assert<
    Equal<
      Fields<Omit<ContextMenu.RadioItem.Props, keyof Public.ContextMenuRadioItemVariants>>,
      Fields<Upstream.ContextMenu.RadioItem.Props>
    >
  >,
  Assert<
    Equal<
      Pick<ContextMenu.RadioItem.Props, keyof Public.ContextMenuRadioItemVariants>,
      Public.ContextMenuRadioItemVariants
    >
  >,
  Assert<Equal<ContextMenu.RadioItem.Props, Public.ContextMenuRadioItemProps>>,
  Assert<Equal<ContextMenu.RadioItem.State, Upstream.ContextMenu.RadioItem.State>>,
  Assert<
    Equal<typeof ContextMenu.RadioItemIndicator, typeof Upstream.ContextMenu.RadioItemIndicator>
  >,
  Assert<
    Equal<ContextMenu.RadioItemIndicator.Props, Upstream.ContextMenu.RadioItemIndicator.Props>
  >,
  Assert<
    Equal<ContextMenu.RadioItemIndicator.State, Upstream.ContextMenu.RadioItemIndicator.State>
  >,
  Assert<Equal<typeof ContextMenu.SubmenuRoot, typeof Upstream.ContextMenu.SubmenuRoot>>,
  Assert<Equal<ContextMenu.SubmenuRoot.Props, Upstream.ContextMenu.SubmenuRoot.Props>>,
  Assert<Equal<ContextMenu.SubmenuRoot.State, Upstream.ContextMenu.SubmenuRoot.State>>,
  Assert<
    Equal<
      ContextMenu.SubmenuRoot.ChangeEventReason,
      Upstream.ContextMenu.SubmenuRoot.ChangeEventReason
    >
  >,
  Assert<
    Equal<
      ContextMenu.SubmenuRoot.ChangeEventDetails,
      Upstream.ContextMenu.SubmenuRoot.ChangeEventDetails
    >
  >,
  Assert<
    Equal<
      Fields<
        Omit<ContextMenu.SubmenuTrigger.Props, keyof Public.ContextMenuSubmenuTriggerVariants>
      >,
      Fields<Upstream.ContextMenu.SubmenuTrigger.Props>
    >
  >,
  Assert<
    Equal<
      Pick<ContextMenu.SubmenuTrigger.Props, keyof Public.ContextMenuSubmenuTriggerVariants>,
      Public.ContextMenuSubmenuTriggerVariants
    >
  >,
  Assert<Equal<ContextMenu.SubmenuTrigger.Props, Public.ContextMenuSubmenuTriggerProps>>,
  Assert<Equal<ContextMenu.SubmenuTrigger.State, Upstream.ContextMenu.SubmenuTrigger.State>>,
  Assert<Equal<typeof ContextMenu.Separator, typeof Upstream.ContextMenu.Separator>>,
  Assert<Equal<ContextMenu.Separator.Props, Upstream.ContextMenu.Separator.Props>>,
  Assert<Equal<ContextMenu.Separator.State, Upstream.ContextMenu.Separator.State>>,
  Assert<Equal<Public.ContextMenuArrowProps, Upstream.ContextMenuArrowProps>>,
  Assert<Equal<Public.ContextMenuArrowState, Upstream.ContextMenuArrowState>>,
  Assert<Equal<Public.ContextMenuBackdropProps, Upstream.ContextMenuBackdropProps>>,
  Assert<Equal<Public.ContextMenuBackdropState, Upstream.ContextMenuBackdropState>>,
  Assert<
    Equal<
      Public.ContextMenuCheckboxItemIndicatorProps,
      Upstream.ContextMenuCheckboxItemIndicatorProps
    >
  >,
  Assert<
    Equal<
      Public.ContextMenuCheckboxItemIndicatorState,
      Upstream.ContextMenuCheckboxItemIndicatorState
    >
  >,
  Assert<Equal<Public.ContextMenuCheckboxItemState, Upstream.ContextMenuCheckboxItemState>>,
  Assert<Equal<Public.ContextMenuGroupLabelState, Upstream.ContextMenuGroupLabelState>>,
  Assert<Equal<Public.ContextMenuGroupProps, Upstream.ContextMenuGroupProps>>,
  Assert<Equal<Public.ContextMenuGroupState, Upstream.ContextMenuGroupState>>,
  Assert<Equal<Public.ContextMenuItemState, Upstream.ContextMenuItemState>>,
  Assert<Equal<Public.ContextMenuLinkItemState, Upstream.ContextMenuLinkItemState>>,
  Assert<Equal<Public.ContextMenuPopupProps, Upstream.ContextMenuPopupProps>>,
  Assert<Equal<Public.ContextMenuPopupState, Upstream.ContextMenuPopupState>>,
  Assert<Equal<Public.ContextMenuPortalProps, Upstream.ContextMenuPortalProps>>,
  Assert<Equal<Public.ContextMenuPositionerProps, Upstream.ContextMenuPositionerProps>>,
  Assert<Equal<Public.ContextMenuPositionerState, Upstream.ContextMenuPositionerState>>,
  Assert<Equal<Public.ContextMenuRadioGroupProps, Upstream.ContextMenuRadioGroupProps>>,
  Assert<Equal<Public.ContextMenuRadioGroupState, Upstream.ContextMenuRadioGroupState>>,
  Assert<
    Equal<Public.ContextMenuRadioItemIndicatorProps, Upstream.ContextMenuRadioItemIndicatorProps>
  >,
  Assert<
    Equal<Public.ContextMenuRadioItemIndicatorState, Upstream.ContextMenuRadioItemIndicatorState>
  >,
  Assert<Equal<Public.ContextMenuRadioItemState, Upstream.ContextMenuRadioItemState>>,
  Assert<
    Equal<Public.ContextMenuRootChangeEventDetails, Upstream.ContextMenuRootChangeEventDetails>
  >,
  Assert<Equal<Public.ContextMenuRootChangeEventReason, Upstream.ContextMenuRootChangeEventReason>>,
  Assert<Equal<Public.ContextMenuRootProps, Upstream.ContextMenuRootProps>>,
  Assert<Equal<Public.ContextMenuRootState, Upstream.ContextMenuRootState>>,
  Assert<Equal<Public.ContextMenuSubmenuRootProps, Upstream.ContextMenuSubmenuRootProps>>,
  Assert<Equal<Public.ContextMenuSubmenuRootState, Upstream.ContextMenuSubmenuRootState>>,
  Assert<Equal<Public.ContextMenuSubmenuTriggerState, Upstream.ContextMenuSubmenuTriggerState>>,
  Assert<Equal<Public.ContextMenuTriggerProps, Upstream.ContextMenuTriggerProps>>,
  Assert<Equal<Public.ContextMenuTriggerState, Upstream.ContextMenuTriggerState>>
]

export function ContextMenuContractExample() {
  const trigger = useRef<HTMLDivElement>(null)
  const popup = useRef<HTMLDivElement>(null)
  return (
    <section id="fixture-context-menu">
      <ContextMenu.Root>
        <ContextMenu.Trigger
          ref={trigger}
          tabIndex={0}
          className={(state) =>
            state.open ? 'fixture-context-menu-trigger-open' : 'fixture-context-menu-trigger'
          }
          style={(state) => ({ letterSpacing: state.open ? 2 : 0 })}
        >
          Fixture context menu
        </ContextMenu.Trigger>
        <ContextMenu.Portal className="fixture-context-menu-scope">
          <ContextMenu.Backdrop data-testid="fixture-context-menu-backdrop" />
          <ContextMenu.Positioner
            className="fixture-context-menu-positioner"
            side="bottom"
            align="start"
            sideOffset={8}
          >
            <ContextMenu.Popup
              ref={popup}
              data-testid="fixture-context-menu-popup"
              render={<section />}
              className={(state) => (state.open ? 'fixture-context-menu-popup' : undefined)}
              style={(state) => ({ letterSpacing: state.open ? 1 : 0 })}
            >
              <ContextMenu.Arrow data-testid="fixture-context-menu-arrow" />

              <ContextMenu.Group>
                <ContextMenu.GroupLabel inset className="fixture-context-menu-label">
                  Project
                </ContextMenu.GroupLabel>
                <ContextMenu.Item inset variant="destructive" className="fixture-context-menu-item">
                  Delete fixture project
                </ContextMenu.Item>
                <ContextMenu.LinkItem
                  href="#fixture-context-menu"
                  inset
                  className="fixture-context-menu-link"
                >
                  Fixture link
                </ContextMenu.LinkItem>
                <ContextMenu.CheckboxItem
                  className="fixture-context-menu-check"
                  defaultChecked
                  inset
                >
                  Notifications
                  <ContextMenu.CheckboxItemIndicator className="fixture-context-menu-indicator">
                    ✓
                  </ContextMenu.CheckboxItemIndicator>
                </ContextMenu.CheckboxItem>
              </ContextMenu.Group>
              <ContextMenu.Separator className="fixture-context-menu-separator" />
              <ContextMenu.RadioGroup
                defaultValue={2}
                onValueChange={(value, details) => {
                  // Installed 1.3.0 radio values are intentionally any, not generic.
                  const contract: Assert<
                    Equal<typeof value, Upstream.ContextMenuRadioGroupProps['value']>
                  > = true
                  const reason: ContextMenu.RadioGroup.ChangeEventReason = details.reason
                  void contract
                  void reason
                }}
              >
                <ContextMenu.RadioItem value={2} inset className="fixture-context-menu-radio">
                  Compact
                  <ContextMenu.RadioItemIndicator className="fixture-context-menu-indicator">
                    •
                  </ContextMenu.RadioItemIndicator>
                </ContextMenu.RadioItem>
                <ContextMenu.RadioItem value={3}>
                  Comfortable<ContextMenu.RadioItemIndicator>•</ContextMenu.RadioItemIndicator>
                </ContextMenu.RadioItem>
              </ContextMenu.RadioGroup>
              <ContextMenu.SubmenuRoot>
                <ContextMenu.SubmenuTrigger inset className="fixture-context-menu-subtrigger">
                  Share{' '}
                  <span aria-hidden="true" style={{ marginInlineStart: 'auto' }}>
                    ›
                  </span>
                </ContextMenu.SubmenuTrigger>
                <ContextMenu.Portal>
                  <ContextMenu.Positioner side="inline-end" align="start" sideOffset={4}>
                    <ContextMenu.Popup>
                      <ContextMenu.Item>Email fixture</ContextMenu.Item>
                    </ContextMenu.Popup>
                  </ContextMenu.Positioner>
                </ContextMenu.Portal>
              </ContextMenu.SubmenuRoot>
            </ContextMenu.Popup>
          </ContextMenu.Positioner>
        </ContextMenu.Portal>
      </ContextMenu.Root>
    </section>
  )
}
// Negative consumer examples guard props and parts that are not public, not runtime behavior.
export function ContextMenuRejectedContracts() {
  // @ts-expect-error Root has no whole-menu destructive choice.
  const root = <ContextMenu.Root variant="destructive" />
  // @ts-expect-error Position belongs on Positioner, not Popup.
  const popup = <ContextMenu.Popup sideOffset={4} />
  // @ts-expect-error Items retain only the evidenced style choices.
  const item = <ContextMenu.Item variant="primary" />
  // @ts-expect-error No behavioral Content composition remains.
  const content = <ContextMenu.Content />
  // @ts-expect-error LinkItem does not gain Item's disabled prop.
  const link = <ContextMenu.LinkItem disabled />
  // @ts-expect-error Checked means boolean, not a parallel tri-state abstraction.
  const check = <ContextMenu.CheckboxItem checked="indeterminate" />
  // @ts-expect-error Group labels have alignment, not destructive styling.
  const label = <ContextMenu.GroupLabel variant="destructive" />
  // @ts-expect-error No shortcut element is supplied by the library.
  const shortcut = <ContextMenu.Shortcut />
  // @ts-expect-error ContextMenu is not callable.
  const callable = <ContextMenu />
  // @ts-expect-error Installed ContextMenu has no Viewport.
  const viewport = <ContextMenu.Viewport />
  // @ts-expect-error Installed ContextMenu has no handle factory.
  const handle = ContextMenu.createHandle<number>()
  // @ts-expect-error Root is not generic in installed 1.3.0.
  const generic = <ContextMenu.Root<number> />
  // @ts-expect-error Trigger is div-based, not a Menu button/payload trigger.
  const trigger = <ContextMenu.Trigger nativeButton payload={1} />
  // @ts-expect-error RadioGroup is not generic in installed 1.3.0.
  const radio = <ContextMenu.RadioGroup<number> />
  // @ts-expect-error Modal policy is not a ContextMenu prop.
  const modal = <ContextMenu.Root modal={false} />
  void handle
  return (
    <>
      {root}
      {callable}
      {viewport}
      {generic}
      {trigger}
      {radio}
      {modal}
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
