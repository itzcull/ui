'use client'

import { forwardRef } from 'react'
import { NavigationMenu as NavigationMenuPrimitive } from '@base-ui/react/navigation-menu'
import { cn } from '../../utils/cn.ts'
import {
  navigationMenuRoot,
  navigationMenuList,
  navigationMenuItem,
  navigationMenuContent,
  navigationMenuTrigger,
  navigationMenuPositioner,
  navigationMenuViewport,
  navigationMenuPopup,
  navigationMenuLink,
  navigationMenuIcon
} from './navigation-menu.css.ts'

export type * from '@base-ui/react/navigation-menu'

export namespace NavigationMenu {
  export function Root<Value = NavigationMenuPrimitive.Root.Props['value']>({
    className,
    ...props
  }: NavigationMenuPrimitive.Root.Props<Value>) {
    return (
      <NavigationMenuPrimitive.Root
        {...props}
        className={
          typeof className === 'function'
            ? (state) => cn(navigationMenuRoot(), className(state))
            : cn(navigationMenuRoot(), className)
        }
      />
    )
  }
  export namespace Root {
    export type Props<Value = NavigationMenuPrimitive.Root.Props['value']> =
      NavigationMenuPrimitive.Root.Props<Value>
    export type Value<TValue = NavigationMenuPrimitive.Root.Props['value']> =
      NavigationMenuPrimitive.Root.Value<TValue>
    export type State = NavigationMenuPrimitive.Root.State
    export type Actions = NavigationMenuPrimitive.Root.Actions
    export type ChangeEventReason = NavigationMenuPrimitive.Root.ChangeEventReason
    export type ChangeEventDetails = NavigationMenuPrimitive.Root.ChangeEventDetails
  }

  export const List: typeof NavigationMenuPrimitive.List = forwardRef<
    HTMLUListElement,
    NavigationMenuPrimitive.List.Props
  >(function List({ className, ...props }, ref) {
    return (
      <NavigationMenuPrimitive.List
        {...props}
        ref={ref}
        className={
          typeof className === 'function'
            ? (state) => cn(navigationMenuList(), className(state))
            : cn(navigationMenuList(), className)
        }
      />
    )
  })
  export namespace List {
    export type Props = NavigationMenuPrimitive.List.Props
    export type State = NavigationMenuPrimitive.List.State
  }

  export const Item: typeof NavigationMenuPrimitive.Item = forwardRef<
    HTMLLIElement,
    NavigationMenuPrimitive.Item.Props
  >(function Item({ className, ...props }, ref) {
    return (
      <NavigationMenuPrimitive.Item
        {...props}
        ref={ref}
        className={
          typeof className === 'function'
            ? (state) => cn(navigationMenuItem(), className(state))
            : cn(navigationMenuItem(), className)
        }
      />
    )
  })
  export namespace Item {
    export type Props = NavigationMenuPrimitive.Item.Props
    export type State = NavigationMenuPrimitive.Item.State
  }

  export const Content: typeof NavigationMenuPrimitive.Content = forwardRef<
    HTMLDivElement,
    NavigationMenuPrimitive.Content.Props
  >(function Content({ className, ...props }, ref) {
    return (
      <NavigationMenuPrimitive.Content
        {...props}
        ref={ref}
        className={
          typeof className === 'function'
            ? (state) => cn(navigationMenuContent(), className(state))
            : cn(navigationMenuContent(), className)
        }
      />
    )
  })
  export namespace Content {
    export type Props = NavigationMenuPrimitive.Content.Props
    export type State = NavigationMenuPrimitive.Content.State
  }

  export const Trigger: typeof NavigationMenuPrimitive.Trigger = forwardRef<
    HTMLButtonElement,
    NavigationMenuPrimitive.Trigger.Props
  >(function Trigger({ className, ...props }, ref) {
    return (
      <NavigationMenuPrimitive.Trigger
        {...props}
        ref={ref}
        className={
          typeof className === 'function'
            ? (state) => cn(navigationMenuTrigger(), className(state))
            : cn(navigationMenuTrigger(), className)
        }
      />
    )
  })
  export namespace Trigger {
    export type Props = NavigationMenuPrimitive.Trigger.Props
    export type State = NavigationMenuPrimitive.Trigger.State
  }

