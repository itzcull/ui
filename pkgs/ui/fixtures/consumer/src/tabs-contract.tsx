import { createRef, type ComponentPropsWithRef, type ComponentRef } from 'react'
import { Tabs as NativeTabs } from '@base-ui/react/tabs'
import type * as Native from '@base-ui/react/tabs'
import { Tabs } from '@cullenlabs/ui/tabs'
import type * as Public from '@cullenlabs/ui/tabs'

type Assert<T extends true> = T
type Equal<A, B> =
  (<T>() => T extends A ? 1 : 2) extends <T>() => T extends B ? 1 : 2 ? true : false
type Fields<T> = { [K in keyof T]: T[K] }

// Compare individual public contracts, not aggregate namespace symbol identity.
export type TabsContract = [
  Assert<Equal<keyof typeof Public, keyof typeof Native>>,
  Assert<Equal<keyof typeof Tabs, keyof typeof NativeTabs>>,
  Assert<Equal<typeof Tabs.Root, typeof NativeTabs.Root>>,
  Assert<Equal<typeof Tabs.Tab, typeof NativeTabs.Tab>>,
  Assert<Equal<typeof Tabs.Panel, typeof NativeTabs.Panel>>,
  Assert<Equal<typeof Tabs.Indicator, typeof NativeTabs.Indicator>>,
  Assert<Equal<keyof typeof Tabs.List, keyof typeof NativeTabs.List>>,
  Assert<Equal<ReturnType<typeof Tabs.List>, ReturnType<typeof NativeTabs.List>>>,
  Assert<
    Equal<
      Fields<Omit<Parameters<typeof Tabs.List>[0], 'variant'>>,
      Fields<Parameters<typeof NativeTabs.List>[0]>
    >
  >,
  Assert<
    Equal<
      Fields<Omit<ComponentPropsWithRef<typeof Tabs.List>, 'variant'>>,
      Fields<ComponentPropsWithRef<typeof NativeTabs.List>>
    >
  >,
  Assert<Equal<Fields<Omit<Public.TabsListProps, 'variant'>>, Fields<Native.TabsListProps>>>,
  Assert<Equal<Tabs.List.Props, Public.TabsListProps>>,
  Assert<Equal<Public.TabsListProps['variant'], 'default' | 'line' | undefined>>,
  Assert<Equal<ComponentRef<typeof Tabs.Root>, ComponentRef<typeof NativeTabs.Root>>>,
  Assert<Equal<ComponentRef<typeof Tabs.List>, ComponentRef<typeof NativeTabs.List>>>,
  Assert<Equal<ComponentRef<typeof Tabs.Tab>, ComponentRef<typeof NativeTabs.Tab>>>,
  Assert<Equal<ComponentRef<typeof Tabs.Panel>, ComponentRef<typeof NativeTabs.Panel>>>,
  Assert<Equal<ComponentRef<typeof Tabs.Indicator>, ComponentRef<typeof NativeTabs.Indicator>>>,
  Assert<Equal<Public.TabsRootProps, Native.TabsRootProps>>,
  Assert<Equal<Public.TabsRootState, Native.TabsRootState>>,
  Assert<Equal<Public.TabsRootOrientation, Native.TabsRootOrientation>>,
  Assert<Equal<Public.TabsRootChangeEventReason, Native.TabsRootChangeEventReason>>,
  Assert<Equal<Public.TabsRootChangeEventDetails, Native.TabsRootChangeEventDetails>>,
  Assert<Equal<Public.TabsListState, Native.TabsListState>>,
  Assert<Equal<Public.TabsTabProps, Native.TabsTabProps>>,
  Assert<Equal<Public.TabsTabState, Native.TabsTabState>>,
  Assert<Equal<Public.TabsTabValue, Native.TabsTabValue>>,
  Assert<Equal<Public.TabsTabActivationDirection, Native.TabsTabActivationDirection>>,
  Assert<Equal<Public.TabsTabPosition, Native.TabsTabPosition>>,
  Assert<Equal<Public.TabsTabSize, Native.TabsTabSize>>,
  Assert<Equal<Public.TabsTabMetadata, Native.TabsTabMetadata>>,
  Assert<Equal<Public.TabsPanelProps, Native.TabsPanelProps>>,
  Assert<Equal<Public.TabsPanelState, Native.TabsPanelState>>,
  Assert<Equal<Public.TabsPanelMetadata, Native.TabsPanelMetadata>>,
  Assert<Equal<Public.TabsIndicatorProps, Native.TabsIndicatorProps>>,
  Assert<Equal<Public.TabsIndicatorState, Native.TabsIndicatorState>>,
  Assert<Equal<Tabs.Root.Props, NativeTabs.Root.Props>>,
  Assert<Equal<Tabs.Root.State, NativeTabs.Root.State>>,
  Assert<Equal<Tabs.Root.Orientation, NativeTabs.Root.Orientation>>,
  Assert<Equal<Tabs.Root.ChangeEventReason, NativeTabs.Root.ChangeEventReason>>,
  Assert<Equal<Tabs.Root.ChangeEventDetails, NativeTabs.Root.ChangeEventDetails>>,
  Assert<Equal<Tabs.List.State, NativeTabs.List.State>>,
  Assert<Equal<Tabs.Tab.Props, NativeTabs.Tab.Props>>,
  Assert<Equal<Tabs.Tab.State, NativeTabs.Tab.State>>,
  Assert<Equal<Tabs.Tab.Value, NativeTabs.Tab.Value>>,
  Assert<Equal<Tabs.Tab.ActivationDirection, NativeTabs.Tab.ActivationDirection>>,
  Assert<Equal<Tabs.Tab.Position, NativeTabs.Tab.Position>>,
  Assert<Equal<Tabs.Tab.Size, NativeTabs.Tab.Size>>,
  Assert<Equal<Tabs.Tab.Metadata, NativeTabs.Tab.Metadata>>,
  Assert<Equal<Tabs.Panel.Props, NativeTabs.Panel.Props>>,
  Assert<Equal<Tabs.Panel.State, NativeTabs.Panel.State>>,
  Assert<Equal<Tabs.Panel.Metadata, NativeTabs.Panel.Metadata>>,
  Assert<Equal<Tabs.Indicator.Props, NativeTabs.Indicator.Props>>,
  Assert<Equal<Tabs.Indicator.State, NativeTabs.Indicator.State>>
]

