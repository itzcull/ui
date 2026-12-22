'use client'

import { forwardRef } from 'react'
import { Menu as MenuPrimitive } from '@base-ui/react/menu'
import { cn } from '../../utils/cn.ts'
import {
  menuCheckboxItem,
  menuGroupLabel,
  menuIndicator,
  menuItem,
  menuPopup,
  menuPositioner,
  menuRadioItem,
  menuSeparator,
  menuSubmenuTrigger,
  type MenuCheckboxItemVariants,
  type MenuGroupLabelVariants,
  type MenuItemVariants,
  type MenuRadioItemVariants,
  type MenuSubmenuTriggerVariants
} from './menu.css.ts'

export type * from '@base-ui/react/menu'
export type {
  MenuCheckboxItemVariants,
  MenuGroupLabelVariants,
  MenuItemVariants,
  MenuRadioItemVariants,
  MenuSubmenuTriggerVariants
} from './menu.css.ts'

export interface MenuItemProps extends MenuPrimitive.Item.Props, MenuItemVariants {}
export interface MenuLinkItemProps extends MenuPrimitive.LinkItem.Props, MenuItemVariants {}
export interface MenuGroupLabelProps
  extends MenuPrimitive.GroupLabel.Props, MenuGroupLabelVariants {}
export interface MenuCheckboxItemProps
  extends MenuPrimitive.CheckboxItem.Props, MenuCheckboxItemVariants {}
export interface MenuRadioItemProps extends MenuPrimitive.RadioItem.Props, MenuRadioItemVariants {}
export interface MenuSubmenuTriggerProps
  extends MenuPrimitive.SubmenuTrigger.Props, MenuSubmenuTriggerVariants {}

export namespace Menu {
  export const Arrow = MenuPrimitive.Arrow
  export namespace Arrow {
    export type Props = MenuPrimitive.Arrow.Props
    export type State = MenuPrimitive.Arrow.State
  }

  export const Backdrop = MenuPrimitive.Backdrop
  export namespace Backdrop {
    export type Props = MenuPrimitive.Backdrop.Props
    export type State = MenuPrimitive.Backdrop.State
  }

  export const CheckboxItem = forwardRef<HTMLElement, MenuCheckboxItemProps>(function CheckboxItem(
    { className, inset, ...props },
    ref
  ) {
    return (
      <MenuPrimitive.CheckboxItem
        {...props}
        ref={ref}
        className={
          typeof className === 'function'
            ? (state) => cn(menuCheckboxItem({ inset }), className(state))
            : cn(menuCheckboxItem({ inset }), className)
        }
      />
    )
  })
  export namespace CheckboxItem {
    export type Props = MenuCheckboxItemProps
    export type State = MenuPrimitive.CheckboxItem.State
    export type ChangeEventReason = MenuPrimitive.CheckboxItem.ChangeEventReason
    export type ChangeEventDetails = MenuPrimitive.CheckboxItem.ChangeEventDetails
  }

  export const CheckboxItemIndicator: typeof MenuPrimitive.CheckboxItemIndicator = forwardRef<
    HTMLSpanElement,
    MenuPrimitive.CheckboxItemIndicator.Props
  >(function CheckboxItemIndicator({ className, ...props }, ref) {
    return (
      <MenuPrimitive.CheckboxItemIndicator
        {...props}
        ref={ref}
        className={
          typeof className === 'function'
            ? (state) => cn(menuIndicator(), className(state))
            : cn(menuIndicator(), className)
        }
      />
    )
  })
  export namespace CheckboxItemIndicator {
    export type Props = MenuPrimitive.CheckboxItemIndicator.Props
    export type State = MenuPrimitive.CheckboxItemIndicator.State
  }

  export const Group = MenuPrimitive.Group
  export namespace Group {
    export type Props = MenuPrimitive.Group.Props
    export type State = MenuPrimitive.Group.State
  }

  export const GroupLabel = forwardRef<HTMLDivElement, MenuGroupLabelProps>(function GroupLabel(
    { className, inset, ...props },
    ref
  ) {
    return (
      <MenuPrimitive.GroupLabel
        {...props}
        ref={ref}
        className={
          typeof className === 'function'
            ? (state) => cn(menuGroupLabel({ inset }), className(state))
            : cn(menuGroupLabel({ inset }), className)
        }
      />
    )
  })
  export namespace GroupLabel {
    export type Props = MenuGroupLabelProps
    export type State = MenuPrimitive.GroupLabel.State
  }

  export const Item = forwardRef<HTMLElement, MenuItemProps>(function Item(
    { className, inset, variant, ...props },
    ref
  ) {
    return (
      <MenuPrimitive.Item
        {...props}
        ref={ref}
        className={
          typeof className === 'function'
            ? (state) => cn(menuItem({ inset, variant }), className(state))
            : cn(menuItem({ inset, variant }), className)
        }
      />
    )
  })
  export namespace Item {
    export type Props = MenuItemProps
    export type State = MenuPrimitive.Item.State
  }

  export const LinkItem = forwardRef<Element, MenuLinkItemProps>(function LinkItem(
    { className, inset, variant, ...props },
    ref
  ) {
    return (
      <MenuPrimitive.LinkItem
        {...props}
        ref={ref}
        className={
          typeof className === 'function'
            ? (state) => cn(menuItem({ inset, variant }), className(state))
            : cn(menuItem({ inset, variant }), className)
        }
      />
    )
  })
  export namespace LinkItem {
    export type Props = MenuLinkItemProps
    export type State = MenuPrimitive.LinkItem.State
  }

