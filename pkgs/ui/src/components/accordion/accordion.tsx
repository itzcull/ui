import { forwardRef } from 'react'
import { Accordion as AccordionPrimitive } from '@base-ui/react/accordion'
import { cn } from '../../utils/cn.ts'
import {
  accordionRoot,
  accordionItem,
  accordionHeader,
  accordionTrigger,
  accordionPanel
} from './accordion.css.ts'

export type * from '@base-ui/react/accordion'

export namespace Accordion {
  // The generic callable signature (including the upstream default value type) is retained.
  export const Root: typeof AccordionPrimitive.Root = function Root({ className, ...props }) {
    return (
      <AccordionPrimitive.Root
        {...props}
        className={
          typeof className === 'function'
            ? (state) => cn(accordionRoot(), className(state))
            : cn(accordionRoot(), className)
        }
      />
    )
  }
  export namespace Root {
    export type Props<Value = AccordionPrimitive.Root.Value[number]> =
      AccordionPrimitive.Root.Props<Value>
    export type State<Value = AccordionPrimitive.Root.Value[number]> =
      AccordionPrimitive.Root.State<Value>
    export type Value<T = AccordionPrimitive.Root.Value[number]> = AccordionPrimitive.Root.Value<T>
    export type ChangeEventReason = AccordionPrimitive.Root.ChangeEventReason
    export type ChangeEventDetails = AccordionPrimitive.Root.ChangeEventDetails
  }

  export const Item: typeof AccordionPrimitive.Item = forwardRef<
    HTMLDivElement,
    AccordionPrimitive.Item.Props
  >(function Item({ className, ...props }, ref) {
    return (
      <AccordionPrimitive.Item
        {...props}
        ref={ref}
        className={
          typeof className === 'function'
            ? (state) => cn(accordionItem(), className(state))
            : cn(accordionItem(), className)
        }
      />
    )
  })
  export namespace Item {
    export type Props = AccordionPrimitive.Item.Props
    export type State = AccordionPrimitive.Item.State
    export type ChangeEventReason = AccordionPrimitive.Item.ChangeEventReason
    export type ChangeEventDetails = AccordionPrimitive.Item.ChangeEventDetails
  }

  export const Header: typeof AccordionPrimitive.Header = forwardRef<
    HTMLHeadingElement,
    AccordionPrimitive.Header.Props
  >(function Header({ className, ...props }, ref) {
    return (
      <AccordionPrimitive.Header
        {...props}
        ref={ref}
        className={
          typeof className === 'function'
            ? (state) => cn(accordionHeader(), className(state))
            : cn(accordionHeader(), className)
        }
      />
    )
  })
  export namespace Header {
    export type Props = AccordionPrimitive.Header.Props
    export type State = AccordionPrimitive.Header.State
  }

  export const Trigger: typeof AccordionPrimitive.Trigger = forwardRef<
    HTMLElement,
    AccordionPrimitive.Trigger.Props
  >(function Trigger({ className, ...props }, ref) {
    return (
      <AccordionPrimitive.Trigger
        {...props}
        ref={ref}
        className={
          typeof className === 'function'
            ? (state) => cn(accordionTrigger(), className(state))
            : cn(accordionTrigger(), className)
        }
      />
    )
  })
  export namespace Trigger {
    export type Props = AccordionPrimitive.Trigger.Props
    export type State = AccordionPrimitive.Trigger.State
  }

  export const Panel: typeof AccordionPrimitive.Panel = forwardRef<
    HTMLDivElement,
    AccordionPrimitive.Panel.Props
  >(function Panel({ className, ...props }, ref) {
    return (
      <AccordionPrimitive.Panel
        {...props}
        ref={ref}
        className={
          typeof className === 'function'
            ? (state) => cn(accordionPanel(), className(state))
            : cn(accordionPanel(), className)
        }
      />
    )
  })
  export namespace Panel {
    export type Props = AccordionPrimitive.Panel.Props
    export type State = AccordionPrimitive.Panel.State
  }
}
