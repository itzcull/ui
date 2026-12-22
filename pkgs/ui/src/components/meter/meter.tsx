import { forwardRef } from 'react'
import { Meter as MeterPrimitive } from '@base-ui/react/meter'
import { cn } from '../../utils/cn.ts'
import { meterRoot, meterTrack, meterIndicator, meterValue, meterLabel } from './meter.css.ts'

export type * from '@base-ui/react/meter'

export namespace Meter {
  export const Root: typeof MeterPrimitive.Root = forwardRef<
    HTMLDivElement,
    MeterPrimitive.Root.Props
  >(function Root({ className, ...props }, ref) {
    return (
      <MeterPrimitive.Root
        {...props}
        ref={ref}
        className={
          typeof className === 'function'
            ? (state) => cn(meterRoot(), className(state))
            : cn(meterRoot(), className)
        }
      />
    )
  })
  export namespace Root {
    export type Props = MeterPrimitive.Root.Props
    export type State = MeterPrimitive.Root.State
  }

  export const Track: typeof MeterPrimitive.Track = forwardRef<
    HTMLDivElement,
    MeterPrimitive.Track.Props
  >(function Track({ className, ...props }, ref) {
    return (
      <MeterPrimitive.Track
        {...props}
        ref={ref}
        className={
          typeof className === 'function'
            ? (state) => cn(meterTrack(), className(state))
            : cn(meterTrack(), className)
        }
      />
    )
  })
  export namespace Track {
    export type Props = MeterPrimitive.Track.Props
    export type State = MeterPrimitive.Track.State
  }

  export const Indicator: typeof MeterPrimitive.Indicator = forwardRef<
    HTMLDivElement,
    MeterPrimitive.Indicator.Props
  >(function Indicator({ className, ...props }, ref) {
    return (
      <MeterPrimitive.Indicator
        {...props}
        ref={ref}
        className={
          typeof className === 'function'
            ? (state) => cn(meterIndicator(), className(state))
            : cn(meterIndicator(), className)
        }
      />
    )
  })
  export namespace Indicator {
    export type Props = MeterPrimitive.Indicator.Props
    export type State = MeterPrimitive.Indicator.State
  }

  export const Value: typeof MeterPrimitive.Value = forwardRef<
    HTMLSpanElement,
    MeterPrimitive.Value.Props
  >(function Value({ className, ...props }, ref) {
    return (
      <MeterPrimitive.Value
        {...props}
        ref={ref}
        className={
          typeof className === 'function'
            ? (state) => cn(meterValue(), className(state))
            : cn(meterValue(), className)
        }
      />
    )
  })
  export namespace Value {
    export type Props = MeterPrimitive.Value.Props
    export type State = MeterPrimitive.Value.State
  }

  export const Label: typeof MeterPrimitive.Label = forwardRef<
    HTMLSpanElement,
    MeterPrimitive.Label.Props
  >(function Label({ className, ...props }, ref) {
    return (
      <MeterPrimitive.Label
        {...props}
        ref={ref}
        className={
          typeof className === 'function'
            ? (state) => cn(meterLabel(), className(state))
            : cn(meterLabel(), className)
        }
      />
    )
  })
  export namespace Label {
    export type Props = MeterPrimitive.Label.Props
    export type State = MeterPrimitive.Label.State
  }
}
