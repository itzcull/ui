'use client'

import { forwardRef } from 'react'
import { ContextMenu as ContextMenuPrimitive } from '@base-ui/react/context-menu'
import { cn } from '../../utils/cn.ts'
import {
  contextMenuCheckboxItem,
  contextMenuGroupLabel,
  contextMenuIndicator,
  contextMenuItem,
  contextMenuPopup,
  contextMenuPositioner,
  contextMenuRadioItem,
  contextMenuSeparator,
  contextMenuTrigger,
  contextMenuSubmenuTrigger,
  type ContextMenuCheckboxItemVariants,
  type ContextMenuGroupLabelVariants,
  type ContextMenuItemVariants,
  type ContextMenuRadioItemVariants,
  type ContextMenuSubmenuTriggerVariants
} from './context-menu.css.ts'

export type * from '@base-ui/react/context-menu'
export type {
  ContextMenuCheckboxItemVariants,
  ContextMenuGroupLabelVariants,
  ContextMenuItemVariants,
  ContextMenuRadioItemVariants,
  ContextMenuSubmenuTriggerVariants
} from './context-menu.css.ts'

export interface ContextMenuItemProps
  extends ContextMenuPrimitive.Item.Props, ContextMenuItemVariants {}
export interface ContextMenuLinkItemProps
  extends ContextMenuPrimitive.LinkItem.Props, ContextMenuItemVariants {}
export interface ContextMenuGroupLabelProps
  extends ContextMenuPrimitive.GroupLabel.Props, ContextMenuGroupLabelVariants {}
export interface ContextMenuCheckboxItemProps
  extends ContextMenuPrimitive.CheckboxItem.Props, ContextMenuCheckboxItemVariants {}
export interface ContextMenuRadioItemProps
  extends ContextMenuPrimitive.RadioItem.Props, ContextMenuRadioItemVariants {}
export interface ContextMenuSubmenuTriggerProps
  extends ContextMenuPrimitive.SubmenuTrigger.Props, ContextMenuSubmenuTriggerVariants {}

export namespace ContextMenu {
  export const Arrow = ContextMenuPrimitive.Arrow
  export namespace Arrow {
    export type Props = ContextMenuPrimitive.Arrow.Props
    export type State = ContextMenuPrimitive.Arrow.State
  }

  export const Backdrop = ContextMenuPrimitive.Backdrop
  export namespace Backdrop {
    export type Props = ContextMenuPrimitive.Backdrop.Props
    export type State = ContextMenuPrimitive.Backdrop.State
  }

  export const CheckboxItem = forwardRef<HTMLElement, ContextMenuCheckboxItemProps>(
    function CheckboxItem({ className, inset, ...props }, ref) {
      return (
        <ContextMenuPrimitive.CheckboxItem
          {...props}
          ref={ref}
          className={
            typeof className === 'function'
              ? (state) => cn(contextMenuCheckboxItem({ inset }), className(state))
              : cn(contextMenuCheckboxItem({ inset }), className)
          }
        />
      )
    }
  )
  export namespace CheckboxItem {
    export type Props = ContextMenuCheckboxItemProps
    export type State = ContextMenuPrimitive.CheckboxItem.State
    export type ChangeEventReason = ContextMenuPrimitive.CheckboxItem.ChangeEventReason
    export type ChangeEventDetails = ContextMenuPrimitive.CheckboxItem.ChangeEventDetails
  }

  export const CheckboxItemIndicator: typeof ContextMenuPrimitive.CheckboxItemIndicator =
    forwardRef<HTMLSpanElement, ContextMenuPrimitive.CheckboxItemIndicator.Props>(
      function CheckboxItemIndicator({ className, ...props }, ref) {
        return (
          <ContextMenuPrimitive.CheckboxItemIndicator
            {...props}
            ref={ref}
            className={
              typeof className === 'function'
                ? (state) => cn(contextMenuIndicator(), className(state))
                : cn(contextMenuIndicator(), className)
            }
          />
        )
      }
    )
  export namespace CheckboxItemIndicator {
    export type Props = ContextMenuPrimitive.CheckboxItemIndicator.Props
    export type State = ContextMenuPrimitive.CheckboxItemIndicator.State
  }

