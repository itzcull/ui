import { createRef, type ComponentRef, type ComponentPropsWithRef } from 'react'
import { Toolbar as UpstreamToolbar } from '@base-ui/react/toolbar'
import type * as Upstream from '@base-ui/react/toolbar'
import { Toolbar, type Orientation } from '@cullenlabs/ui/toolbar'
import type * as Public from '@cullenlabs/ui/toolbar'
import { DirectionProvider, useDirection } from '@cullenlabs/ui/direction-provider'
import type * as Direction from '@cullenlabs/ui/direction-provider'
import type * as RawDirection from '@base-ui/react/direction-provider'

export type Assert<T extends true> = T
export type Equal<A, B> =
  (<T>() => T extends A ? 1 : 2) extends <T>() => T extends B ? 1 : 2 ? true : false
export type ToolbarContract = [
  Assert<Equal<keyof typeof Public, keyof typeof Upstream>>,
  Assert<Equal<keyof typeof Toolbar, keyof typeof UpstreamToolbar>>,
  Assert<
    Equal<
      ComponentPropsWithRef<typeof Toolbar.Root>,
      ComponentPropsWithRef<typeof UpstreamToolbar.Root>
    >
  >,
  Assert<
    Equal<
      ComponentPropsWithRef<typeof Toolbar.Group>,
      ComponentPropsWithRef<typeof UpstreamToolbar.Group>
    >
  >,
  Assert<
    Equal<
      ComponentPropsWithRef<typeof Toolbar.Button>,
      ComponentPropsWithRef<typeof UpstreamToolbar.Button>
    >
  >,
  Assert<
    Equal<
      ComponentPropsWithRef<typeof Toolbar.Link>,
      ComponentPropsWithRef<typeof UpstreamToolbar.Link>
    >
  >,
  Assert<
    Equal<
      ComponentPropsWithRef<typeof Toolbar.Input>,
      ComponentPropsWithRef<typeof UpstreamToolbar.Input>
    >
  >,
  Assert<
    Equal<
      ComponentPropsWithRef<typeof Toolbar.Separator>,
      ComponentPropsWithRef<typeof UpstreamToolbar.Separator>
    >
  >,
  Assert<Equal<Orientation, Toolbar.Orientation>>,
  Assert<Equal<Toolbar.Root.Orientation, Public.ToolbarRootOrientation>>,
  Assert<Equal<Toolbar.Root.ItemMetadata, Public.ToolbarRootItemMetadata>>,
  Assert<Equal<keyof Toolbar.Root.ItemMetadata, 'focusableWhenDisabled' | 'disabled'>>,
  Assert<Equal<Toolbar.Root.Props, Public.ToolbarRootProps>>,
  Assert<Equal<Toolbar.Root.State, Public.ToolbarRootState>>,
  Assert<Equal<Toolbar.Group.Props, Public.ToolbarGroupProps>>,
  Assert<Equal<Toolbar.Group.State, Public.ToolbarGroupState>>,
  Assert<Equal<Toolbar.Button.Props, Public.ToolbarButtonProps>>,
  Assert<Equal<Toolbar.Button.State, Public.ToolbarButtonState>>,
  Assert<Equal<Toolbar.Link.Props, Public.ToolbarLinkProps>>,
  Assert<Equal<Toolbar.Link.State, Public.ToolbarLinkState>>,
  Assert<Equal<Toolbar.Input.Props, Public.ToolbarInputProps>>,
  Assert<Equal<Toolbar.Input.State, Public.ToolbarInputState>>,
  Assert<Equal<Toolbar.Separator.Props, Public.ToolbarSeparatorProps>>,
  Assert<Equal<Toolbar.Separator.State, Public.ToolbarSeparatorState>>,
  Assert<Equal<Public.ToolbarRootProps, Upstream.ToolbarRootProps>>,
  Assert<Equal<Public.ToolbarRootState, Upstream.ToolbarRootState>>,
  Assert<Equal<Public.ToolbarRootOrientation, Upstream.ToolbarRootOrientation>>,
  Assert<Equal<Public.ToolbarRootItemMetadata, Upstream.ToolbarRootItemMetadata>>,
  Assert<Equal<Public.ToolbarGroupProps, Upstream.ToolbarGroupProps>>,
  Assert<Equal<Public.ToolbarGroupState, Upstream.ToolbarGroupState>>,
  Assert<Equal<Public.ToolbarButtonProps, Upstream.ToolbarButtonProps>>,
  Assert<Equal<Public.ToolbarButtonState, Upstream.ToolbarButtonState>>,
  Assert<Equal<Public.ToolbarLinkProps, Upstream.ToolbarLinkProps>>,
  Assert<Equal<Public.ToolbarLinkState, Upstream.ToolbarLinkState>>,
  Assert<Equal<Public.ToolbarInputProps, Upstream.ToolbarInputProps>>,
  Assert<Equal<Public.ToolbarInputState, Upstream.ToolbarInputState>>,
  Assert<Equal<Public.ToolbarSeparatorProps, Upstream.ToolbarSeparatorProps>>,
  Assert<Equal<Public.ToolbarSeparatorState, Upstream.ToolbarSeparatorState>>,
  Assert<Equal<ComponentRef<typeof Toolbar.Root>, HTMLDivElement>>,
  Assert<Equal<ComponentRef<typeof Toolbar.Group>, HTMLDivElement>>,
  Assert<Equal<ComponentRef<typeof Toolbar.Button>, HTMLButtonElement>>,
  Assert<Equal<ComponentRef<typeof Toolbar.Link>, HTMLAnchorElement>>,
  Assert<Equal<ComponentRef<typeof Toolbar.Input>, HTMLInputElement>>,
  Assert<Equal<ComponentRef<typeof Toolbar.Separator>, HTMLDivElement>>,
  Assert<Equal<Toolbar.Input.Props['size'], number | undefined>>,
  Assert<Equal<typeof DirectionProvider, typeof RawDirection.DirectionProvider>>,
  Assert<Equal<typeof useDirection, typeof RawDirection.useDirection>>,
  Assert<Equal<Direction.DirectionProviderProps, RawDirection.DirectionProviderProps>>,
  Assert<Equal<Direction.TextDirection, RawDirection.TextDirection>>,
  Assert<Equal<DirectionProvider.Props, RawDirection.DirectionProvider.Props>>,
  Assert<Equal<DirectionProvider.State, RawDirection.DirectionProvider.State>>
]

