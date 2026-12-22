import { forwardRef } from 'react'
import { Separator as SeparatorPrimitive } from '@base-ui/react/separator'

import { separator } from './separator.css.ts'
import { cn } from '../../utils/cn.ts'

export type { SeparatorProps, SeparatorState } from '@base-ui/react/separator'

export const Separator: typeof SeparatorPrimitive = forwardRef<
  HTMLDivElement,
  SeparatorPrimitive.Props
>(function Separator({ className, ...props }, ref) {
  return (
    <SeparatorPrimitive
      {...props}
      ref={ref}
      className={
        typeof className === 'function'
          ? (state) => cn(separator(), className(state))
          : cn(separator(), className)
      }
    />
  )
})

export namespace Separator {
  export type Props = SeparatorPrimitive.Props
  export type State = SeparatorPrimitive.State
}
