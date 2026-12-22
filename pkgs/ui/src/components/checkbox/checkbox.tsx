import { forwardRef } from 'react'
import { Checkbox as CheckboxPrimitive } from '@base-ui/react/checkbox'
import { cn } from '../../utils/cn.ts'
import { checkboxRoot, checkboxIndicator } from './checkbox.css.ts'

export type * from '@base-ui/react/checkbox'

export namespace Checkbox {
  export const Root: typeof CheckboxPrimitive.Root = forwardRef<
    HTMLElement,
    CheckboxPrimitive.Root.Props
  >(function Root({ className, ...props }, ref) {
    return (
      <CheckboxPrimitive.Root
        {...props}
        ref={ref}
        className={
          typeof className === 'function'
            ? (state) => cn(checkboxRoot(), className(state))
            : cn(checkboxRoot(), className)
        }
      />
    )
  })
  export namespace Root {
    export type Props = CheckboxPrimitive.Root.Props
    export type State = CheckboxPrimitive.Root.State
    export type ChangeEventReason = CheckboxPrimitive.Root.ChangeEventReason
    export type ChangeEventDetails = CheckboxPrimitive.Root.ChangeEventDetails
  }

  export const Indicator: typeof CheckboxPrimitive.Indicator = forwardRef<
    HTMLSpanElement,
    CheckboxPrimitive.Indicator.Props
  >(function Indicator({ className, ...props }, ref) {
    return (
      <CheckboxPrimitive.Indicator
        {...props}
        ref={ref}
        className={
          typeof className === 'function'
            ? (state) => cn(checkboxIndicator(), className(state))
            : cn(checkboxIndicator(), className)
        }
      />
    )
  })
  export namespace Indicator {
    export type Props = CheckboxPrimitive.Indicator.Props
    export type State = CheckboxPrimitive.Indicator.State
  }
}