// Compile-only: preserve the installed List callback signatures.
export function TabsTypeExample() {
  const object = { document: 1 }
  return (
    <Tabs.Root
      value={object}
      ref={createRef<HTMLDivElement>()}
      onValueChange={(value, details) => {
        const nativeValue: NativeTabs.Tab.Value = value
        const direction: Tabs.Tab.ActivationDirection = details.activationDirection
        details.cancel()
        void [nativeValue, direction]
      }}
      style={(state) => ({ opacity: state.orientation === 'horizontal' ? 1 : 0.5 })}
    >
      <Tabs.List
        variant="line"
        ref={createRef<HTMLDivElement>()}
        activateOnFocus
        loopFocus={false}
        style={(state) => ({ margin: state.tabActivationDirection === 'none' ? 1 : 2 })}
        render={(props, state) => <section {...props} title={state.orientation} />}
      >
        <Tabs.Tab
          value={object}
          ref={createRef<HTMLButtonElement>()}
          render={<button />}
          onClick={(event) => event.preventBaseUIHandler()}
          style={(state) => ({ opacity: state.active ? 1 : 0.5 })}
        >
          Object
        </Tabs.Tab>
        <Tabs.Tab value={false}>Boolean</Tabs.Tab>
        <Tabs.Tab value={0}>Zero</Tabs.Tab>
        <Tabs.Tab value={null}>Null</Tabs.Tab>
        <Tabs.Indicator
          ref={createRef<HTMLSpanElement>()}
          renderBeforeHydration
          style={(state) => ({ opacity: state.activeTabSize?.width ? 1 : 0 })}
        />
      </Tabs.List>
      <Tabs.Panel
        value={object}
        keepMounted
        ref={createRef<HTMLDivElement>()}
        className={(state) => (state.hidden ? 'hidden-panel' : undefined)}
      >
        Content
      </Tabs.Panel>
    </Tabs.Root>
  )
}
function rejectedContracts() {
  // @ts-expect-error Root is nongeneric in installed 1.6.0.
  const generic = <Tabs.Root<string> />
  // @ts-expect-error Only List owns the approved presentation variant.
  const rootVariant = <Tabs.Root variant="line" />
  // @ts-expect-error No invented List variant.
  const listVariant = <Tabs.List variant="outline" />
  // @ts-expect-error Native Tab requires a value.
  const value = <Tabs.Tab />
  // @ts-expect-error Panel requires its corresponding value.
  const panel = <Tabs.Panel />
  // @ts-expect-error No flat or injected content part.
  const content = <Tabs.Content />
  // @ts-expect-error No Tab styling variant.
  const tabVariant = <Tabs.Tab value="a" variant="line" />
  // @ts-expect-error Indicator has no invented geometry prop.
  const indicator = <Tabs.Indicator activeTabSize={{ width: 1, height: 1 }} />
  // @ts-expect-error Native List state has no styling metadata.
  const state = <Tabs.List className={(value) => value.variant} />
  // @ts-expect-error Genuinely incompatible ref, not a structurally assignable DOM element.
  const ref = <Tabs.Root ref={createRef<number>()} />
  return [
    generic,
    rootVariant,
    listVariant,
    value,
    panel,
    content,
    tabVariant,
    indicator,
    state,
    ref
  ]
}
void rejectedContracts
