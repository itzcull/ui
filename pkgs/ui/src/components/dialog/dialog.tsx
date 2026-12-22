import { forwardRef } from 'react'
import { Dialog as DialogPrimitive } from '@base-ui/react/dialog'
import { cn } from '../../utils/cn.ts'
import {
  dialogBackdrop,
  dialogPopup,
  dialogViewport,
  dialogTitle,
  dialogDescription
} from './dialog.css.ts'

export type * from '@base-ui/react/dialog'

export namespace Dialog {
  export const Root = DialogPrimitive.Root
  export namespace Root {
    export type Props<Payload = unknown> = DialogPrimitive.Root.Props<Payload>
    export type State = DialogPrimitive.Root.State
    export type Actions = DialogPrimitive.Root.Actions
    export type ChangeEventReason = DialogPrimitive.Root.ChangeEventReason
    export type ChangeEventDetails = DialogPrimitive.Root.ChangeEventDetails
  }
  export const Portal = DialogPrimitive.Portal
  export namespace Portal {
    export type Props = DialogPrimitive.Portal.Props
    export type State = DialogPrimitive.Portal.State
  }
  export const Trigger = DialogPrimitive.Trigger
  export namespace Trigger {
    export type Props<Payload = unknown> = DialogPrimitive.Trigger.Props<Payload>
    export type State = DialogPrimitive.Trigger.State
  }
  export const Close = DialogPrimitive.Close
  export namespace Close {
    export type Props = DialogPrimitive.Close.Props
    export type State = DialogPrimitive.Close.State
  }
  export const createHandle = DialogPrimitive.createHandle
  export const Handle = DialogPrimitive.Handle
  export type Handle<Payload> = DialogPrimitive.Handle<Payload>

  export const Backdrop: typeof DialogPrimitive.Backdrop = forwardRef<
    HTMLDivElement,
    DialogPrimitive.Backdrop.Props
  >(function Backdrop({ className, ...props }, ref) {
    return (
      <DialogPrimitive.Backdrop
        {...props}
        ref={ref}
        className={
          typeof className === 'function'
            ? (state) => cn(dialogBackdrop(), className(state))
            : cn(dialogBackdrop(), className)
        }
      />
    )
  })
  export namespace Backdrop {
    export type Props = DialogPrimitive.Backdrop.Props
    export type State = DialogPrimitive.Backdrop.State
  }

  export const Popup: typeof DialogPrimitive.Popup = forwardRef<
    HTMLDivElement,
    DialogPrimitive.Popup.Props
  >(function Popup({ className, ...props }, ref) {
    return (
      <DialogPrimitive.Popup
        {...props}
        ref={ref}
        className={
          typeof className === 'function'
            ? (state) => cn(dialogPopup(), className(state))
            : cn(dialogPopup(), className)
        }
      />
    )
  })
  export namespace Popup {
    export type Props = DialogPrimitive.Popup.Props
    export type State = DialogPrimitive.Popup.State
  }

  export const Viewport: typeof DialogPrimitive.Viewport = forwardRef<
    HTMLDivElement,
    DialogPrimitive.Viewport.Props
  >(function Viewport({ className, ...props }, ref) {
    return (
      <DialogPrimitive.Viewport
        {...props}
        ref={ref}
        className={
          typeof className === 'function'
            ? (state) => cn(dialogViewport(), className(state))
            : cn(dialogViewport(), className)
        }
      />
    )
  })
  export namespace Viewport {
    export type Props = DialogPrimitive.Viewport.Props
    export type State = DialogPrimitive.Viewport.State
  }

  export const Title: typeof DialogPrimitive.Title = forwardRef<
    HTMLHeadingElement,
    DialogPrimitive.Title.Props
  >(function Title({ className, ...props }, ref) {
    return (
      <DialogPrimitive.Title
        {...props}
        ref={ref}
        className={
          typeof className === 'function'
            ? (state) => cn(dialogTitle(), className(state))
            : cn(dialogTitle(), className)
        }
      />
    )
  })
  export namespace Title {
    export type Props = DialogPrimitive.Title.Props
    export type State = DialogPrimitive.Title.State
  }

  export const Description: typeof DialogPrimitive.Description = forwardRef<
    HTMLParagraphElement,
    DialogPrimitive.Description.Props
  >(function Description({ className, ...props }, ref) {
    return (
      <DialogPrimitive.Description
        {...props}
        ref={ref}
        className={
          typeof className === 'function'
            ? (state) => cn(dialogDescription(), className(state))
            : cn(dialogDescription(), className)
        }
      />
    )
  })
  export namespace Description {
    export type Props = DialogPrimitive.Description.Props
    export type State = DialogPrimitive.Description.State
  }
}
