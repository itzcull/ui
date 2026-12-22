import { forwardRef } from 'react'
import type { RecipeVariants } from '@vanilla-extract/recipes'
import { Select as SelectPrimitive } from '@base-ui/react/select'
import { cn } from '../../utils/cn.ts'
import {
  selectTrigger,
  selectValue,
  selectIcon,
  selectPositioner,
  selectPopup,
  selectGroup,
  selectGroupLabel,
  selectItem,
  selectItemText,
  selectItemIndicator,
  selectSeparator,
  selectScrollUpArrow,
  selectScrollDownArrow
} from './select.css.ts'

export type * from '@base-ui/react/select'
export type SelectTriggerVariants = NonNullable<RecipeVariants<typeof selectTrigger>>
export interface SelectTriggerProps extends SelectPrimitive.Trigger.Props, SelectTriggerVariants {}

export namespace Select {
  export const Root = SelectPrimitive.Root
  export namespace Root {
    export type Props<
      Value,
      Multiple extends boolean | undefined = false
    > = SelectPrimitive.Root.Props<Value, Multiple>
    export type State = SelectPrimitive.Root.State
    export type Actions = SelectPrimitive.Root.Actions
    export type ChangeEventReason = SelectPrimitive.Root.ChangeEventReason
    export type ChangeEventDetails = SelectPrimitive.Root.ChangeEventDetails
  }
  export const Label = SelectPrimitive.Label
  export namespace Label {
    export type Props = SelectPrimitive.Label.Props
    export type State = SelectPrimitive.Label.State
  }
  export const Trigger = forwardRef<HTMLButtonElement, SelectTriggerProps>(function Trigger(
    { className, size, ...props },
    ref
  ) {
    return (
      <SelectPrimitive.Trigger
        {...props}
        ref={ref}
        className={
          typeof className === 'function'
            ? (state) => cn(selectTrigger({ size }), className(state))
            : cn(selectTrigger({ size }), className)
        }
      />
    )
  })
  export namespace Trigger {
    export type Props = SelectTriggerProps
    export type State = SelectPrimitive.Trigger.State
  }
  export const Value: typeof SelectPrimitive.Value = forwardRef<
    HTMLSpanElement,
    SelectPrimitive.Value.Props
  >(function Value({ className, ...props }, ref) {
    return (
      <SelectPrimitive.Value
        {...props}
        ref={ref}
        className={
          typeof className === 'function'
            ? (state) => cn(selectValue(), className(state))
            : cn(selectValue(), className)
        }
      />
    )
  })
  export namespace Value {
    export type Props = SelectPrimitive.Value.Props
    export type State = SelectPrimitive.Value.State
  }
  export const Icon: typeof SelectPrimitive.Icon = forwardRef<
    HTMLSpanElement,
    SelectPrimitive.Icon.Props
  >(function Icon({ className, ...props }, ref) {
    return (
      <SelectPrimitive.Icon
        {...props}
        ref={ref}
        className={
          typeof className === 'function'
            ? (state) => cn(selectIcon(), className(state))
            : cn(selectIcon(), className)
        }
      />
    )
  })
  export namespace Icon {
    export type Props = SelectPrimitive.Icon.Props
    export type State = SelectPrimitive.Icon.State
  }
  export const Portal = SelectPrimitive.Portal
  export namespace Portal {
    export type Props = SelectPrimitive.Portal.Props
    export type State = SelectPrimitive.Portal.State
  }
  export const Backdrop = SelectPrimitive.Backdrop
  export namespace Backdrop {
    export type Props = SelectPrimitive.Backdrop.Props
    export type State = SelectPrimitive.Backdrop.State
  }
  export const Positioner: typeof SelectPrimitive.Positioner = forwardRef<
    HTMLDivElement,
    SelectPrimitive.Positioner.Props
  >(function Positioner({ className, ...props }, ref) {
    return (
      <SelectPrimitive.Positioner
        {...props}
        ref={ref}
        className={
          typeof className === 'function'
            ? (state) => cn(selectPositioner(), className(state))
            : cn(selectPositioner(), className)
        }
      />
    )
  })
  export namespace Positioner {
    export type Props = SelectPrimitive.Positioner.Props
    export type State = SelectPrimitive.Positioner.State
  }
  export const Popup: typeof SelectPrimitive.Popup = forwardRef<
    HTMLDivElement,
    SelectPrimitive.Popup.Props
  >(function Popup({ className, ...props }, ref) {
    return (
      <SelectPrimitive.Popup
        {...props}
        ref={ref}
        className={
          typeof className === 'function'
            ? (state) => cn(selectPopup(), className(state))
            : cn(selectPopup(), className)
        }
      />
    )
  })
  export namespace Popup {
    export type Props = SelectPrimitive.Popup.Props
    export type State = SelectPrimitive.Popup.State
  }
  export const List = SelectPrimitive.List
  export namespace List {
    export type Props = SelectPrimitive.List.Props
    export type State = SelectPrimitive.List.State
  }
  export const Item: typeof SelectPrimitive.Item = forwardRef<
    HTMLElement,
    SelectPrimitive.Item.Props
  >(function Item({ className, ...props }, ref) {
    return (
      <SelectPrimitive.Item
        {...props}
        ref={ref}
        className={
          typeof className === 'function'
            ? (state) => cn(selectItem(), className(state))
            : cn(selectItem(), className)
        }
      />
    )
  })
  export namespace Item {
    export type Props = SelectPrimitive.Item.Props
    export type State = SelectPrimitive.Item.State
  }
  export const ItemText: typeof SelectPrimitive.ItemText = forwardRef<
    HTMLDivElement,
    SelectPrimitive.ItemText.Props
  >(function ItemText({ className, ...props }, ref) {
    return (
      <SelectPrimitive.ItemText
        {...props}
        ref={ref}
        className={
          typeof className === 'function'
            ? (state) => cn(selectItemText(), className(state))
            : cn(selectItemText(), className)
        }
      />
    )
  })
  export namespace ItemText {
    export type Props = SelectPrimitive.ItemText.Props
    export type State = SelectPrimitive.ItemText.State
  }
  export const ItemIndicator: typeof SelectPrimitive.ItemIndicator = forwardRef<
    HTMLSpanElement,
    SelectPrimitive.ItemIndicator.Props
  >(function ItemIndicator({ className, ...props }, ref) {
    return (
      <SelectPrimitive.ItemIndicator
        {...props}
        ref={ref}
        className={
          typeof className === 'function'
            ? (state) => cn(selectItemIndicator(), className(state))
            : cn(selectItemIndicator(), className)
        }
      />
    )
  })
  export namespace ItemIndicator {
    export type Props = SelectPrimitive.ItemIndicator.Props
    export type State = SelectPrimitive.ItemIndicator.State
  }
  export const Arrow = SelectPrimitive.Arrow
  export namespace Arrow {
    export type Props = SelectPrimitive.Arrow.Props
    export type State = SelectPrimitive.Arrow.State
  }
  export const ScrollUpArrow: typeof SelectPrimitive.ScrollUpArrow = forwardRef<
    HTMLDivElement,
    SelectPrimitive.ScrollUpArrow.Props
  >(function ScrollUpArrow({ className, ...props }, ref) {
    return (
      <SelectPrimitive.ScrollUpArrow
        {...props}
        ref={ref}
        className={
          typeof className === 'function'
            ? (state) => cn(selectScrollUpArrow(), className(state))
            : cn(selectScrollUpArrow(), className)
        }
      />
    )
  })
  export namespace ScrollUpArrow {
    export type Props = SelectPrimitive.ScrollUpArrow.Props
    export type State = SelectPrimitive.ScrollUpArrow.State
  }
  export const ScrollDownArrow: typeof SelectPrimitive.ScrollDownArrow = forwardRef<
    HTMLDivElement,
    SelectPrimitive.ScrollDownArrow.Props
  >(function ScrollDownArrow({ className, ...props }, ref) {
    return (
      <SelectPrimitive.ScrollDownArrow
        {...props}
        ref={ref}
        className={
          typeof className === 'function'
            ? (state) => cn(selectScrollDownArrow(), className(state))
            : cn(selectScrollDownArrow(), className)
        }
      />
    )
  })
  export namespace ScrollDownArrow {
    export type Props = SelectPrimitive.ScrollDownArrow.Props
    export type State = SelectPrimitive.ScrollDownArrow.State
  }
  export const Group: typeof SelectPrimitive.Group = forwardRef<
    HTMLDivElement,
    SelectPrimitive.Group.Props
  >(function Group({ className, ...props }, ref) {
    return (
      <SelectPrimitive.Group
        {...props}
        ref={ref}
        className={
          typeof className === 'function'
            ? (state) => cn(selectGroup(), className(state))
            : cn(selectGroup(), className)
        }
      />
    )
  })
  export namespace Group {
    export type Props = SelectPrimitive.Group.Props
    export type State = SelectPrimitive.Group.State
  }
  export const GroupLabel: typeof SelectPrimitive.GroupLabel = forwardRef<
    HTMLDivElement,
    SelectPrimitive.GroupLabel.Props
  >(function GroupLabel({ className, ...props }, ref) {
    return (
      <SelectPrimitive.GroupLabel
        {...props}
        ref={ref}
        className={
          typeof className === 'function'
            ? (state) => cn(selectGroupLabel(), className(state))
            : cn(selectGroupLabel(), className)
        }
      />
    )
  })
  export namespace GroupLabel {
    export type Props = SelectPrimitive.GroupLabel.Props
    export type State = SelectPrimitive.GroupLabel.State
  }
  export const Separator: typeof SelectPrimitive.Separator = forwardRef<
    HTMLDivElement,
    SelectPrimitive.Separator.Props
  >(function Separator({ className, ...props }, ref) {
    return (
      <SelectPrimitive.Separator
        {...props}
        ref={ref}
        className={
          typeof className === 'function'
            ? (state) => cn(selectSeparator(), className(state))
            : cn(selectSeparator(), className)
        }
      />
    )
  })
  export namespace Separator {
    export type Props = SelectPrimitive.Separator.Props
    export type State = SelectPrimitive.Separator.State
  }
}
