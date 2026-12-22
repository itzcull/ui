import { forwardRef, type RefAttributes, type JSX } from 'react'
import { Toggle as TogglePrimitive } from '@base-ui/react/toggle'
import type { RecipeVariants } from '@vanilla-extract/recipes'
import { cn } from '../../utils/cn.ts'
import { toggle } from './toggle.css.ts'

export type {
  ToggleState,
  ToggleChangeEventReason,
  ToggleChangeEventDetails
} from '@base-ui/react/toggle'
export type ToggleVariants = NonNullable<RecipeVariants<typeof toggle>>
export interface ToggleProps<Value extends string>
  extends TogglePrimitive.Props<Value>, ToggleVariants {}

// forwardRef cannot retain the installed generic callable; only presentation props are added.
export const Toggle = forwardRef<HTMLButtonElement, ToggleProps<string>>(function Toggle(
  { className, variant, size, ...props },
  ref
) {
  return (
    <TogglePrimitive
      {...props}
      ref={ref}
      className={
        typeof className === 'function'
          ? (state) => cn(toggle({ variant, size }), className(state))
          : cn(toggle({ variant, size }), className)
      }
    />
  )
}) as <Value extends string>(
  props: ToggleProps<Value> & RefAttributes<HTMLButtonElement>
) => JSX.Element

export namespace Toggle {
  export type Props<TValue extends string = string> = ToggleProps<TValue>
  export type State = TogglePrimitive.State
  export type ChangeEventReason = TogglePrimitive.ChangeEventReason
  export type ChangeEventDetails = TogglePrimitive.ChangeEventDetails
}