export function ToolbarTypeExample() {
  return (
    <Toolbar.Root
      ref={createRef<HTMLDivElement>()}
      orientation="vertical"
      loopFocus={false}
      style={(state) => ({ opacity: state.disabled ? 0.5 : 1 })}
    >
      <Toolbar.Group
        disabled
        ref={createRef<HTMLDivElement>()}
        render={(props, state) => <div {...props} title={state.orientation} />}
      >
        <Toolbar.Button
          ref={createRef<HTMLButtonElement>()}
          nativeButton
          focusableWhenDisabled
          render={<button />}
          className={(state) => (state.focusable ? 'focusable' : undefined)}
          onKeyDown={(event) => event.preventBaseUIHandler()}
        >
          Save
        </Toolbar.Button>
        <Toolbar.Link
          ref={createRef<HTMLAnchorElement>()}
          href="/help"
          style={(state) => ({ opacity: state.orientation === 'vertical' ? 1 : 0.5 })}
        >
          Help
        </Toolbar.Link>
      </Toolbar.Group>
      <Toolbar.Separator
        ref={createRef<HTMLDivElement>()}
        style={(state) => ({ opacity: state.orientation === 'horizontal' ? 1 : 0.5 })}
      />
      <Toolbar.Input
        ref={createRef<HTMLInputElement>()}
        size={12}
        defaultValue="Draft"
        name="title"
        onChange={(event) => {
          const input: HTMLInputElement = event.currentTarget
          void input
        }}
        style={(state) => ({ opacity: state.disabled ? 0.5 : 1 })}
      />
    </Toolbar.Root>
  )
}
function rejectedContracts() {
  // @ts-expect-error Orientation is type-only, not a runtime export.
  const orientation = Public.Orientation
  // @ts-expect-error Orientation is type-only on the namespace too.
  const member = Toolbar.Orientation
  // @ts-expect-error Item metadata requires an explicit disabled state.
  const metadata: Toolbar.Root.ItemMetadata = { focusableWhenDisabled: true }
  // @ts-expect-error Link is not a disabled button.
  const link = <Toolbar.Link disabled />
  // @ts-expect-error Link state contains only orientation.
  const linkState = <Toolbar.Link className={(state) => String(state.disabled)} />
  // @ts-expect-error Toolbar Input is native, not Base UI Input/Field.Control.
  const change = <Toolbar.Input onValueChange={() => {}} />
  // @ts-expect-error Numeric native size is not a style option.
  const size = <Toolbar.Input size="sm" />
  // @ts-expect-error Toolbar owns no selection state.
  const value = <Toolbar.Root onValueChange={() => {}} />
  // @ts-expect-error No invented style options.
  const variant = <Toolbar.Button variant="outline" />
  // @ts-expect-error Group is not ToggleGroup.
  const group = <Toolbar.Group value={['bold']} />
  // @ts-expect-error Wrong native ref.
  const ref = <Toolbar.Link ref={createRef<HTMLButtonElement>()} />
  // @ts-expect-error No injected composition API.
  const items = <Toolbar.Root items={[]} />
  // @ts-expect-error No wrapper direction values.
  const direction = <DirectionProvider direction="auto" />
  return [
    orientation,
    member,
    metadata,
    link,
    linkState,
    change,
    size,
    value,
    variant,
    group,
    ref,
    items,
    direction
  ]
}
void rejectedContracts
