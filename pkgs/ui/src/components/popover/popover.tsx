'use client'

import { forwardRef } from 'react'
import { Popover as PopoverPrimitive } from '@base-ui/react/popover'
import { cn } from '../../utils/cn.ts'
import { popoverPositioner, popoverPopup, popoverTitle, popoverDescription } from './popover.css.ts'

export type * from '@base-ui/react/popover'

export namespace Popover {
  export const Root = PopoverPrimitive.Root
  export namespace Root {
    export type Props<Payload = unknown> = PopoverPrimitive.Root.Props<Payload>
    export type State = PopoverPrimitive.Root.State
    export type Actions = PopoverPrimitive.Root.Actions
    export type ChangeEventReason = PopoverPrimitive.Root.ChangeEventReason
    export type ChangeEventDetails = PopoverPrimitive.Root.ChangeEventDetails
  }
  export const Trigger = PopoverPrimitive.Trigger
  export namespace Trigger {
    export type Props<Payload = unknown> = PopoverPrimitive.Trigger.Props<Payload>
    export type State = PopoverPrimitive.Trigger.State
  }
  export const Portal = PopoverPrimitive.Portal
  export namespace Portal {
    export type Props = PopoverPrimitive.Portal.Props
    export type State = PopoverPrimitive.Portal.State
  }
  export const Arrow = PopoverPrimitive.Arrow
  export namespace Arrow {
    export type Props = PopoverPrimitive.Arrow.Props
    export type State = PopoverPrimitive.Arrow.State
  }
  export const Backdrop = PopoverPrimitive.Backdrop
  export namespace Backdrop {
    export type Props = PopoverPrimitive.Backdrop.Props
    export type State = PopoverPrimitive.Backdrop.State
  }
  export const Close = PopoverPrimitive.Close
  export namespace Close {
    export type Props = PopoverPrimitive.Close.Props
    export type State = PopoverPrimitive.Close.State
  }
  export const Viewport = PopoverPrimitive.Viewport
  export namespace Viewport {
    export type Props = PopoverPrimitive.Viewport.Props
    export type State = PopoverPrimitive.Viewport.State
  }
  export const createHandle = PopoverPrimitive.createHandle
  export const Handle = PopoverPrimitive.Handle
  export type Handle<Payload> = PopoverPrimitive.Handle<Payload>

  export const Positioner: typeof PopoverPrimitive.Positioner = forwardRef<
    HTMLDivElement,
    PopoverPrimitive.Positioner.Props
  >(function Positioner({ className, ...props }, ref) {
    return (
      <PopoverPrimitive.Positioner
        {...props}
        ref={ref}
        className={
          typeof className === 'function'
            ? (state) => cn(popoverPositioner(), className(state))
            : cn(popoverPositioner(), className)
        }
      />
    )
  })
  export namespace Positioner {
    export type Props = PopoverPrimitive.Positioner.Props
    export type State = PopoverPrimitive.Positioner.State
  }

  export const Popup: typeof PopoverPrimitive.Popup = forwardRef<
    HTMLDivElement,
    PopoverPrimitive.Popup.Props
  >(function Popup({ className, ...props }, ref) {
    return (
      <PopoverPrimitive.Popup
        {...props}
        ref={ref}
        className={
          typeof className === 'function'
            ? (state) => cn(popoverPopup(), className(state))
            : cn(popoverPopup(), className)
        }
      />
    )
  })
  export namespace Popup {
    export type Props = PopoverPrimitive.Popup.Props
    export type State = PopoverPrimitive.Popup.State
  }

  export const Title: typeof PopoverPrimitive.Title = forwardRef<
    HTMLHeadingElement,
    PopoverPrimitive.Title.Props
  >(function Title({ className, ...props }, ref) {
    return (
      <PopoverPrimitive.Title
        {...props}
        ref={ref}
        className={
          typeof className === 'function'
            ? (state) => cn(popoverTitle(), className(state))
            : cn(popoverTitle(), className)
        }
      />
    )
  })
  export namespace Title {
    export type Props = PopoverPrimitive.Title.Props
    export type State = PopoverPrimitive.Title.State
  }

  export const Description: typeof PopoverPrimitive.Description = forwardRef<
    HTMLParagraphElement,
    PopoverPrimitive.Description.Props
  >(function Description({ className, ...props }, ref) {
    return (
      <PopoverPrimitive.Description
        {...props}
        ref={ref}
        className={
          typeof className === 'function'
            ? (state) => cn(popoverDescription(), className(state))
            : cn(popoverDescription(), className)
        }
      />
    )
  })
  export namespace Description {
    export type Props = PopoverPrimitive.Description.Props
    export type State = PopoverPrimitive.Description.State
  }
}
