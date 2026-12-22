import { forwardRef } from 'react'
import { CheckboxGroup as CheckboxGroupPrimitive } from '@base-ui/react/checkbox-group'
import { cn } from '../../utils/cn.ts'
import { checkboxGroup } from './checkbox-group.css.ts'

export type * from '@base-ui/react/checkbox-group'

export const CheckboxGroup: typeof CheckboxGroupPrimitive = forwardRef<
  HTMLDivElement,
  CheckboxGroupPrimitive.Props
>(function CheckboxGroup({ className, ...props }, ref) {
  return (
    <CheckboxGroupPrimitive
      {...props}
      ref={ref}
      className={
        typeof className === 'function'
          ? (state) => cn(checkboxGroup(), className(state))
          : cn(checkboxGroup(), className)
      }
    />
  )
})

export namespace CheckboxGroup {
  export type Props = CheckboxGroupPrimitive.Props
  export type State = CheckboxGroupPrimitive.State
  export type ChangeEventReason = CheckboxGroupPrimitive.ChangeEventReason
  export type ChangeEventDetails = CheckboxGroupPrimitive.ChangeEventDetails
}
