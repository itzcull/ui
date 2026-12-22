import { forwardRef } from 'react'
import { Autocomplete as AutocompletePrimitive } from '@base-ui/react/autocomplete'
import { cn } from '../../utils/cn.ts'
import {
  autocompleteInput,
  autocompleteInputGroup,
  autocompleteIcon,
  autocompleteList,
  autocompletePositioner,
  autocompletePopup,
  autocompleteGroupLabel,
  autocompleteItem,
  autocompleteEmpty,
  autocompleteSeparator
} from './autocomplete.css.ts'

export type * from '@base-ui/react/autocomplete'

export namespace Autocomplete {
  export const Root = AutocompletePrimitive.Root
  export namespace Root {
    export type Props<ItemValue> = AutocompletePrimitive.Root.Props<ItemValue>
    export type State = AutocompletePrimitive.Root.State
    export type Actions = AutocompletePrimitive.Root.Actions
    export type ChangeEventReason = AutocompletePrimitive.Root.ChangeEventReason
    export type ChangeEventDetails = AutocompletePrimitive.Root.ChangeEventDetails
    export type HighlightEventReason = AutocompletePrimitive.Root.HighlightEventReason
    export type HighlightEventDetails = AutocompletePrimitive.Root.HighlightEventDetails
  }
  export const Value = AutocompletePrimitive.Value
  export namespace Value {
    export type Props = AutocompletePrimitive.Value.Props
    export type State = AutocompletePrimitive.Value.State
  }
  export const Trigger = AutocompletePrimitive.Trigger
  export namespace Trigger {
    export type Props = AutocompletePrimitive.Trigger.Props
    export type State = AutocompletePrimitive.Trigger.State
  }
  export const Input: typeof AutocompletePrimitive.Input = forwardRef<
    HTMLInputElement,
    AutocompletePrimitive.Input.Props
  >(function Input({ className, ...props }, ref) {
    return (
      <AutocompletePrimitive.Input
        {...props}
        ref={ref}
        className={
          typeof className === 'function'
            ? (state) => cn(autocompleteInput(), className(state))
            : cn(autocompleteInput(), className)
        }
      />
    )
  })
  export namespace Input {
    export type Props = AutocompletePrimitive.Input.Props
    export type State = AutocompletePrimitive.Input.State
  }
  export const InputGroup: typeof AutocompletePrimitive.InputGroup = function InputGroup({
    className,
    ...props
  }) {
    return (
      <AutocompletePrimitive.InputGroup
        {...props}
        className={
          typeof className === 'function'
            ? (state) => cn(autocompleteInputGroup(), className(state))
            : cn(autocompleteInputGroup(), className)
        }
      />
    )
  }
  export namespace InputGroup {
    export type Props = AutocompletePrimitive.InputGroup.Props
    export type State = AutocompletePrimitive.InputGroup.State
  }
  export const Icon: typeof AutocompletePrimitive.Icon = forwardRef<
    HTMLSpanElement,
    AutocompletePrimitive.Icon.Props
  >(function Icon({ className, ...props }, ref) {
    return (
      <AutocompletePrimitive.Icon
        {...props}
        ref={ref}
        className={
          typeof className === 'function'
            ? (state) => cn(autocompleteIcon(), className(state))
            : cn(autocompleteIcon(), className)
        }
      />
    )
  })
  export namespace Icon {
    export type Props = AutocompletePrimitive.Icon.Props
    export type State = AutocompletePrimitive.Icon.State
  }
  export const Clear = AutocompletePrimitive.Clear
  export namespace Clear {
    export type Props = AutocompletePrimitive.Clear.Props
    export type State = AutocompletePrimitive.Clear.State
  }
  export const List: typeof AutocompletePrimitive.List = forwardRef<
    HTMLDivElement,
    AutocompletePrimitive.List.Props
  >(function List({ className, ...props }, ref) {
    return (
      <AutocompletePrimitive.List
        {...props}
        ref={ref}
        className={
          typeof className === 'function'
            ? (state) => cn(autocompleteList(), className(state))
            : cn(autocompleteList(), className)
        }
      />
    )
  })
  export namespace List {
    export type Props = AutocompletePrimitive.List.Props
    export type State = AutocompletePrimitive.List.State
  }
  export const Status = AutocompletePrimitive.Status
  export namespace Status {
    export type Props = AutocompletePrimitive.Status.Props
    export type State = AutocompletePrimitive.Status.State
  }
  export const Portal = AutocompletePrimitive.Portal
  export namespace Portal {
    export type Props = AutocompletePrimitive.Portal.Props
    export type State = AutocompletePrimitive.Portal.State
  }
  export const Backdrop = AutocompletePrimitive.Backdrop
  export namespace Backdrop {
    export type Props = AutocompletePrimitive.Backdrop.Props
    export type State = AutocompletePrimitive.Backdrop.State
  }
  export const Positioner: typeof AutocompletePrimitive.Positioner = forwardRef<
    HTMLDivElement,
    AutocompletePrimitive.Positioner.Props
  >(function Positioner({ className, ...props }, ref) {
    return (
      <AutocompletePrimitive.Positioner
        {...props}
        ref={ref}
        className={
          typeof className === 'function'
            ? (state) => cn(autocompletePositioner(), className(state))
            : cn(autocompletePositioner(), className)
        }
      />
    )
  })
  export namespace Positioner {
    export type Props = AutocompletePrimitive.Positioner.Props
    export type State = AutocompletePrimitive.Positioner.State
  }
  export const Popup: typeof AutocompletePrimitive.Popup = forwardRef<
    HTMLDivElement,
    AutocompletePrimitive.Popup.Props
  >(function Popup({ className, ...props }, ref) {
    return (
      <AutocompletePrimitive.Popup
        {...props}
        ref={ref}
        className={
          typeof className === 'function'
            ? (state) => cn(autocompletePopup(), className(state))
            : cn(autocompletePopup(), className)
        }
      />
    )
  })
  export namespace Popup {
    export type Props = AutocompletePrimitive.Popup.Props
    export type State = AutocompletePrimitive.Popup.State
  }
  export const Arrow = AutocompletePrimitive.Arrow
  export namespace Arrow {
    export type Props = AutocompletePrimitive.Arrow.Props
    export type State = AutocompletePrimitive.Arrow.State
  }
  export const Group = AutocompletePrimitive.Group
  export namespace Group {
    export type Props = AutocompletePrimitive.Group.Props
    export type State = AutocompletePrimitive.Group.State
  }
  export const GroupLabel: typeof AutocompletePrimitive.GroupLabel = forwardRef<
    HTMLDivElement,
    AutocompletePrimitive.GroupLabel.Props
  >(function GroupLabel({ className, ...props }, ref) {
    return (
      <AutocompletePrimitive.GroupLabel
        {...props}
        ref={ref}
        className={
          typeof className === 'function'
            ? (state) => cn(autocompleteGroupLabel(), className(state))
            : cn(autocompleteGroupLabel(), className)
        }
      />
    )
  })
  export namespace GroupLabel {
    export type Props = AutocompletePrimitive.GroupLabel.Props
    export type State = AutocompletePrimitive.GroupLabel.State
  }
  export const Item: typeof AutocompletePrimitive.Item = function Item({ className, ...props }) {
    return (
      <AutocompletePrimitive.Item
        {...props}
        className={
          typeof className === 'function'
            ? (state) => cn(autocompleteItem(), className(state))
            : cn(autocompleteItem(), className)
        }
      />
    )
  }
  export namespace Item {
    export type Props = AutocompletePrimitive.Item.Props
    export type State = AutocompletePrimitive.Item.State
  }
  export const Row = AutocompletePrimitive.Row
  export namespace Row {
    export type Props = AutocompletePrimitive.Row.Props
    export type State = AutocompletePrimitive.Row.State
  }
  export const Collection = AutocompletePrimitive.Collection
  export namespace Collection {
    export type Props = AutocompletePrimitive.Collection.Props
    export type State = AutocompletePrimitive.Collection.State
  }
  export const Empty: typeof AutocompletePrimitive.Empty = forwardRef<
    HTMLDivElement,
    AutocompletePrimitive.Empty.Props
  >(function Empty({ className, ...props }, ref) {
    return (
      <AutocompletePrimitive.Empty
        {...props}
        ref={ref}
        className={
          typeof className === 'function'
            ? (state) => cn(autocompleteEmpty(), className(state))
            : cn(autocompleteEmpty(), className)
        }
      />
    )
  })
  export namespace Empty {
    export type Props = AutocompletePrimitive.Empty.Props
    export type State = AutocompletePrimitive.Empty.State
  }
  export const Separator: typeof AutocompletePrimitive.Separator = forwardRef<
    HTMLDivElement,
    AutocompletePrimitive.Separator.Props
  >(function Separator({ className, ...props }, ref) {
    return (
      <AutocompletePrimitive.Separator
        {...props}
        ref={ref}
        className={
          typeof className === 'function'
            ? (state) => cn(autocompleteSeparator(), className(state))
            : cn(autocompleteSeparator(), className)
        }
      />
    )
  })
  export namespace Separator {
    export type Props = AutocompletePrimitive.Separator.Props
    export type State = AutocompletePrimitive.Separator.State
  }
  export const useFilter = AutocompletePrimitive.useFilter
  export const useFilteredItems = AutocompletePrimitive.useFilteredItems
}
