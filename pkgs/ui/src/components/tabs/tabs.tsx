import { forwardRef } from 'react'
import { Tabs as TabsPrimitive } from '@base-ui/react/tabs'
import type { RecipeVariants } from '@vanilla-extract/recipes'
import { cn } from '../../utils/cn.ts'
import { tabsRoot, tabsList, tabsTab, tabsPanel } from './tabs.css.ts'

export type * from '@base-ui/react/tabs'
export type TabsListVariants = RecipeVariants<typeof tabsList>
export type TabsListProps = TabsPrimitive.List.Props & TabsListVariants

export namespace Tabs {
  export const Root: typeof TabsPrimitive.Root = forwardRef<
    HTMLDivElement,
    TabsPrimitive.Root.Props
  >(function Root({ className, ...props }, ref) {
    return (
      <TabsPrimitive.Root
        {...props}
        ref={ref}
        className={
          typeof className === 'function'
            ? (state) => cn(tabsRoot(), className(state))
            : cn(tabsRoot(), className)
        }
      />
    )
  })
  export namespace Root {
    export type Props = TabsPrimitive.Root.Props
    export type State = TabsPrimitive.Root.State
    export type Orientation = TabsPrimitive.Root.Orientation
    export type ChangeEventReason = TabsPrimitive.Root.ChangeEventReason
    export type ChangeEventDetails = TabsPrimitive.Root.ChangeEventDetails
  }
  export const List = forwardRef<HTMLDivElement, TabsListProps>(function List(
    { className, variant, ...props },
    ref
  ) {
    return (
      <TabsPrimitive.List
        {...props}
        ref={ref}
        className={
          typeof className === 'function'
            ? (state) => cn(tabsList({ variant }), className(state))
            : cn(tabsList({ variant }), className)
        }
      />
    )
  })
  export namespace List {
    export type Props = TabsListProps
    export type State = TabsPrimitive.List.State
  }
  export const Tab: typeof TabsPrimitive.Tab = forwardRef<HTMLElement, TabsPrimitive.Tab.Props>(
    function Tab({ className, ...props }, ref) {
      return (
        <TabsPrimitive.Tab
          {...props}
          ref={ref}
          className={
            typeof className === 'function'
              ? (state) => cn(tabsTab(), className(state))
              : cn(tabsTab(), className)
          }
        />
      )
    }
  )
  export namespace Tab {
    export type Props = TabsPrimitive.Tab.Props
    export type State = TabsPrimitive.Tab.State
    export type Value = TabsPrimitive.Tab.Value
    export type ActivationDirection = TabsPrimitive.Tab.ActivationDirection
    export type Position = TabsPrimitive.Tab.Position
    export type Size = TabsPrimitive.Tab.Size
    export type Metadata = TabsPrimitive.Tab.Metadata
  }
  export const Panel: typeof TabsPrimitive.Panel = forwardRef<
    HTMLDivElement,
    TabsPrimitive.Panel.Props
  >(function Panel({ className, ...props }, ref) {
    return (
      <TabsPrimitive.Panel
        {...props}
        ref={ref}
        className={
          typeof className === 'function'
            ? (state) => cn(tabsPanel(), className(state))
            : cn(tabsPanel(), className)
        }
      />
    )
  })
  export namespace Panel {
    export type Props = TabsPrimitive.Panel.Props
    export type State = TabsPrimitive.Panel.State
    export type Metadata = TabsPrimitive.Panel.Metadata
  }
  export const Indicator = TabsPrimitive.Indicator
  export namespace Indicator {
    export type Props = TabsPrimitive.Indicator.Props
    export type State = TabsPrimitive.Indicator.State
  }
}
