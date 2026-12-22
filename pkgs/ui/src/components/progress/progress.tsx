import { forwardRef } from 'react'
import { Progress as ProgressPrimitive } from '@base-ui/react/progress'
import { cn } from '../../utils/cn.ts'
import {
  progressRoot,
  progressTrack,
  progressIndicator,
  progressValue,
  progressLabel
} from './progress.css.ts'

export type * from '@base-ui/react/progress'

export namespace Progress {
  export type Status = ProgressPrimitive.Status

  export const Root: typeof ProgressPrimitive.Root = forwardRef<
    HTMLDivElement,
    ProgressPrimitive.Root.Props
  >(function Root({ className, ...props }, ref) {
    return (
      <ProgressPrimitive.Root
        {...props}
        ref={ref}
        className={
          typeof className === 'function'
            ? (state) => cn(progressRoot(), className(state))
            : cn(progressRoot(), className)
        }
      />
    )
  })
  export namespace Root {
    export type Props = ProgressPrimitive.Root.Props
    export type State = ProgressPrimitive.Root.State
  }

  export const Track: typeof ProgressPrimitive.Track = forwardRef<
    HTMLDivElement,
    ProgressPrimitive.Track.Props
  >(function Track({ className, ...props }, ref) {
    return (
      <ProgressPrimitive.Track
        {...props}
        ref={ref}
        className={
          typeof className === 'function'
            ? (state) => cn(progressTrack(), className(state))
            : cn(progressTrack(), className)
        }
      />
    )
  })
  export namespace Track {
    export type Props = ProgressPrimitive.Track.Props
    export type State = ProgressPrimitive.Track.State
  }

  export const Indicator: typeof ProgressPrimitive.Indicator = forwardRef<
    HTMLDivElement,
    ProgressPrimitive.Indicator.Props
  >(function Indicator({ className, ...props }, ref) {
    return (
      <ProgressPrimitive.Indicator
        {...props}
        ref={ref}
        className={
          typeof className === 'function'
            ? (state) => cn(progressIndicator(), className(state))
            : cn(progressIndicator(), className)
        }
      />
    )
  })
  export namespace Indicator {
    export type Props = ProgressPrimitive.Indicator.Props
    export type State = ProgressPrimitive.Indicator.State
  }

  export const Value: typeof ProgressPrimitive.Value = forwardRef<
    HTMLSpanElement,
    ProgressPrimitive.Value.Props
  >(function Value({ className, ...props }, ref) {
    return (
      <ProgressPrimitive.Value
        {...props}
        ref={ref}
        className={
          typeof className === 'function'
            ? (state) => cn(progressValue(), className(state))
            : cn(progressValue(), className)
        }
      />
    )
  })
  export namespace Value {
    export type Props = ProgressPrimitive.Value.Props
    export type State = ProgressPrimitive.Value.State
  }

  export const Label: typeof ProgressPrimitive.Label = forwardRef<
    HTMLSpanElement,
    ProgressPrimitive.Label.Props
  >(function Label({ className, ...props }, ref) {
    return (
      <ProgressPrimitive.Label
        {...props}
        ref={ref}
        className={
          typeof className === 'function'
            ? (state) => cn(progressLabel(), className(state))
            : cn(progressLabel(), className)
        }
      />
    )
  })
  export namespace Label {
    export type Props = ProgressPrimitive.Label.Props
    export type State = ProgressPrimitive.Label.State
  }
}
