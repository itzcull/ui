import { forwardRef, type Ref } from 'react'
import { Slider as SliderPrimitive } from '@base-ui/react/slider'
import { cn } from '../../utils/cn.ts'
import { sliderRoot, sliderControl, sliderTrack, sliderIndicator, sliderThumb } from './slider.css.ts'

export type * from '@base-ui/react/slider'

export namespace Slider {
  export function Root<Value extends number | readonly number[]>({
    className,
    ...props
  }: SliderPrimitive.Root.Props<Value> & { ref?: Ref<HTMLDivElement> | undefined }) {
    return (
      <SliderPrimitive.Root
        {...props}
        className={
          typeof className === 'function'
            ? (state) => cn(sliderRoot(), className(state))
            : cn(sliderRoot(), className)
        }
      />
    )
  }
  export namespace Root {
    export type Props<Value extends number | readonly number[] = number | readonly number[]> =
      SliderPrimitive.Root.Props<Value>
    export type State = SliderPrimitive.Root.State
    export type ChangeEventReason = SliderPrimitive.Root.ChangeEventReason
    export type ChangeEventDetails = SliderPrimitive.Root.ChangeEventDetails
    export type CommitEventReason = SliderPrimitive.Root.CommitEventReason
    export type CommitEventDetails = SliderPrimitive.Root.CommitEventDetails
  }

  export const Label = SliderPrimitive.Label
  export namespace Label {
    export type Props = SliderPrimitive.Label.Props
    export type State = SliderPrimitive.Label.State
  }
  export const Value = SliderPrimitive.Value
  export namespace Value {
    export type Props = SliderPrimitive.Value.Props
    export type State = SliderPrimitive.Value.State
  }

  export const Control: typeof SliderPrimitive.Control = forwardRef<
    HTMLDivElement,
    SliderPrimitive.Control.Props
  >(function Control({ className, ...props }, ref) {
    return (
      <SliderPrimitive.Control
        {...props}
        ref={ref}
        className={
          typeof className === 'function'
            ? (state) => cn(sliderControl(), className(state))
            : cn(sliderControl(), className)
        }
      />
    )
  })
  export namespace Control {
    export type Props = SliderPrimitive.Control.Props
    export type State = SliderPrimitive.Control.State
  }

  export const Track: typeof SliderPrimitive.Track = forwardRef<
    HTMLDivElement,
    SliderPrimitive.Track.Props
  >(function Track({ className, ...props }, ref) {
    return (
      <SliderPrimitive.Track
        {...props}
        ref={ref}
        className={
          typeof className === 'function'
            ? (state) => cn(sliderTrack(), className(state))
            : cn(sliderTrack(), className)
        }
      />
    )
  })
  export namespace Track {
    export type Props = SliderPrimitive.Track.Props
    export type State = SliderPrimitive.Track.State
  }

  export const Indicator: typeof SliderPrimitive.Indicator = forwardRef<
    HTMLDivElement,
    SliderPrimitive.Indicator.Props
  >(function Indicator({ className, ...props }, ref) {
    return (
      <SliderPrimitive.Indicator
        {...props}
        ref={ref}
        className={
          typeof className === 'function'
            ? (state) => cn(sliderIndicator(), className(state))
            : cn(sliderIndicator(), className)
        }
      />
    )
  })
  export namespace Indicator {
    export type Props = SliderPrimitive.Indicator.Props
    export type State = SliderPrimitive.Indicator.State
  }

  export const Thumb: typeof SliderPrimitive.Thumb = forwardRef<
    HTMLDivElement,
    SliderPrimitive.Thumb.Props
  >(function Thumb({ className, ...props }, ref) {
    return (
      <SliderPrimitive.Thumb
        {...props}
        ref={ref}
        className={
          typeof className === 'function'
            ? (state) => cn(sliderThumb(), className(state))
            : cn(sliderThumb(), className)
        }
      />
    )
  })
  export namespace Thumb {
    export type Props = SliderPrimitive.Thumb.Props
    export type State = SliderPrimitive.Thumb.State
  }
}
