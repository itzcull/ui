import { forwardRef, type ComponentProps } from 'react'
import { Drawer as DrawerPrimitive } from '@base-ui/react/drawer'
import { Drawer as VaulPrimitive } from 'vaul'
import { XIcon } from 'lucide-react'
import { Button } from '../button/button.tsx'
import { cn } from '../../utils/cn.ts'
import {
  drawerBackdrop,
  drawerPopup,
  drawerViewport,
  drawerTitle,
  drawerDescription,
  drawerContent,
  vaulDrawerCloseButton,
  vaulDrawerContent,
  vaulDrawerDescription,
  vaulDrawerFooter,
  vaulDrawerHandle,
  vaulDrawerHeader,
  vaulDrawerOverlay,
  vaulDrawerScreenReaderOnly,
  vaulDrawerTitle
} from './drawer.css.ts'

export type * from '@base-ui/react/drawer'

export namespace Drawer {
  export const Root = DrawerPrimitive.Root
  export namespace Root {
    export type Props<Payload = unknown> = DrawerPrimitive.Root.Props<Payload>
    export type State = DrawerPrimitive.Root.State
    export type SnapPoint = DrawerPrimitive.Root.SnapPoint
    export type SnapPointChangeEventReason = DrawerPrimitive.Root.SnapPointChangeEventReason
    export type SnapPointChangeEventDetails = DrawerPrimitive.Root.SnapPointChangeEventDetails
    export type Actions = DrawerPrimitive.Root.Actions
    export type ChangeEventReason = DrawerPrimitive.Root.ChangeEventReason
    export type ChangeEventDetails = DrawerPrimitive.Root.ChangeEventDetails
  }
  export const Provider = DrawerPrimitive.Provider
  export namespace Provider {
    export type Props = DrawerPrimitive.Provider.Props
    export type State = DrawerPrimitive.Provider.State
  }
  export const VirtualKeyboardProvider = DrawerPrimitive.VirtualKeyboardProvider
  export namespace VirtualKeyboardProvider {
    export type Props = DrawerPrimitive.VirtualKeyboardProvider.Props
    export type State = DrawerPrimitive.VirtualKeyboardProvider.State
  }
  export const Indent = DrawerPrimitive.Indent
  export namespace Indent {
    export type Props = DrawerPrimitive.Indent.Props
    export type State = DrawerPrimitive.Indent.State
  }
  export const IndentBackground = DrawerPrimitive.IndentBackground
  export namespace IndentBackground {
    export type Props = DrawerPrimitive.IndentBackground.Props
    export type State = DrawerPrimitive.IndentBackground.State
  }
  export const SwipeArea = DrawerPrimitive.SwipeArea
  export namespace SwipeArea {
    export type Props = DrawerPrimitive.SwipeArea.Props
    export type State = DrawerPrimitive.SwipeArea.State
  }
  export const Portal = DrawerPrimitive.Portal
  export namespace Portal {
    export type Props = DrawerPrimitive.Portal.Props
    export type State = DrawerPrimitive.Portal.State
  }
  export const Trigger = DrawerPrimitive.Trigger
  export namespace Trigger {
    export type Props<Payload = unknown> = DrawerPrimitive.Trigger.Props<Payload>
    export type State = DrawerPrimitive.Trigger.State
  }
  export const Close = DrawerPrimitive.Close
  export namespace Close {
    export type Props = DrawerPrimitive.Close.Props
    export type State = DrawerPrimitive.Close.State
  }
  export const createHandle = DrawerPrimitive.createHandle
  export const Handle = DrawerPrimitive.Handle
  export type Handle<Payload> = DrawerPrimitive.Handle<Payload>

  export const Backdrop: typeof DrawerPrimitive.Backdrop = forwardRef<
    HTMLDivElement,
    DrawerPrimitive.Backdrop.Props
  >(function Backdrop({ className, ...props }, ref) {
    return (
      <DrawerPrimitive.Backdrop
        {...props}
        ref={ref}
        className={
          typeof className === 'function'
            ? (state) => cn(drawerBackdrop(), className(state))
            : cn(drawerBackdrop(), className)
        }
      />
    )
  })
  export namespace Backdrop {
    export type Props = DrawerPrimitive.Backdrop.Props
    export type State = DrawerPrimitive.Backdrop.State
  }

  export const Popup: typeof DrawerPrimitive.Popup = forwardRef<
    HTMLDivElement,
    DrawerPrimitive.Popup.Props
  >(function Popup({ className, ...props }, ref) {
    return (
      <DrawerPrimitive.Popup
        {...props}
        ref={ref}
        className={
          typeof className === 'function'
            ? (state) => cn(drawerPopup(), className(state))
            : cn(drawerPopup(), className)
        }
      />
    )
  })
  export namespace Popup {
    export type Props = DrawerPrimitive.Popup.Props
    export type State = DrawerPrimitive.Popup.State
  }

