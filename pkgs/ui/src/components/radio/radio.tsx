import { forwardRef } from 'react'
import { Radio as RadioPrimitive } from '@base-ui/react/radio'
import { cn } from '../../utils/cn.ts'
import { radioRoot, radioIndicator } from './radio.css.ts'

export type * from '@base-ui/react/radio'

export namespace Radio {
  export const Root: typeof RadioPrimitive.Root = function Root<Value>({
    className,
    ...props
  }: RadioPrimitive.Root.Props<Value>) {
    return (
      <RadioPrimitive.Root
        {...props}
        className={
          typeof className === 'function'
            ? (state) => cn(radioRoot(), className(state))
            : cn(radioRoot(), className)
        }
      />
    )
  }
  export namespace Root {
    // Inherit the installed default value type without redefining its intentional permissiveness.
    export type Props<TValue = RadioPrimitive.Root.Props['value']> =
      RadioPrimitive.Root.Props<TValue>
    export type State = RadioPrimitive.Root.State
  }

  export const Indicator: typeof RadioPrimitive.Indicator = forwardRef<
    HTMLSpanElement,
    RadioPrimitive.Indicator.Props
  >(function Indicator({ className, ...props }, ref) {
    return (
      <RadioPrimitive.Indicator
        {...props}
        ref={ref}
        className={
          typeof className === 'function'
            ? (state) => cn(radioIndicator(), className(state))
            : cn(radioIndicator(), className)
        }
      />
    )
  })
  export namespace Indicator {
    export type Props = RadioPrimitive.Indicator.Props
    export type State = RadioPrimitive.Indicator.State
  }
}
