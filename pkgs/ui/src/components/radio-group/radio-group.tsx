import { forwardRef } from 'react'
import { RadioGroup as RadioGroupPrimitive } from '@base-ui/react/radio-group'
import { cn } from '../../utils/cn.ts'
import { Radio } from '../radio/radio.tsx'
import { radioGroup, radioGroupDot } from './radio-group.css.ts'

export type * from '@base-ui/react/radio-group'

// forwardRef erases generic inference; the wrapper only merges classes, preserving the callable.
export const RadioGroup = forwardRef<HTMLDivElement, RadioGroupPrimitive.Props>(function RadioGroup(
  { className, ...props },
  ref
) {
  return (
    <RadioGroupPrimitive
      {...props}
      ref={ref}
      data-slot="radio-group"
      className={
        typeof className === 'function'
          ? (state) => cn(radioGroup(), className(state))
          : cn(radioGroup(), className)
      }
    />
  )
}) as typeof RadioGroupPrimitive

export function RadioGroupItem(props: Radio.Root.Props) {
  return (
    <Radio.Root data-slot="radio-group-item" {...props}>
      <Radio.Indicator data-slot="radio-group-indicator">
        <span className={radioGroupDot} />
      </Radio.Indicator>
    </Radio.Root>
  )
}

export namespace RadioGroup {
  export type Props<TValue = RadioGroupPrimitive.Props['value']> = RadioGroupPrimitive.Props<TValue>
  export type State = RadioGroupPrimitive.State
  export type ChangeEventReason = RadioGroupPrimitive.ChangeEventReason
  export type ChangeEventDetails = RadioGroupPrimitive.ChangeEventDetails
}
