import { forwardRef } from 'react'
import { ScrollArea as ScrollAreaPrimitive } from '@base-ui/react/scroll-area'
import { cn } from '../../utils/cn.ts'
import {
  scrollAreaRoot,
  scrollAreaViewport,
  scrollAreaScrollbar,
  scrollAreaThumb
} from './scroll-area.css.ts'

export type * from '@base-ui/react/scroll-area'

export namespace ScrollArea {
  export const Root: typeof ScrollAreaPrimitive.Root = forwardRef<
    HTMLDivElement,
    ScrollAreaPrimitive.Root.Props
  >(function Root({ className, ...props }, ref) {
    return (
      <ScrollAreaPrimitive.Root
        {...props}
        ref={ref}
        className={
          typeof className === 'function'
            ? (state) => cn(scrollAreaRoot(), className(state))
            : cn(scrollAreaRoot(), className)
        }
      />
    )
  })
  export namespace Root {
    export type Props = ScrollAreaPrimitive.Root.Props
    export type State = ScrollAreaPrimitive.Root.State
  }

  export const Viewport: typeof ScrollAreaPrimitive.Viewport = forwardRef<
    HTMLDivElement,
    ScrollAreaPrimitive.Viewport.Props
  >(function Viewport({ className, ...props }, ref) {
    return (
      <ScrollAreaPrimitive.Viewport
        {...props}
        ref={ref}
        className={
          typeof className === 'function'
            ? (state) => cn(scrollAreaViewport(), className(state))
            : cn(scrollAreaViewport(), className)
        }
      />
    )
  })
  export namespace Viewport {
    export type Props = ScrollAreaPrimitive.Viewport.Props
    export type State = ScrollAreaPrimitive.Viewport.State
  }

  export const Scrollbar: typeof ScrollAreaPrimitive.Scrollbar = forwardRef<
    HTMLDivElement,
    ScrollAreaPrimitive.Scrollbar.Props
  >(function Scrollbar({ className, ...props }, ref) {
    return (
      <ScrollAreaPrimitive.Scrollbar
        {...props}
        ref={ref}
        className={
          typeof className === 'function'
            ? (state) => cn(scrollAreaScrollbar(), className(state))
            : cn(scrollAreaScrollbar(), className)
        }
      />
    )
  })
  export namespace Scrollbar {
    export type Props = ScrollAreaPrimitive.Scrollbar.Props
    export type State = ScrollAreaPrimitive.Scrollbar.State
  }

  export const Content = ScrollAreaPrimitive.Content
  export namespace Content {
    export type Props = ScrollAreaPrimitive.Content.Props
    export type State = ScrollAreaPrimitive.Content.State
  }

  export const Thumb: typeof ScrollAreaPrimitive.Thumb = forwardRef<
    HTMLDivElement,
    ScrollAreaPrimitive.Thumb.Props
  >(function Thumb({ className, ...props }, ref) {
    return (
      <ScrollAreaPrimitive.Thumb
        {...props}
        ref={ref}
        className={
          typeof className === 'function'
            ? (state) => cn(scrollAreaThumb(), className(state))
            : cn(scrollAreaThumb(), className)
        }
      />
    )
  })
  export namespace Thumb {
    export type Props = ScrollAreaPrimitive.Thumb.Props
    export type State = ScrollAreaPrimitive.Thumb.State
  }

  export const Corner = ScrollAreaPrimitive.Corner
  export namespace Corner {
    export type Props = ScrollAreaPrimitive.Corner.Props
    export type State = ScrollAreaPrimitive.Corner.State
  }
}
