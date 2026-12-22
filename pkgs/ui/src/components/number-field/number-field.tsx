import { forwardRef } from 'react'
import { NumberField as NumberFieldPrimitive } from '@base-ui/react/number-field'
import { cn } from '../../utils/cn.ts'
import { numberFieldInput, numberFieldStep } from './number-field.css.ts'

export type * from '@base-ui/react/number-field'

export namespace NumberField {
  export const Root = NumberFieldPrimitive.Root
  export namespace Root {
    export type Props = NumberFieldPrimitive.Root.Props
    export type State = NumberFieldPrimitive.Root.State
    export type ChangeEventReason = NumberFieldPrimitive.Root.ChangeEventReason
    export type ChangeEventDetails = NumberFieldPrimitive.Root.ChangeEventDetails
    export type CommitEventReason = NumberFieldPrimitive.Root.CommitEventReason
    export type CommitEventDetails = NumberFieldPrimitive.Root.CommitEventDetails
  }
  export const Group = NumberFieldPrimitive.Group
  export namespace Group {
    export type Props = NumberFieldPrimitive.Group.Props
    export type State = NumberFieldPrimitive.Group.State
  }
  export const Input: typeof NumberFieldPrimitive.Input = forwardRef<
    HTMLInputElement,
    NumberFieldPrimitive.Input.Props
  >(function Input({ className, ...props }, ref) {
    return (
      <NumberFieldPrimitive.Input
        {...props}
        ref={ref}
        className={
          typeof className === 'function'
            ? (state) => cn(numberFieldInput(), className(state))
            : cn(numberFieldInput(), className)
        }
      />
    )
  })
  export namespace Input {
    export type Props = NumberFieldPrimitive.Input.Props
    export type State = NumberFieldPrimitive.Input.State
  }
  export const Increment: typeof NumberFieldPrimitive.Increment = forwardRef<
    HTMLButtonElement,
    NumberFieldPrimitive.Increment.Props
  >(function Increment({ className, ...props }, ref) {
    return (
      <NumberFieldPrimitive.Increment
        {...props}
        ref={ref}
        className={
          typeof className === 'function'
            ? (state) => cn(numberFieldStep(), className(state))
            : cn(numberFieldStep(), className)
        }
      />
    )
  })
  export namespace Increment {
    export type Props = NumberFieldPrimitive.Increment.Props
    export type State = NumberFieldPrimitive.Increment.State
  }
  export const Decrement: typeof NumberFieldPrimitive.Decrement = forwardRef<
    HTMLButtonElement,
    NumberFieldPrimitive.Decrement.Props
  >(function Decrement({ className, ...props }, ref) {
    return (
      <NumberFieldPrimitive.Decrement
        {...props}
        ref={ref}
        className={
          typeof className === 'function'
            ? (state) => cn(numberFieldStep(), className(state))
            : cn(numberFieldStep(), className)
        }
      />
    )
  })
  export namespace Decrement {
    export type Props = NumberFieldPrimitive.Decrement.Props
    export type State = NumberFieldPrimitive.Decrement.State
  }
  export const ScrubArea = NumberFieldPrimitive.ScrubArea
  export namespace ScrubArea {
    export type Props = NumberFieldPrimitive.ScrubArea.Props
    export type State = NumberFieldPrimitive.ScrubArea.State
  }
  export const ScrubAreaCursor = NumberFieldPrimitive.ScrubAreaCursor
  export namespace ScrubAreaCursor {
    export type Props = NumberFieldPrimitive.ScrubAreaCursor.Props
    export type State = NumberFieldPrimitive.ScrubAreaCursor.State
  }
}