  export const Group = ContextMenuPrimitive.Group
  export namespace Group {
    export type Props = ContextMenuPrimitive.Group.Props
    export type State = ContextMenuPrimitive.Group.State
  }

  export const GroupLabel = forwardRef<HTMLDivElement, ContextMenuGroupLabelProps>(
    function GroupLabel({ className, inset, ...props }, ref) {
      return (
        <ContextMenuPrimitive.GroupLabel
          {...props}
          ref={ref}
          className={
            typeof className === 'function'
              ? (state) => cn(contextMenuGroupLabel({ inset }), className(state))
              : cn(contextMenuGroupLabel({ inset }), className)
          }
        />
      )
    }
  )
  export namespace GroupLabel {
    export type Props = ContextMenuGroupLabelProps
    export type State = ContextMenuPrimitive.GroupLabel.State
  }

  export const Item = forwardRef<HTMLElement, ContextMenuItemProps>(function Item(
    { className, inset, variant, ...props },
    ref
  ) {
    return (
      <ContextMenuPrimitive.Item
        {...props}
        ref={ref}
        className={
          typeof className === 'function'
            ? (state) => cn(contextMenuItem({ inset, variant }), className(state))
            : cn(contextMenuItem({ inset, variant }), className)
        }
      />
    )
  })
  export namespace Item {
    export type Props = ContextMenuItemProps
    export type State = ContextMenuPrimitive.Item.State
  }

  export const LinkItem = forwardRef<Element, ContextMenuLinkItemProps>(function LinkItem(
    { className, inset, variant, ...props },
    ref
  ) {
    return (
      <ContextMenuPrimitive.LinkItem
        {...props}
        ref={ref}
        className={
          typeof className === 'function'
            ? (state) => cn(contextMenuItem({ inset, variant }), className(state))
            : cn(contextMenuItem({ inset, variant }), className)
        }
      />
    )
  })
  export namespace LinkItem {
    export type Props = ContextMenuLinkItemProps
    export type State = ContextMenuPrimitive.LinkItem.State
  }

  export const Popup: typeof ContextMenuPrimitive.Popup = forwardRef<
    HTMLDivElement,
    ContextMenuPrimitive.Popup.Props
  >(function Popup({ className, ...props }, ref) {
    return (
      <ContextMenuPrimitive.Popup
        {...props}
        ref={ref}
        className={(state) =>
          cn(
            contextMenuPopup({ nested: state.nested }),
            typeof className === 'function' ? className(state) : className
          )
        }
      />
    )
  })
  export namespace Popup {
    export type Props = ContextMenuPrimitive.Popup.Props
    export type State = ContextMenuPrimitive.Popup.State
  }

  export const Portal = ContextMenuPrimitive.Portal
  export namespace Portal {
    export type Props = ContextMenuPrimitive.Portal.Props
    export type State = ContextMenuPrimitive.Portal.State
  }

  export const Positioner: typeof ContextMenuPrimitive.Positioner = forwardRef<
    HTMLDivElement,
    ContextMenuPrimitive.Positioner.Props
  >(function Positioner({ className, ...props }, ref) {
    return (
      <ContextMenuPrimitive.Positioner
        {...props}
        ref={ref}
        className={
          typeof className === 'function'
            ? (state) => cn(contextMenuPositioner(), className(state))
            : cn(contextMenuPositioner(), className)
        }
      />
    )
  })
  export namespace Positioner {
    export type Props = ContextMenuPrimitive.Positioner.Props
    export type State = ContextMenuPrimitive.Positioner.State
  }

  export const RadioGroup = ContextMenuPrimitive.RadioGroup
  export namespace RadioGroup {
    export type Props = ContextMenuPrimitive.RadioGroup.Props
    export type State = ContextMenuPrimitive.RadioGroup.State
    export type ChangeEventReason = ContextMenuPrimitive.RadioGroup.ChangeEventReason
    export type ChangeEventDetails = ContextMenuPrimitive.RadioGroup.ChangeEventDetails
  }

