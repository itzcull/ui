import { forwardRef } from 'react'
import { ToggleGroup as ToggleGroupPrimitive } from '@base-ui/react/toggle-group'
import { cn } from '../../utils/cn.ts'
import { toggleGroup } from './toggle-group.css.ts'

export type * from '@base-ui/react/toggle-group'

// forwardRef erases the installed generic callable; class merging does not change its props.
export const ToggleGroup = forwardRef<HTMLDivElement, ToggleGroupPrimitive.Props>(
  function ToggleGroup({ className, ...props }, ref) {
    return (
      <ToggleGroupPrimitive
        {...props}
        ref={ref}
        className={
          typeof className === 'function'
            ? (state) => cn(toggleGroup(), className(state))
            : cn(toggleGroup(), className)
        }
      />
    )
  }
) as typeof ToggleGroupPrimitive

export namespace ToggleGroup {
  export type Props<Value extends string = string> = ToggleGroupPrimitive.Props<Value>
  export type State = ToggleGroupPrimitive.State
  export type ChangeEventReason = ToggleGroupPrimitive.ChangeEventReason
  export type ChangeEventDetails = ToggleGroupPrimitive.ChangeEventDetails
}
