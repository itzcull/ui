import { createContext, forwardRef, useContext } from 'react'
import type { RecipeVariants } from '@vanilla-extract/recipes'
import { AlertDialog as AlertDialogPrimitive } from '@base-ui/react/alert-dialog'
import { cn } from '../../utils/cn.ts'
import {
  alertDialogBackdrop,
  alertDialogPopup,
  alertDialogViewport,
  alertDialogTitle,
  alertDialogDescription
} from './alert-dialog.css.ts'

export type * from '@base-ui/react/alert-dialog'

export type AlertDialogVariants = NonNullable<RecipeVariants<typeof alertDialogPopup>>
export interface AlertDialogRootProps<Payload = unknown>
  extends AlertDialogPrimitive.Root.Props<Payload>, AlertDialogVariants {}

// Presentation only: each Root resets the selection, including nested and portaled parts.
const AlertDialogSizeContext = createContext<AlertDialogVariants['size']>(undefined)

export namespace AlertDialog {
  export function Root<Payload>({ size, ...props }: AlertDialogRootProps<Payload>) {
    return (
      <AlertDialogSizeContext.Provider value={size}>
        <AlertDialogPrimitive.Root {...props} />
      </AlertDialogSizeContext.Provider>
    )
  }
  export namespace Root {
    export type Props<Payload = unknown> = AlertDialogRootProps<Payload>
    export type State = AlertDialogPrimitive.Root.State
    export type Actions = AlertDialogPrimitive.Root.Actions
    export type ChangeEventReason = AlertDialogPrimitive.Root.ChangeEventReason
    export type ChangeEventDetails = AlertDialogPrimitive.Root.ChangeEventDetails
  }
  export const Portal = AlertDialogPrimitive.Portal
  export namespace Portal {
    export type Props = AlertDialogPrimitive.Portal.Props
    export type State = AlertDialogPrimitive.Portal.State
  }
  export const Trigger = AlertDialogPrimitive.Trigger
  export namespace Trigger {
    export type Props<Payload = unknown> = AlertDialogPrimitive.Trigger.Props<Payload>
    export type State = AlertDialogPrimitive.Trigger.State
  }
  export const Close = AlertDialogPrimitive.Close
  export namespace Close {
    export type Props = AlertDialogPrimitive.Close.Props
    export type State = AlertDialogPrimitive.Close.State
  }
  export const createHandle = AlertDialogPrimitive.createHandle
  export const Handle = AlertDialogPrimitive.Handle
  export type Handle<Payload> = AlertDialogPrimitive.Handle<Payload>

  export const Backdrop: typeof AlertDialogPrimitive.Backdrop = forwardRef<
    HTMLDivElement,
    AlertDialogPrimitive.Backdrop.Props
  >(function Backdrop({ className, ...props }, ref) {
    return (
      <AlertDialogPrimitive.Backdrop
        {...props}
        ref={ref}
        className={
          typeof className === 'function'
            ? (state) => cn(alertDialogBackdrop(), className(state))
            : cn(alertDialogBackdrop(), className)
        }
      />
    )
  })
  export namespace Backdrop {
    export type Props = AlertDialogPrimitive.Backdrop.Props
    export type State = AlertDialogPrimitive.Backdrop.State
  }

  export const Popup: typeof AlertDialogPrimitive.Popup = forwardRef<
    HTMLDivElement,
    AlertDialogPrimitive.Popup.Props
  >(function Popup({ className, ...props }, ref) {
    const size = useContext(AlertDialogSizeContext)
    return (
      <AlertDialogPrimitive.Popup
        {...props}
        ref={ref}
        className={
          typeof className === 'function'
            ? (state) => cn(alertDialogPopup({ size }), className(state))
            : cn(alertDialogPopup({ size }), className)
        }
      />
    )
  })
  export namespace Popup {
    export type Props = AlertDialogPrimitive.Popup.Props
    export type State = AlertDialogPrimitive.Popup.State
  }

  export const Viewport: typeof AlertDialogPrimitive.Viewport = forwardRef<
    HTMLDivElement,
    AlertDialogPrimitive.Viewport.Props
  >(function Viewport({ className, ...props }, ref) {
    return (
      <AlertDialogPrimitive.Viewport
        {...props}
        ref={ref}
        className={
          typeof className === 'function'
            ? (state) => cn(alertDialogViewport(), className(state))
            : cn(alertDialogViewport(), className)
        }
      />
    )
  })
  export namespace Viewport {
    export type Props = AlertDialogPrimitive.Viewport.Props
    export type State = AlertDialogPrimitive.Viewport.State
  }

  export const Title: typeof AlertDialogPrimitive.Title = forwardRef<
    HTMLHeadingElement,
    AlertDialogPrimitive.Title.Props
  >(function Title({ className, ...props }, ref) {
    return (
      <AlertDialogPrimitive.Title
        {...props}
        ref={ref}
        className={
          typeof className === 'function'
            ? (state) => cn(alertDialogTitle(), className(state))
            : cn(alertDialogTitle(), className)
        }
      />
    )
  })
  export namespace Title {
    export type Props = AlertDialogPrimitive.Title.Props
    export type State = AlertDialogPrimitive.Title.State
  }

  export const Description: typeof AlertDialogPrimitive.Description = forwardRef<
    HTMLParagraphElement,
    AlertDialogPrimitive.Description.Props
  >(function Description({ className, ...props }, ref) {
    return (
      <AlertDialogPrimitive.Description
        {...props}
        ref={ref}
        className={
          typeof className === 'function'
            ? (state) => cn(alertDialogDescription(), className(state))
            : cn(alertDialogDescription(), className)
        }
      />
    )
  })
  export namespace Description {
    export type Props = AlertDialogPrimitive.Description.Props
    export type State = AlertDialogPrimitive.Description.State
  }
}
