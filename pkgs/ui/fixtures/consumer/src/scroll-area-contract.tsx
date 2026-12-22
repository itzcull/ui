import { createRef, type ComponentRef, type ComponentPropsWithRef } from 'react'
import { ScrollArea as Raw } from '@base-ui/react/scroll-area'
import type * as Upstream from '@base-ui/react/scroll-area'
import { ScrollArea } from '@cullenlabs/ui/scroll-area'
import type * as Public from '@cullenlabs/ui/scroll-area'

export type Assert<T extends true> = T
export type Equal<A, B> =
  (<T>() => T extends A ? 1 : 2) extends <T>() => T extends B ? 1 : 2 ? true : false
export type ScrollAreaContract = [
  Assert<Equal<keyof typeof Public, keyof typeof Upstream>>,
  Assert<Equal<keyof typeof ScrollArea, keyof typeof Raw>>,
  Assert<
    Equal<ComponentPropsWithRef<typeof ScrollArea.Root>, ComponentPropsWithRef<typeof Raw.Root>>
  >,
  Assert<
    Equal<
      ComponentPropsWithRef<typeof ScrollArea.Viewport>,
      ComponentPropsWithRef<typeof Raw.Viewport>
    >
  >,
  Assert<
    Equal<
      ComponentPropsWithRef<typeof ScrollArea.Content>,
      ComponentPropsWithRef<typeof Raw.Content>
    >
  >,
  Assert<
    Equal<
      ComponentPropsWithRef<typeof ScrollArea.Scrollbar>,
      ComponentPropsWithRef<typeof Raw.Scrollbar>
    >
  >,
  Assert<
    Equal<ComponentPropsWithRef<typeof ScrollArea.Thumb>, ComponentPropsWithRef<typeof Raw.Thumb>>
  >,
  Assert<
    Equal<ComponentPropsWithRef<typeof ScrollArea.Corner>, ComponentPropsWithRef<typeof Raw.Corner>>
  >,
  Assert<Equal<ScrollArea.Root.Props, Public.ScrollAreaRootProps>>,
  Assert<Equal<ScrollArea.Root.State, Public.ScrollAreaRootState>>,
  Assert<Equal<ScrollArea.Viewport.Props, Public.ScrollAreaViewportProps>>,
  Assert<Equal<ScrollArea.Viewport.State, Public.ScrollAreaViewportState>>,
  Assert<Equal<ScrollArea.Content.Props, Public.ScrollAreaContentProps>>,
  Assert<Equal<ScrollArea.Content.State, Public.ScrollAreaContentState>>,
  Assert<Equal<ScrollArea.Scrollbar.Props, Public.ScrollAreaScrollbarProps>>,
  Assert<Equal<ScrollArea.Scrollbar.State, Public.ScrollAreaScrollbarState>>,
  Assert<Equal<ScrollArea.Thumb.Props, Public.ScrollAreaThumbProps>>,
  Assert<Equal<ScrollArea.Thumb.State, Public.ScrollAreaThumbState>>,
  Assert<Equal<ScrollArea.Corner.Props, Public.ScrollAreaCornerProps>>,
  Assert<Equal<ScrollArea.Corner.State, Public.ScrollAreaCornerState>>,
  Assert<Equal<Public.ScrollAreaRootProps, Upstream.ScrollAreaRootProps>>,
  Assert<Equal<Public.ScrollAreaRootState, Upstream.ScrollAreaRootState>>,
  Assert<Equal<Public.ScrollAreaViewportProps, Upstream.ScrollAreaViewportProps>>,
  Assert<Equal<Public.ScrollAreaViewportState, Upstream.ScrollAreaViewportState>>,
  Assert<Equal<Public.ScrollAreaContentProps, Upstream.ScrollAreaContentProps>>,
  Assert<Equal<Public.ScrollAreaContentState, Upstream.ScrollAreaContentState>>,
  Assert<Equal<Public.ScrollAreaScrollbarProps, Upstream.ScrollAreaScrollbarProps>>,
  Assert<Equal<Public.ScrollAreaScrollbarState, Upstream.ScrollAreaScrollbarState>>,
  Assert<Equal<Public.ScrollAreaThumbProps, Upstream.ScrollAreaThumbProps>>,
  Assert<Equal<Public.ScrollAreaThumbState, Upstream.ScrollAreaThumbState>>,
  Assert<Equal<Public.ScrollAreaCornerProps, Upstream.ScrollAreaCornerProps>>,
  Assert<Equal<Public.ScrollAreaCornerState, Upstream.ScrollAreaCornerState>>,
  Assert<Equal<Public.HiddenState, Upstream.HiddenState>>,
  Assert<Equal<Public.OverflowEdges, Upstream.OverflowEdges>>,
  Assert<Equal<Public.Size, Upstream.Size>>,
  Assert<Equal<Public.Coords, Upstream.Coords>>,
  Assert<Equal<ComponentRef<typeof ScrollArea.Root>, HTMLDivElement>>,
  Assert<Equal<ComponentRef<typeof ScrollArea.Viewport>, HTMLDivElement>>,
  Assert<Equal<ComponentRef<typeof ScrollArea.Content>, HTMLDivElement>>,
  Assert<Equal<ComponentRef<typeof ScrollArea.Scrollbar>, HTMLDivElement>>,
  Assert<Equal<ComponentRef<typeof ScrollArea.Thumb>, HTMLDivElement>>,
  Assert<Equal<ComponentRef<typeof ScrollArea.Corner>, HTMLDivElement>>,
  Assert<Equal<ScrollArea.Thumb.State['orientation'], 'vertical' | 'horizontal'>>,
  Assert<Equal<ScrollArea.Thumb.State['scrolling'], boolean>>,
  Assert<Equal<keyof ScrollArea.Corner.State, never>>
]

