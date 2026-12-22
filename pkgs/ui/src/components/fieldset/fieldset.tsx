import { forwardRef } from 'react'
import { Fieldset as FieldsetPrimitive } from '@base-ui/react/fieldset'
import { cn } from '../../utils/cn.ts'
import { fieldsetRoot, fieldsetLegend } from './fieldset.css.ts'

export type * from '@base-ui/react/fieldset'

export namespace Fieldset {
  export const Root: typeof FieldsetPrimitive.Root = forwardRef<
    HTMLElement,
    FieldsetPrimitive.Root.Props
  >(function Root({ className, ...props }, ref) {
    return (
      <FieldsetPrimitive.Root
        {...props}
        ref={ref}
        className={
          typeof className === 'function'
            ? (state) => cn(fieldsetRoot(), className(state))
            : cn(fieldsetRoot(), className)
        }
      />
    )
  })
  export namespace Root {
    export type Props = FieldsetPrimitive.Root.Props
    export type State = FieldsetPrimitive.Root.State
  }

  export const Legend: typeof FieldsetPrimitive.Legend = forwardRef<
    HTMLDivElement,
    FieldsetPrimitive.Legend.Props
  >(function Legend({ className, ...props }, ref) {
    return (
      <FieldsetPrimitive.Legend
        {...props}
        ref={ref}
        className={
          typeof className === 'function'
            ? (state) => cn(fieldsetLegend(), className(state))
            : cn(fieldsetLegend(), className)
        }
      />
    )
  })
  export namespace Legend {
    export type Props = FieldsetPrimitive.Legend.Props
    export type State = FieldsetPrimitive.Legend.State
  }
}