  export const Popup: typeof MenuPrimitive.Popup = forwardRef<
    HTMLDivElement,
    MenuPrimitive.Popup.Props
  >(function Popup({ className, ...props }, ref) {
    return (
      <MenuPrimitive.Popup
        {...props}
        ref={ref}
        className={(state) =>
          cn(
            menuPopup({ nested: state.nested }),
            typeof className === 'function' ? className(state) : className
          )
        }
      />
    )
  })
  export namespace Popup {
    export type Props = MenuPrimitive.Popup.Props
    export type State = MenuPrimitive.Popup.State
  }

  export const Portal = MenuPrimitive.Portal
  export namespace Portal {
    export type Props = MenuPrimitive.Portal.Props
    export type State = MenuPrimitive.Portal.State
  }

  export const Positioner: typeof MenuPrimitive.Positioner = forwardRef<
    HTMLDivElement,
    MenuPrimitive.Positioner.Props
  >(function Positioner({ className, ...props }, ref) {
    return (
      <MenuPrimitive.Positioner
        {...props}
        ref={ref}
        className={
          typeof className === 'function'
            ? (state) => cn(menuPositioner(), className(state))
            : cn(menuPositioner(), className)
        }
      />
    )
  })
  export namespace Positioner {
    export type Props = MenuPrimitive.Positioner.Props
    export type State = MenuPrimitive.Positioner.State
  }

  export const RadioGroup = MenuPrimitive.RadioGroup
  export namespace RadioGroup {
    export type Props = MenuPrimitive.RadioGroup.Props
    export type State = MenuPrimitive.RadioGroup.State
    export type ChangeEventReason = MenuPrimitive.RadioGroup.ChangeEventReason
    export type ChangeEventDetails = MenuPrimitive.RadioGroup.ChangeEventDetails
  }

  export const RadioItem = forwardRef<HTMLElement, MenuRadioItemProps>(function RadioItem(
    { className, inset, ...props },
    ref
  ) {
    return (
      <MenuPrimitive.RadioItem
        {...props}
        ref={ref}
        className={
          typeof className === 'function'
            ? (state) => cn(menuRadioItem({ inset }), className(state))
            : cn(menuRadioItem({ inset }), className)
        }
      />
    )
  })
  export namespace RadioItem {
    export type Props = MenuRadioItemProps
    export type State = MenuPrimitive.RadioItem.State
  }

  export const RadioItemIndicator: typeof MenuPrimitive.RadioItemIndicator = forwardRef<
    HTMLSpanElement,
    MenuPrimitive.RadioItemIndicator.Props
  >(function RadioItemIndicator({ className, ...props }, ref) {
    return (
      <MenuPrimitive.RadioItemIndicator
        {...props}
        ref={ref}
        className={
          typeof className === 'function'
            ? (state) => cn(menuIndicator(), className(state))
            : cn(menuIndicator(), className)
        }
      />
    )
  })
  export namespace RadioItemIndicator {
    export type Props = MenuPrimitive.RadioItemIndicator.Props
    export type State = MenuPrimitive.RadioItemIndicator.State
  }

  export const Root = MenuPrimitive.Root
  export namespace Root {
    export type Props<Payload = unknown> = MenuPrimitive.Root.Props<Payload>
    export type State = MenuPrimitive.Root.State
    export type ChangeEventReason = MenuPrimitive.Root.ChangeEventReason
    export type ChangeEventDetails = MenuPrimitive.Root.ChangeEventDetails
    export type Actions = MenuPrimitive.Root.Actions
    export type Orientation = MenuPrimitive.Root.Orientation
  }

  export const SubmenuRoot = MenuPrimitive.SubmenuRoot
  export namespace SubmenuRoot {
    export type Props = MenuPrimitive.SubmenuRoot.Props
    export type State = MenuPrimitive.SubmenuRoot.State
    export type ChangeEventReason = MenuPrimitive.SubmenuRoot.ChangeEventReason
    export type ChangeEventDetails = MenuPrimitive.SubmenuRoot.ChangeEventDetails
  }

  export const Trigger = MenuPrimitive.Trigger
  export namespace Trigger {
    export type Props<Payload = unknown> = MenuPrimitive.Trigger.Props<Payload>
    export type State = MenuPrimitive.Trigger.State
  }

  export const Viewport = MenuPrimitive.Viewport
  export namespace Viewport {
    export type Props = MenuPrimitive.Viewport.Props
    export type State = MenuPrimitive.Viewport.State
  }

  export const Separator: typeof MenuPrimitive.Separator = forwardRef<
    HTMLDivElement,
    MenuPrimitive.Separator.Props
  >(function Separator({ className, ...props }, ref) {
    return (
      <MenuPrimitive.Separator
        {...props}
        ref={ref}
        className={
          typeof className === 'function'
            ? (state) => cn(menuSeparator(), className(state))
            : cn(menuSeparator(), className)
        }
      />
    )
  })
  export namespace Separator {
    export type Props = MenuPrimitive.Separator.Props
    export type State = MenuPrimitive.Separator.State
  }

  export const SubmenuTrigger = forwardRef<HTMLElement, MenuSubmenuTriggerProps>(
    function SubmenuTrigger({ className, inset, ...props }, ref) {
      return (
        <MenuPrimitive.SubmenuTrigger
          {...props}
          ref={ref}
          className={
            typeof className === 'function'
              ? (state) => cn(menuSubmenuTrigger({ inset }), className(state))
              : cn(menuSubmenuTrigger({ inset }), className)
          }
        />
      )
    }
  )
  export namespace SubmenuTrigger {
    export type Props = MenuSubmenuTriggerProps
    export type State = MenuPrimitive.SubmenuTrigger.State
  }

  export const createHandle = MenuPrimitive.createHandle
  export const Handle = MenuPrimitive.Handle
  export type Handle<Payload> = MenuPrimitive.Handle<Payload>
}
