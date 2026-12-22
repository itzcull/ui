import { forwardRef } from 'react'
import { Toolbar as ToolbarPrimitive } from '@base-ui/react/toolbar'
import { cn } from '../../utils/cn.ts'
import {
  toolbarLayout,
  toolbarButton,
  toolbarLink,
  toolbarInput,
  toolbarSeparator
} from './toolbar.css.ts'

export type * from '@base-ui/react/toolbar'

export namespace Toolbar {
  export type Orientation = ToolbarPrimitive.Orientation
  export const Root: typeof ToolbarPrimitive.Root = forwardRef<
    HTMLDivElement,
    ToolbarPrimitive.Root.Props
  >(function Root({ className, ...props }, ref) {
    return (
      <ToolbarPrimitive.Root
        {...props}
        ref={ref}
        className={
          typeof className === 'function'
            ? (state) => cn(toolbarLayout(), className(state))
            : cn(toolbarLayout(), className)
        }
      />
    )
  })
  export namespace Root {
    export type Props = ToolbarPrimitive.Root.Props
    export type State = ToolbarPrimitive.Root.State
    export type Orientation = ToolbarPrimitive.Root.Orientation
    export type ItemMetadata = ToolbarPrimitive.Root.ItemMetadata
  }
  export const Group: typeof ToolbarPrimitive.Group = forwardRef<
    HTMLDivElement,
    ToolbarPrimitive.Group.Props
  >(function Group({ className, ...props }, ref) {
    return (
      <ToolbarPrimitive.Group
        {...props}
        ref={ref}
        className={
          typeof className === 'function'
            ? (state) => cn(toolbarLayout(), className(state))
            : cn(toolbarLayout(), className)
        }
      />
    )
  })
  export namespace Group {
    export type Props = ToolbarPrimitive.Group.Props
    export type State = ToolbarPrimitive.Group.State
  }
  export const Button: typeof ToolbarPrimitive.Button = forwardRef<
    HTMLButtonElement,
    ToolbarPrimitive.Button.Props
  >(function Button({ className, ...props }, ref) {
    return (
      <ToolbarPrimitive.Button
        {...props}
        ref={ref}
        className={
          typeof className === 'function'
            ? (state) => cn(toolbarButton(), className(state))
            : cn(toolbarButton(), className)
        }
      />
    )
  })
  export namespace Button {
    export type Props = ToolbarPrimitive.Button.Props
    export type State = ToolbarPrimitive.Button.State
  }
  export const Link: typeof ToolbarPrimitive.Link = forwardRef<
    HTMLAnchorElement,
    ToolbarPrimitive.Link.Props
  >(function Link({ className, ...props }, ref) {
    return (
      <ToolbarPrimitive.Link
        {...props}
        ref={ref}
        className={
          typeof className === 'function'
            ? (state) => cn(toolbarLink(), className(state))
            : cn(toolbarLink(), className)
        }
      />
    )
  })
  export namespace Link {
    export type Props = ToolbarPrimitive.Link.Props
    export type State = ToolbarPrimitive.Link.State
  }
  export const Input: typeof ToolbarPrimitive.Input = forwardRef<
    HTMLInputElement,
    ToolbarPrimitive.Input.Props
  >(function Input({ className, ...props }, ref) {
    return (
      <ToolbarPrimitive.Input
        {...props}
        ref={ref}
        className={
          typeof className === 'function'
            ? (state) => cn(toolbarInput(), className(state))
            : cn(toolbarInput(), className)
        }
      />
    )
  })
  export namespace Input {
    export type Props = ToolbarPrimitive.Input.Props
    export type State = ToolbarPrimitive.Input.State
  }
  export const Separator: typeof ToolbarPrimitive.Separator = forwardRef<
    HTMLDivElement,
    ToolbarPrimitive.Separator.Props
  >(function Separator({ className, ...props }, ref) {
    return (
      <ToolbarPrimitive.Separator
        {...props}
        ref={ref}
        className={
          typeof className === 'function'
            ? (state) => cn(toolbarSeparator(), className(state))
            : cn(toolbarSeparator(), className)
        }
      />
    )
  })
  export namespace Separator {
    export type Props = ToolbarPrimitive.Separator.Props
    export type State = ToolbarPrimitive.Separator.State
  }
}