  export const RadioItem = forwardRef<HTMLElement, ContextMenuRadioItemProps>(function RadioItem(
    { className, inset, ...props },
    ref
  ) {
    return (
      <ContextMenuPrimitive.RadioItem
        {...props}
        ref={ref}
        className={
          typeof className === 'function'
            ? (state) => cn(contextMenuRadioItem({ inset }), className(state))
            : cn(contextMenuRadioItem({ inset }), className)
        }
      />
    )
  })
  export namespace RadioItem {
    export type Props = ContextMenuRadioItemProps
    export type State = ContextMenuPrimitive.RadioItem.State
  }

  export const RadioItemIndicator: typeof ContextMenuPrimitive.RadioItemIndicator = forwardRef<
    HTMLSpanElement,
    ContextMenuPrimitive.RadioItemIndicator.Props
  >(function RadioItemIndicator({ className, ...props }, ref) {
    return (
      <ContextMenuPrimitive.RadioItemIndicator
        {...props}
        ref={ref}
        className={
          typeof className === 'function'
            ? (state) => cn(contextMenuIndicator(), className(state))
            : cn(contextMenuIndicator(), className)
        }
      />
    )
  })
  export namespace RadioItemIndicator {
    export type Props = ContextMenuPrimitive.RadioItemIndicator.Props
    export type State = ContextMenuPrimitive.RadioItemIndicator.State
  }

  export const Root = ContextMenuPrimitive.Root
  export namespace Root {
    export type Props = ContextMenuPrimitive.Root.Props
    export type State = ContextMenuPrimitive.Root.State
    export type ChangeEventReason = ContextMenuPrimitive.Root.ChangeEventReason
    export type ChangeEventDetails = ContextMenuPrimitive.Root.ChangeEventDetails
  }

  export const SubmenuRoot = ContextMenuPrimitive.SubmenuRoot
  export namespace SubmenuRoot {
    export type Props = ContextMenuPrimitive.SubmenuRoot.Props
    export type State = ContextMenuPrimitive.SubmenuRoot.State
    export type ChangeEventReason = ContextMenuPrimitive.SubmenuRoot.ChangeEventReason
    export type ChangeEventDetails = ContextMenuPrimitive.SubmenuRoot.ChangeEventDetails
  }

  export const Trigger: typeof ContextMenuPrimitive.Trigger = forwardRef<
    HTMLDivElement,
    ContextMenuPrimitive.Trigger.Props
  >(function Trigger({ className, ...props }, ref) {
    return (
      <ContextMenuPrimitive.Trigger
        {...props}
        ref={ref}
        className={
          typeof className === 'function'
            ? (state) => cn(contextMenuTrigger(), className(state))
            : cn(contextMenuTrigger(), className)
        }
      />
    )
  })
  export namespace Trigger {
    export type Props = ContextMenuPrimitive.Trigger.Props
    export type State = ContextMenuPrimitive.Trigger.State
  }

  export const Separator: typeof ContextMenuPrimitive.Separator = forwardRef<
    HTMLDivElement,
    ContextMenuPrimitive.Separator.Props
  >(function Separator({ className, ...props }, ref) {
    return (
      <ContextMenuPrimitive.Separator
        {...props}
        ref={ref}
        className={
          typeof className === 'function'
            ? (state) => cn(contextMenuSeparator(), className(state))
            : cn(contextMenuSeparator(), className)
        }
      />
    )
  })
  export namespace Separator {
    export type Props = ContextMenuPrimitive.Separator.Props
    export type State = ContextMenuPrimitive.Separator.State
  }

  export const SubmenuTrigger = forwardRef<HTMLElement, ContextMenuSubmenuTriggerProps>(
    function SubmenuTrigger({ className, inset, ...props }, ref) {
      return (
        <ContextMenuPrimitive.SubmenuTrigger
          {...props}
          ref={ref}
          className={
            typeof className === 'function'
              ? (state) => cn(contextMenuSubmenuTrigger({ inset }), className(state))
              : cn(contextMenuSubmenuTrigger({ inset }), className)
          }
        />
      )
    }
  )
  export namespace SubmenuTrigger {
    export type Props = ContextMenuSubmenuTriggerProps
    export type State = ContextMenuPrimitive.SubmenuTrigger.State
  }
}
