import { forwardRef } from 'react'
import type { RecipeVariants } from '@vanilla-extract/recipes'
import { Switch as SwitchPrimitive } from '@base-ui/react/switch'
import { cn } from '../../utils/cn.ts'
import { switchRoot, switchThumb } from './switch.css.ts'

export type * from '@base-ui/react/switch'

export type SwitchVariants = NonNullable<RecipeVariants<typeof switchRoot>>
export interface SwitchRootProps extends SwitchPrimitive.Root.Props, SwitchVariants {}

export namespace Switch {
  export const Root = forwardRef<HTMLElement, SwitchRootProps>(function Root(
    { size, className, ...props },
    ref
  ) {
    return (
      <SwitchPrimitive.Root
        {...props}
        ref={ref}
        className={
          typeof className === 'function'
            ? (state) => cn(switchRoot({ size }), className(state))
            : cn(switchRoot({ size }), className)
        }
      />
    )
  })
  export namespace Root {
    export type Props = SwitchRootProps
    export type State = SwitchPrimitive.Root.State
    export type ChangeEventReason = SwitchPrimitive.Root.ChangeEventReason
    export type ChangeEventDetails = SwitchPrimitive.Root.ChangeEventDetails
  }
  export const Thumb: typeof SwitchPrimitive.Thumb = forwardRef<
    HTMLSpanElement,
    SwitchPrimitive.Thumb.Props
  >(function Thumb({ className, ...props }, ref) {
    return (
      <SwitchPrimitive.Thumb
        {...props}
        ref={ref}
        className={
          typeof className === 'function'
            ? (state) => cn(switchThumb(), className(state))
            : cn(switchThumb(), className)
        }
      />
    )
  })
  export namespace Thumb {
    export type Props = SwitchPrimitive.Thumb.Props
    export type State = SwitchPrimitive.Thumb.State
  }
}