  export const Viewport: typeof DrawerPrimitive.Viewport = forwardRef<
    HTMLDivElement,
    DrawerPrimitive.Viewport.Props
  >(function Viewport({ className, ...props }, ref) {
    return (
      <DrawerPrimitive.Viewport
        {...props}
        ref={ref}
        className={
          typeof className === 'function'
            ? (state) => cn(drawerViewport(), className(state))
            : cn(drawerViewport(), className)
        }
      />
    )
  })
  export namespace Viewport {
    export type Props = DrawerPrimitive.Viewport.Props
    export type State = DrawerPrimitive.Viewport.State
  }

  export const Content: typeof DrawerPrimitive.Content = forwardRef<
    HTMLDivElement,
    DrawerPrimitive.Content.Props
  >(function Content({ className, ...props }, ref) {
    return (
      <DrawerPrimitive.Content
        {...props}
        ref={ref}
        className={
          typeof className === 'function'
            ? (state) => cn(drawerContent(), className(state))
            : cn(drawerContent(), className)
        }
      />
    )
  })
  export namespace Content {
    export type Props = DrawerPrimitive.Content.Props
    export type State = DrawerPrimitive.Content.State
  }

  export const Title: typeof DrawerPrimitive.Title = function Title({ className, ...props }) {
    return (
      <DrawerPrimitive.Title
        {...props}
        className={
          typeof className === 'function'
            ? (state) => cn(drawerTitle(), className(state))
            : cn(drawerTitle(), className)
        }
      />
    )
  }
  export namespace Title {
    export type Props = DrawerPrimitive.Title.Props
    export type State = DrawerPrimitive.Title.State
  }

  export const Description: typeof DrawerPrimitive.Description = function Description({
    className,
    ...props
  }) {
    return (
      <DrawerPrimitive.Description
        {...props}
        className={
          typeof className === 'function'
            ? (state) => cn(drawerDescription(), className(state))
            : cn(drawerDescription(), className)
        }
      />
    )
  }
  export namespace Description {
    export type Props = DrawerPrimitive.Description.Props
    export type State = DrawerPrimitive.Description.State
  }
}

export namespace VaulDrawer {
  export function Root(props: ComponentProps<typeof VaulPrimitive.Root>) {
    return <VaulPrimitive.Root data-slot="drawer" {...props} />
  }

  export function Trigger(props: ComponentProps<typeof VaulPrimitive.Trigger>) {
    return <VaulPrimitive.Trigger data-slot="drawer-trigger" {...props} />
  }

  export function Portal(props: ComponentProps<typeof VaulPrimitive.Portal>) {
    return <VaulPrimitive.Portal data-slot="drawer-portal" {...props} />
  }

  export function Close(props: ComponentProps<typeof VaulPrimitive.Close>) {
    return <VaulPrimitive.Close data-slot="drawer-close" {...props} />
  }

  export function Overlay({ className, ...props }: ComponentProps<typeof VaulPrimitive.Overlay>) {
    return (
      <VaulPrimitive.Overlay
        data-slot="drawer-overlay"
        className={cn(vaulDrawerOverlay, className)}
        {...props}
      />
    )
  }

  export function Content({
    className,
    children,
    closeAriaLabel = 'Close drawer',
    showCloseButton = true,
    ...props
  }: ComponentProps<typeof VaulPrimitive.Content> & {
    closeAriaLabel?: string
    showCloseButton?: boolean
  }) {
    return (
      <Portal>
        <Overlay />
        <VaulPrimitive.Content
          data-slot="drawer-content"
          className={cn(vaulDrawerContent, className)}
          {...props}
        >
          <div className={vaulDrawerHandle} />
          {children}
          {showCloseButton && (
            <VaulPrimitive.Close asChild data-slot="drawer-close" aria-label={closeAriaLabel}>
              <Button variant="ghost" className={vaulDrawerCloseButton} size="icon-sm">
                <XIcon />
                <span className={vaulDrawerScreenReaderOnly}>Close</span>
              </Button>
            </VaulPrimitive.Close>
          )}
        </VaulPrimitive.Content>
      </Portal>
    )
  }

  export function Header({ className, ...props }: ComponentProps<'div'>) {
    return <div data-slot="drawer-header" className={cn(vaulDrawerHeader, className)} {...props} />
  }

  export function Footer({ className, ...props }: ComponentProps<'div'>) {
    return <div data-slot="drawer-footer" className={cn(vaulDrawerFooter, className)} {...props} />
  }

  export function Title({ className, ...props }: ComponentProps<typeof VaulPrimitive.Title>) {
    return (
      <VaulPrimitive.Title
        data-slot="drawer-title"
        className={cn(vaulDrawerTitle, className)}
        {...props}
      />
    )
  }

  export function Description({
    className,
    ...props
  }: ComponentProps<typeof VaulPrimitive.Description>) {
    return (
      <VaulPrimitive.Description
        data-slot="drawer-description"
        className={cn(vaulDrawerDescription, className)}
        {...props}
      />
    )
  }
}