export function ScrollAreaTypeExample() {
  return (
    <ScrollArea.Root
      overflowEdgeThreshold={{ xStart: 12, yEnd: 20 }}
      ref={createRef<HTMLDivElement>()}
      className={(state) => (state.cornerHidden ? 'no-corner' : undefined)}
      style={(state) => ({ opacity: state.scrolling ? 0.9 : 1 })}
    >
      <ScrollArea.Viewport
        ref={createRef<HTMLDivElement>()}
        render={<div />}
        onScroll={(event) => {
          const element: HTMLDivElement = event.currentTarget
          void element
        }}
      >
        <ScrollArea.Content
          ref={createRef<HTMLDivElement>()}
          render={(props, state) => <div {...props} title={String(state.hasOverflowY)} />}
        />
      </ScrollArea.Viewport>
      <ScrollArea.Scrollbar
        ref={createRef<HTMLDivElement>()}
        orientation="horizontal"
        keepMounted
        className={(state) => (state.hovering ? state.orientation : undefined)}
      >
        <ScrollArea.Thumb
          ref={createRef<HTMLDivElement>()}
          style={(state) => ({ opacity: state.orientation ? 1 : 0 })}
          onPointerDown={(event) => event.preventBaseUIHandler()}
        />
      </ScrollArea.Scrollbar>
      <ScrollArea.Corner ref={createRef<HTMLDivElement>()} style={() => ({ opacity: 0.8 })} />
    </ScrollArea.Root>
  )
}
function rejectedContracts() {
  // @ts-expect-error Helper types are type-only, not runtime exports.
  const hidden = Public.HiddenState
  // @ts-expect-error Helper types are type-only, not runtime exports.
  const edges = Public.OverflowEdges
  // @ts-expect-error Helper types are type-only, not runtime exports.
  const size = Public.Size
  // @ts-expect-error Helper types are type-only, not runtime exports.
  const coords = Public.Coords
  // @ts-expect-error No convenience alias.
  const bar = ScrollArea.ScrollBar
  // @ts-expect-error Orientation belongs to Scrollbar, not Root.
  const root = <ScrollArea.Root orientation="vertical" />
  // @ts-expect-error No controlled value facade.
  const value = <ScrollArea.Root value={10} />
  // @ts-expect-error No invented callback.
  const change = <ScrollArea.Root onValueChange={() => {}} />
  // @ts-expect-error No styling variants.
  const variant = <ScrollArea.Thumb variant="thin" />
  // @ts-expect-error Orientation is native Scrollbar state, not a Thumb prop.
  const thumb = <ScrollArea.Thumb orientation="horizontal" />
  // @ts-expect-error Numeric or partial numeric edges only.
  const threshold = <ScrollArea.Root overflowEdgeThreshold={{ yStart: '10' }} />
  // @ts-expect-error Corner has no keepMounted API.
  const corner = <ScrollArea.Corner keepMounted />
  // @ts-expect-error All native refs target divs.
  const ref = <ScrollArea.Root ref={createRef<HTMLButtonElement>()} />
  // @ts-expect-error Corner state is empty.
  const state = <ScrollArea.Corner className={(next) => String(next.scrolling)} />
  return [
    hidden,
    edges,
    size,
    coords,
    bar,
    root,
    value,
    change,
    variant,
    thumb,
    threshold,
    corner,
    ref,
    state
  ]
}
void rejectedContracts
