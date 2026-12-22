import { forwardRef } from 'react'
import { Combobox as ComboboxPrimitive } from '@base-ui/react/combobox'
import { cn } from '../../utils/cn.ts'
import {
  comboboxInput,
  comboboxInputGroup,
  comboboxList,
  comboboxPositioner,
  comboboxPopup,
  comboboxIcon,
  comboboxGroupLabel,
  comboboxItem,
  comboboxItemIndicator,
  comboboxChips,
  comboboxChip,
  comboboxChipRemove,
  comboboxEmpty,
  comboboxSeparator
} from './combobox.css.ts'

export type * from '@base-ui/react/combobox'

export namespace Combobox {
  export const Root = ComboboxPrimitive.Root
  export namespace Root {
    export type Props<
      Value,
      Multiple extends boolean | undefined = false
    > = ComboboxPrimitive.Root.Props<Value, Multiple>
    export type Actions = ComboboxPrimitive.Root.Actions
    export type ChangeEventReason = ComboboxPrimitive.Root.ChangeEventReason
    export type ChangeEventDetails = ComboboxPrimitive.Root.ChangeEventDetails
    export type HighlightEventReason = ComboboxPrimitive.Root.HighlightEventReason
    export type HighlightEventDetails = ComboboxPrimitive.Root.HighlightEventDetails
    export type State = ComboboxPrimitive.Root.State
  }
  export const Label = ComboboxPrimitive.Label
  export namespace Label {
    export type Props = ComboboxPrimitive.Label.Props
    export type State = ComboboxPrimitive.Label.State
  }
  export const Value = ComboboxPrimitive.Value
  export namespace Value {
    export type Props = ComboboxPrimitive.Value.Props
    export type State = ComboboxPrimitive.Value.State
  }
  export const Input: typeof ComboboxPrimitive.Input = forwardRef<
    HTMLInputElement,
    ComboboxPrimitive.Input.Props
  >(function Input({ className, ...props }, ref) {
    return (
      <ComboboxPrimitive.Input
        {...props}
        ref={ref}
        className={
          typeof className === 'function'
            ? (state) => cn(comboboxInput(), className(state))
            : cn(comboboxInput(), className)
        }
      />
    )
  })
  export namespace Input {
    export type Props = ComboboxPrimitive.Input.Props
    export type State = ComboboxPrimitive.Input.State
  }
  export const InputGroup: typeof ComboboxPrimitive.InputGroup = forwardRef<
    HTMLDivElement,
    ComboboxPrimitive.InputGroup.Props
  >(function InputGroup({ className, ...props }, ref) {
    return (
      <ComboboxPrimitive.InputGroup
        {...props}
        ref={ref}
        className={
          typeof className === 'function'
            ? (state) => cn(comboboxInputGroup(), className(state))
            : cn(comboboxInputGroup(), className)
        }
      />
    )
  })
  export namespace InputGroup {
    export type Props = ComboboxPrimitive.InputGroup.Props
    export type State = ComboboxPrimitive.InputGroup.State
  }
  export const Trigger = ComboboxPrimitive.Trigger
  export namespace Trigger {
    export type Props = ComboboxPrimitive.Trigger.Props
    export type State = ComboboxPrimitive.Trigger.State
  }
  export const List: typeof ComboboxPrimitive.List = forwardRef<
    HTMLDivElement,
    ComboboxPrimitive.List.Props
  >(function List({ className, ...props }, ref) {
    return (
      <ComboboxPrimitive.List
        {...props}
        ref={ref}
        className={
          typeof className === 'function'
            ? (state) => cn(comboboxList(), className(state))
            : cn(comboboxList(), className)
        }
      />
    )
  })
  export namespace List {
    export type Props = ComboboxPrimitive.List.Props
    export type State = ComboboxPrimitive.List.State
  }
  export const Status = ComboboxPrimitive.Status
  export namespace Status {
    export type Props = ComboboxPrimitive.Status.Props
    export type State = ComboboxPrimitive.Status.State
  }
  export const Portal = ComboboxPrimitive.Portal
  export namespace Portal {
    export type Props = ComboboxPrimitive.Portal.Props
    export type State = ComboboxPrimitive.Portal.State
  }
  export const Backdrop = ComboboxPrimitive.Backdrop
  export namespace Backdrop {
    export type Props = ComboboxPrimitive.Backdrop.Props
    export type State = ComboboxPrimitive.Backdrop.State
  }
  export const Positioner: typeof ComboboxPrimitive.Positioner = forwardRef<
    HTMLDivElement,
    ComboboxPrimitive.Positioner.Props
  >(function Positioner({ className, ...props }, ref) {
    return (
      <ComboboxPrimitive.Positioner
        {...props}
        ref={ref}
        className={
          typeof className === 'function'
            ? (state) => cn(comboboxPositioner(), className(state))
            : cn(comboboxPositioner(), className)
        }
      />
    )
  })
  export namespace Positioner {
    export type Props = ComboboxPrimitive.Positioner.Props
    export type State = ComboboxPrimitive.Positioner.State
  }
  export const Popup: typeof ComboboxPrimitive.Popup = forwardRef<
    HTMLDivElement,
    ComboboxPrimitive.Popup.Props
  >(function Popup({ className, ...props }, ref) {
    return (
      <ComboboxPrimitive.Popup
        {...props}
        ref={ref}
        className={
          typeof className === 'function'
            ? (state) => cn(comboboxPopup(), className(state))
            : cn(comboboxPopup(), className)
        }
      />
    )
  })
  export namespace Popup {
    export type Props = ComboboxPrimitive.Popup.Props
    export type State = ComboboxPrimitive.Popup.State
  }
  export const Arrow = ComboboxPrimitive.Arrow
  export namespace Arrow {
    export type Props = ComboboxPrimitive.Arrow.Props
    export type State = ComboboxPrimitive.Arrow.State
  }
  export const Icon: typeof ComboboxPrimitive.Icon = forwardRef<
    HTMLSpanElement,
    ComboboxPrimitive.Icon.Props
  >(function Icon({ className, ...props }, ref) {
    return (
      <ComboboxPrimitive.Icon
        {...props}
        ref={ref}
        className={
          typeof className === 'function'
            ? (state) => cn(comboboxIcon(), className(state))
            : cn(comboboxIcon(), className)
        }
      />
    )
  })
  export namespace Icon {
    export type Props = ComboboxPrimitive.Icon.Props
    export type State = ComboboxPrimitive.Icon.State
  }
  export const Group = ComboboxPrimitive.Group
  export namespace Group {
    export type Props = ComboboxPrimitive.Group.Props
    export type State = ComboboxPrimitive.Group.State
  }
  export const GroupLabel: typeof ComboboxPrimitive.GroupLabel = forwardRef<
    HTMLDivElement,
    ComboboxPrimitive.GroupLabel.Props
  >(function GroupLabel({ className, ...props }, ref) {
    return (
      <ComboboxPrimitive.GroupLabel
        {...props}
        ref={ref}
        className={
          typeof className === 'function'
            ? (state) => cn(comboboxGroupLabel(), className(state))
            : cn(comboboxGroupLabel(), className)
        }
      />
    )
  })
  export namespace GroupLabel {
    export type Props = ComboboxPrimitive.GroupLabel.Props
    export type State = ComboboxPrimitive.GroupLabel.State
  }
  export const Item: typeof ComboboxPrimitive.Item = forwardRef<
    HTMLDivElement,
    ComboboxPrimitive.Item.Props
  >(function Item({ className, ...props }, ref) {
    return (
      <ComboboxPrimitive.Item
        {...props}
        ref={ref}
        className={
          typeof className === 'function'
            ? (state) => cn(comboboxItem(), className(state))
            : cn(comboboxItem(), className)
        }
      />
    )
  })
  export namespace Item {
    export type Props = ComboboxPrimitive.Item.Props
    export type State = ComboboxPrimitive.Item.State
  }
  export const ItemIndicator: typeof ComboboxPrimitive.ItemIndicator = forwardRef<
    HTMLSpanElement,
    ComboboxPrimitive.ItemIndicator.Props
  >(function ItemIndicator({ className, ...props }, ref) {
    return (
      <ComboboxPrimitive.ItemIndicator
        {...props}
        ref={ref}
        className={
          typeof className === 'function'
            ? (state) => cn(comboboxItemIndicator(), className(state))
            : cn(comboboxItemIndicator(), className)
        }
      />
    )
  })
  export namespace ItemIndicator {
    export type Props = ComboboxPrimitive.ItemIndicator.Props
    export type State = ComboboxPrimitive.ItemIndicator.State
  }
  export const Chips: typeof ComboboxPrimitive.Chips = forwardRef<
    HTMLDivElement,
    ComboboxPrimitive.Chips.Props
  >(function Chips({ className, ...props }, ref) {
    return (
      <ComboboxPrimitive.Chips
        {...props}
        ref={ref}
        className={
          typeof className === 'function'
            ? (state) => cn(comboboxChips(), className(state))
            : cn(comboboxChips(), className)
        }
      />
    )
  })
  export namespace Chips {
    export type Props = ComboboxPrimitive.Chips.Props
    export type State = ComboboxPrimitive.Chips.State
  }
  export const Chip: typeof ComboboxPrimitive.Chip = forwardRef<
    HTMLDivElement,
    ComboboxPrimitive.Chip.Props
  >(function Chip({ className, ...props }, ref) {
    return (
      <ComboboxPrimitive.Chip
        {...props}
        ref={ref}
        className={
          typeof className === 'function'
            ? (state) => cn(comboboxChip(), className(state))
            : cn(comboboxChip(), className)
        }
      />
    )
  })
  export namespace Chip {
    export type Props = ComboboxPrimitive.Chip.Props
    export type State = ComboboxPrimitive.Chip.State
  }
  export const ChipRemove: typeof ComboboxPrimitive.ChipRemove = forwardRef<
    HTMLButtonElement,
    ComboboxPrimitive.ChipRemove.Props
  >(function ChipRemove({ className, ...props }, ref) {
    return (
      <ComboboxPrimitive.ChipRemove
        {...props}
        ref={ref}
        className={
          typeof className === 'function'
            ? (state) => cn(comboboxChipRemove(), className(state))
            : cn(comboboxChipRemove(), className)
        }
      />
    )
  })
  export namespace ChipRemove {
    export type Props = ComboboxPrimitive.ChipRemove.Props
    export type State = ComboboxPrimitive.ChipRemove.State
  }
  export const Row = ComboboxPrimitive.Row
  export namespace Row {
    export type Props = ComboboxPrimitive.Row.Props
    export type State = ComboboxPrimitive.Row.State
  }
  export const Collection = ComboboxPrimitive.Collection
  export namespace Collection {
    export type Props = ComboboxPrimitive.Collection.Props
    export type State = ComboboxPrimitive.Collection.State
  }
  export const Empty: typeof ComboboxPrimitive.Empty = forwardRef<
    HTMLDivElement,
    ComboboxPrimitive.Empty.Props
  >(function Empty({ className, ...props }, ref) {
    return (
      <ComboboxPrimitive.Empty
        {...props}
        ref={ref}
        className={
          typeof className === 'function'
            ? (state) => cn(comboboxEmpty(), className(state))
            : cn(comboboxEmpty(), className)
        }
      />
    )
  })
  export namespace Empty {
    export type Props = ComboboxPrimitive.Empty.Props
    export type State = ComboboxPrimitive.Empty.State
  }
  export const Clear = ComboboxPrimitive.Clear
  export namespace Clear {
    export type Props = ComboboxPrimitive.Clear.Props
    export type State = ComboboxPrimitive.Clear.State
  }
  export const Separator: typeof ComboboxPrimitive.Separator = forwardRef<
    HTMLDivElement,
    ComboboxPrimitive.Separator.Props
  >(function Separator({ className, ...props }, ref) {
    return (
      <ComboboxPrimitive.Separator
        {...props}
        ref={ref}
        className={
          typeof className === 'function'
            ? (state) => cn(comboboxSeparator(), className(state))
            : cn(comboboxSeparator(), className)
        }
      />
    )
  })
  export namespace Separator {
    export type Props = ComboboxPrimitive.Separator.Props
    export type State = ComboboxPrimitive.Separator.State
  }
  export const useFilter = ComboboxPrimitive.useFilter
  export const useFilteredItems = ComboboxPrimitive.useFilteredItems
}
