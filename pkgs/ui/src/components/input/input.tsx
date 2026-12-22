import { forwardRef } from 'react'
import { Input as InputPrimitive } from '@base-ui/react/input'

import { input } from './input.css.ts'
import { cn } from '../../utils/cn.ts'

export type {
  InputProps,
  InputState,
  InputChangeEventReason,
  InputChangeEventDetails
} from '@base-ui/react/input'

export const Input: typeof InputPrimitive = forwardRef<HTMLElement, InputPrimitive.Props>(
  function Input({ className, ...props }, ref) {
    return (
      <InputPrimitive
        {...props}
        ref={ref}
        className={
          typeof className === 'function'
            ? (state) => cn(input(), className(state))
            : cn(input(), className)
        }
      />
    )
  }
)

export namespace Input {
  export type Props = InputPrimitive.Props
  export type State = InputPrimitive.State
  export type ChangeEventReason = InputPrimitive.ChangeEventReason
  export type ChangeEventDetails = InputPrimitive.ChangeEventDetails
}
