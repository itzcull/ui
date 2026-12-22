'use client'

import { forwardRef } from 'react'
import { PreviewCard as PreviewCardPrimitive } from '@base-ui/react/preview-card'
import { cn } from '../../utils/cn.ts'
import { previewCardPopup, previewCardPositioner } from './preview-card.css.ts'

export type * from '@base-ui/react/preview-card'

export namespace PreviewCard {
  export const Root = PreviewCardPrimitive.Root
  export namespace Root {
    export type Props<Payload = unknown> = PreviewCardPrimitive.Root.Props<Payload>
    export type State = PreviewCardPrimitive.Root.State
    export type Actions = PreviewCardPrimitive.Root.Actions
    export type ChangeEventReason = PreviewCardPrimitive.Root.ChangeEventReason
    export type ChangeEventDetails = PreviewCardPrimitive.Root.ChangeEventDetails
  }
  export const Portal = PreviewCardPrimitive.Portal
  export namespace Portal {
    export type Props = PreviewCardPrimitive.Portal.Props
    export type State = PreviewCardPrimitive.Portal.State
  }
  export const Trigger = PreviewCardPrimitive.Trigger
  export namespace Trigger {
    export type Props<Payload = unknown> = PreviewCardPrimitive.Trigger.Props<Payload>
    export type State = PreviewCardPrimitive.Trigger.State
  }
  export const Arrow = PreviewCardPrimitive.Arrow
  export namespace Arrow {
    export type Props = PreviewCardPrimitive.Arrow.Props
    export type State = PreviewCardPrimitive.Arrow.State
  }
  export const Backdrop = PreviewCardPrimitive.Backdrop
  export namespace Backdrop {
    export type Props = PreviewCardPrimitive.Backdrop.Props
    export type State = PreviewCardPrimitive.Backdrop.State
  }
  export const Viewport = PreviewCardPrimitive.Viewport
  export namespace Viewport {
    export type Props = PreviewCardPrimitive.Viewport.Props
    export type State = PreviewCardPrimitive.Viewport.State
  }
  export const createHandle = PreviewCardPrimitive.createHandle
  export const Handle = PreviewCardPrimitive.Handle
  export type Handle<Payload> = PreviewCardPrimitive.Handle<Payload>

  export const Positioner: typeof PreviewCardPrimitive.Positioner = forwardRef<
    HTMLDivElement,
    PreviewCardPrimitive.Positioner.Props
  >(function Positioner({ className, ...props }, ref) {
    return (
      <PreviewCardPrimitive.Positioner
        {...props}
        ref={ref}
        className={
          typeof className === 'function'
            ? (state) => cn(previewCardPositioner(), className(state))
            : cn(previewCardPositioner(), className)
        }
      />
    )
  })
  export namespace Positioner {
    export type Props = PreviewCardPrimitive.Positioner.Props
    export type State = PreviewCardPrimitive.Positioner.State
  }

  export const Popup: typeof PreviewCardPrimitive.Popup = forwardRef<
    HTMLDivElement,
    PreviewCardPrimitive.Popup.Props
  >(function Popup({ className, ...props }, ref) {
    return (
      <PreviewCardPrimitive.Popup
        {...props}
        ref={ref}
        className={
          typeof className === 'function'
            ? (state) => cn(previewCardPopup(), className(state))
            : cn(previewCardPopup(), className)
        }
      />
    )
  })
  export namespace Popup {
    export type Props = PreviewCardPrimitive.Popup.Props
    export type State = PreviewCardPrimitive.Popup.State
  }
}