  export const Portal = NavigationMenuPrimitive.Portal
  export namespace Portal {
    export type Props = NavigationMenuPrimitive.Portal.Props
    export type State = NavigationMenuPrimitive.Portal.State
  }

  export const Positioner: typeof NavigationMenuPrimitive.Positioner = forwardRef<
    HTMLDivElement,
    NavigationMenuPrimitive.Positioner.Props
  >(function Positioner({ className, ...props }, ref) {
    return (
      <NavigationMenuPrimitive.Positioner
        {...props}
        ref={ref}
        className={
          typeof className === 'function'
            ? (state) => cn(navigationMenuPositioner(), className(state))
            : cn(navigationMenuPositioner(), className)
        }
      />
    )
  })
  export namespace Positioner {
    export type Props = NavigationMenuPrimitive.Positioner.Props
    export type State = NavigationMenuPrimitive.Positioner.State
  }

  export const Viewport: typeof NavigationMenuPrimitive.Viewport = forwardRef<
    HTMLDivElement,
    NavigationMenuPrimitive.Viewport.Props
  >(function Viewport({ className, ...props }, ref) {
    return (
      <NavigationMenuPrimitive.Viewport
        {...props}
        ref={ref}
        className={
          typeof className === 'function'
            ? (state) => cn(navigationMenuViewport(), className(state))
            : cn(navigationMenuViewport(), className)
        }
      />
    )
  })
  export namespace Viewport {
    export type Props = NavigationMenuPrimitive.Viewport.Props
    export type State = NavigationMenuPrimitive.Viewport.State
  }

  export const Backdrop = NavigationMenuPrimitive.Backdrop
  export namespace Backdrop {
    export type Props = NavigationMenuPrimitive.Backdrop.Props
    export type State = NavigationMenuPrimitive.Backdrop.State
  }

  export const Popup: typeof NavigationMenuPrimitive.Popup = forwardRef<
    HTMLElement,
    NavigationMenuPrimitive.Popup.Props
  >(function Popup({ className, ...props }, ref) {
    return (
      <NavigationMenuPrimitive.Popup
        {...props}
        ref={ref}
        className={
          typeof className === 'function'
            ? (state) => cn(navigationMenuPopup(), className(state))
            : cn(navigationMenuPopup(), className)
        }
      />
    )
  })
  export namespace Popup {
    export type Props = NavigationMenuPrimitive.Popup.Props
    export type State = NavigationMenuPrimitive.Popup.State
  }

  export const Arrow = NavigationMenuPrimitive.Arrow
  export namespace Arrow {
    export type Props = NavigationMenuPrimitive.Arrow.Props
    export type State = NavigationMenuPrimitive.Arrow.State
  }

  export const Link: typeof NavigationMenuPrimitive.Link = forwardRef<
    HTMLAnchorElement,
    NavigationMenuPrimitive.Link.Props
  >(function Link({ className, ...props }, ref) {
    return (
      <NavigationMenuPrimitive.Link
        {...props}
        ref={ref}
        className={
          typeof className === 'function'
            ? (state) => cn(navigationMenuLink(), className(state))
            : cn(navigationMenuLink(), className)
        }
      />
    )
  })
  export namespace Link {
    export type Props = NavigationMenuPrimitive.Link.Props
    export type State = NavigationMenuPrimitive.Link.State
  }

  export const Icon: typeof NavigationMenuPrimitive.Icon = forwardRef<
    HTMLSpanElement,
    NavigationMenuPrimitive.Icon.Props
  >(function Icon({ className, ...props }, ref) {
    return (
      <NavigationMenuPrimitive.Icon
        {...props}
        ref={ref}
        className={
          typeof className === 'function'
            ? (state) => cn(navigationMenuIcon(), className(state))
            : cn(navigationMenuIcon(), className)
        }
      />
    )
  })
  export namespace Icon {
    export type Props = NavigationMenuPrimitive.Icon.Props
    export type State = NavigationMenuPrimitive.Icon.State
  }
}
