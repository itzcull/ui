'use client'

import { forwardRef } from 'react'
import { Tooltip as TooltipPrimitive } from '@base-ui/react/tooltip'
import { cn } from '../../utils/cn.ts'
import { tooltipArrow, tooltipPopup, tooltipPositioner } from './tooltip.css.ts'

export type * from '@base-ui/react/tooltip'

export namespace Tooltip {
  export const Root = TooltipPrimitive.Root
  export namespace Root {
    export type Props<Payload = unknown> = TooltipPrimitive.Root.Props<Payload>
    export type State = TooltipPrimitive.Root.State
    export type Actions = TooltipPrimitive.Root.Actions
    export type ChangeEventReason = TooltipPrimitive.Root.ChangeEventReason
    export type ChangeEventDetails = TooltipPrimitive.Root.ChangeEventDetails
  }
  export const Trigger = TooltipPrimitive.Trigger
  export namespace Trigger {
    export type Props<Payload = unknown> = TooltipPrimitive.Trigger.Props<Payload>
    export type State = TooltipPrimitive.Trigger.State
  }
  export const Portal = TooltipPrimitive.Portal
  export namespace Portal {
    export type Props = TooltipPrimitive.Portal.Props
    export type State = TooltipPrimitive.Portal.State
  }
  export const Provider = TooltipPrimitive.Provider
  export namespace Provider {
    export type Props = TooltipPrimitive.Provider.Props
    export type State = TooltipPrimitive.Provider.State
  }
  export const Viewport = TooltipPrimitive.Viewport
  export namespace Viewport {
    export type Props = TooltipPrimitive.Viewport.Props
    export type State = TooltipPrimitive.Viewport.State
  }
  export const createHandle = TooltipPrimitive.createHandle
  export const Handle = TooltipPrimitive.Handle
  export type Handle<Payload> = TooltipPrimitive.Handle<Payload>

  export const Positioner: typeof TooltipPrimitive.Positioner = forwardRef<
    HTMLDivElement,
    TooltipPrimitive.Positioner.Props
  >(function Positioner({ className, ...props }, ref) {
    return (
      <TooltipPrimitive.Positioner
        {...props}
        ref={ref}
        className={
          typeof className === 'function'
            ? (state) => cn(tooltipPositioner(), className(state))
            : cn(tooltipPositioner(), className)
        }
      />
    )
  })
  export namespace Positioner {
    export type Props = TooltipPrimitive.Positioner.Props
    export type State = TooltipPrimitive.Positioner.State
  }

  export const Popup: typeof TooltipPrimitive.Popup = forwardRef<
    HTMLDivElement,
    TooltipPrimitive.Popup.Props
  >(function Popup({ className, ...props }, ref) {
    return (
      <TooltipPrimitive.Popup
        {...props}
        ref={ref}
        className={
          typeof className === 'function'
            ? (state) => cn(tooltipPopup(), className(state))
            : cn(tooltipPopup(), className)
        }
      />
    )
  })
  export namespace Popup {
    export type Props = TooltipPrimitive.Popup.Props
    export type State = TooltipPrimitive.Popup.State
  }

  export const Arrow: typeof TooltipPrimitive.Arrow = forwardRef<
    HTMLDivElement,
    TooltipPrimitive.Arrow.Props
  >(function Arrow({ className, ...props }, ref) {
    return (
      <TooltipPrimitive.Arrow
        {...props}
        ref={ref}
        className={
          typeof className === 'function'
            ? (state) => cn(tooltipArrow(), className(state))
            : cn(tooltipArrow(), className)
        }
      />
    )
  })
  export namespace Arrow {
    export type Props = TooltipPrimitive.Arrow.Props
    export type State = TooltipPrimitive.Arrow.State
  }
}
