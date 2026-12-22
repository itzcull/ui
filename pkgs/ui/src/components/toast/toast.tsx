import { forwardRef } from 'react'
import { Toast as ToastPrimitive } from '@base-ui/react/toast'
import { cn } from '../../utils/cn.ts'
import {
  toastViewport,
  toastPositioner,
  toastRoot,
  toastContent,
  toastTitle,
  toastDescription,
  toastAction,
  toastClose
} from './toast.css.ts'

export type * from '@base-ui/react/toast'

export namespace Toast {
  export const Provider = ToastPrimitive.Provider
  export namespace Provider {
    export type Props = ToastPrimitive.Provider.Props
    export type State = ToastPrimitive.Provider.State
  }
  export const Portal: typeof ToastPrimitive.Portal = ToastPrimitive.Portal
  export namespace Portal {
    export type Props = ToastPrimitive.Portal.Props
    export type State = ToastPrimitive.Portal.State
  }
  export const Positioner: typeof ToastPrimitive.Positioner = forwardRef<
    HTMLDivElement,
    ToastPrimitive.Positioner.Props
  >(function Positioner({ className, ...props }, ref) {
    return (
      <ToastPrimitive.Positioner
        {...props}
        ref={ref}
        className={
          typeof className === 'function'
            ? (state) => cn(toastPositioner(), className(state))
            : cn(toastPositioner(), className)
        }
      />
    )
  })
  export namespace Positioner {
    export type Props = ToastPrimitive.Positioner.Props
    export type State = ToastPrimitive.Positioner.State
  }
  export const Arrow = ToastPrimitive.Arrow
  export namespace Arrow {
    export type Props = ToastPrimitive.Arrow.Props
    export type State = ToastPrimitive.Arrow.State
  }
  export const useToastManager = ToastPrimitive.useToastManager
  export const createToastManager = ToastPrimitive.createToastManager

  export const Viewport: typeof ToastPrimitive.Viewport = forwardRef<
    HTMLDivElement,
    ToastPrimitive.Viewport.Props
  >(function Viewport({ className, ...props }, ref) {
    return (
      <ToastPrimitive.Viewport
        {...props}
        ref={ref}
        className={
          typeof className === 'function'
            ? (state) => cn(toastViewport(), className(state))
            : cn(toastViewport(), className)
        }
      />
    )
  })
  export namespace Viewport {
    export type Props = ToastPrimitive.Viewport.Props
    export type State = ToastPrimitive.Viewport.State
  }
  export const Root: typeof ToastPrimitive.Root = forwardRef<
    HTMLDivElement,
    ToastPrimitive.Root.Props
  >(function Root({ className, ...props }, ref) {
    return (
      <ToastPrimitive.Root
        {...props}
        ref={ref}
        className={
          typeof className === 'function'
            ? (state) => cn(toastRoot(), className(state))
            : cn(toastRoot(), className)
        }
      />
    )
  })
  export namespace Root {
    export type Props = ToastPrimitive.Root.Props
    export type State = ToastPrimitive.Root.State
    export type ToastObject<Data extends object = ToastPrimitive.Root.ToastObject['data']> =
      ToastPrimitive.Root.ToastObject<Data>
  }
  export const Content: typeof ToastPrimitive.Content = forwardRef<
    HTMLDivElement,
    ToastPrimitive.Content.Props
  >(function Content({ className, ...props }, ref) {
    return (
      <ToastPrimitive.Content
        {...props}
        ref={ref}
        className={
          typeof className === 'function'
            ? (state) => cn(toastContent(), className(state))
            : cn(toastContent(), className)
        }
      />
    )
  })
  export namespace Content {
    export type Props = ToastPrimitive.Content.Props
    export type State = ToastPrimitive.Content.State
  }
  export const Title: typeof ToastPrimitive.Title = forwardRef<
    HTMLHeadingElement,
    ToastPrimitive.Title.Props
  >(function Title({ className, ...props }, ref) {
    return (
      <ToastPrimitive.Title
        {...props}
        ref={ref}
        className={
          typeof className === 'function'
            ? (state) => cn(toastTitle(), className(state))
            : cn(toastTitle(), className)
        }
      />
    )
  })
  export namespace Title {
    export type Props = ToastPrimitive.Title.Props
    export type State = ToastPrimitive.Title.State
  }
  export const Description: typeof ToastPrimitive.Description = forwardRef<
    HTMLParagraphElement,
    ToastPrimitive.Description.Props
  >(function Description({ className, ...props }, ref) {
    return (
      <ToastPrimitive.Description
        {...props}
        ref={ref}
        className={
          typeof className === 'function'
            ? (state) => cn(toastDescription(), className(state))
            : cn(toastDescription(), className)
        }
      />
    )
  })
  export namespace Description {
    export type Props = ToastPrimitive.Description.Props
    export type State = ToastPrimitive.Description.State
  }
  export const Action: typeof ToastPrimitive.Action = forwardRef<
    HTMLButtonElement,
    ToastPrimitive.Action.Props
  >(function Action({ className, ...props }, ref) {
    return (
      <ToastPrimitive.Action
        {...props}
        ref={ref}
        className={
          typeof className === 'function'
            ? (state) => cn(toastAction(), className(state))
            : cn(toastAction(), className)
        }
      />
    )
  })
  export namespace Action {
    export type Props = ToastPrimitive.Action.Props
    export type State = ToastPrimitive.Action.State
  }
  export const Close: typeof ToastPrimitive.Close = forwardRef<
    HTMLButtonElement,
    ToastPrimitive.Close.Props
  >(function Close({ className, ...props }, ref) {
    return (
      <ToastPrimitive.Close
        {...props}
        ref={ref}
        className={
          typeof className === 'function'
            ? (state) => cn(toastClose(), className(state))
            : cn(toastClose(), className)
        }
      />
    )
  })
  export namespace Close {
    export type Props = ToastPrimitive.Close.Props
    export type State = ToastPrimitive.Close.State
  }
}
