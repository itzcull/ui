import { createRef, type ComponentPropsWithRef, type ComponentRef } from 'react'
import { ToggleGroup as UpstreamToggleGroup } from '@base-ui/react/toggle-group'
import type * as Upstream from '@base-ui/react/toggle-group'
import type * as UpstreamDirection from '@base-ui/react/direction-provider'
import { ToggleGroup } from '@cullenlabs/ui/toggle-group'
import type * as Public from '@cullenlabs/ui/toggle-group'
import type * as Direction from '@cullenlabs/ui/direction-provider'

type Assert<T extends true> = T
type Equal<A, B> =
  (<T>() => T extends A ? 1 : 2) extends <T>() => T extends B ? 1 : 2 ? true : false

export type ToggleGroupContract = [
  Assert<Equal<keyof typeof Public, keyof typeof Upstream>>,
  Assert<Equal<typeof ToggleGroup, typeof UpstreamToggleGroup>>,
  Assert<Equal<ToggleGroup.Props<'one'>, Public.ToggleGroupProps<'one'>>>,
  Assert<Equal<ToggleGroup.Props, UpstreamToggleGroup.Props>>,
  Assert<Equal<ToggleGroup.Props<'one'>, Upstream.ToggleGroupProps<'one'>>>,
  Assert<
    Equal<
      ComponentPropsWithRef<typeof ToggleGroup<'one'>>,
      ComponentPropsWithRef<typeof UpstreamToggleGroup<'one'>>
    >
  >,
  Assert<Equal<ComponentRef<typeof ToggleGroup>, HTMLDivElement>>,
  Assert<Equal<ToggleGroup.State, UpstreamToggleGroup.State>>,
  Assert<Equal<Public.ToggleGroupState, Upstream.ToggleGroupState>>,
  Assert<Equal<ToggleGroup.ChangeEventReason, 'none'>>,
  Assert<Equal<ToggleGroup.ChangeEventReason, UpstreamToggleGroup.ChangeEventReason>>,
  Assert<Equal<ToggleGroup.ChangeEventDetails, UpstreamToggleGroup.ChangeEventDetails>>,
  Assert<Equal<Public.ToggleGroupChangeEventReason, Upstream.ToggleGroupChangeEventReason>>,
  Assert<Equal<Public.ToggleGroupChangeEventDetails, Upstream.ToggleGroupChangeEventDetails>>,
  Assert<Equal<typeof Direction, typeof UpstreamDirection>>,
  Assert<Equal<Direction.DirectionProviderProps, UpstreamDirection.DirectionProviderProps>>,
  Assert<Equal<Direction.DirectionProvider.Props, UpstreamDirection.DirectionProvider.Props>>,
  Assert<Equal<Direction.TextDirection, UpstreamDirection.TextDirection>>
]

export function ToggleGroupTypeExample() {
  const value: readonly ('one' | 'two')[] = ['one']
  const props: Public.ToggleGroupProps<'one' | 'two'> = { defaultValue: value }
  return (
    <>
      <ToggleGroup<'one' | 'two'>
        {...props}
        value={value}
        ref={createRef<HTMLDivElement>()}
        disabled={false}
        loopFocus={false}
        multiple
        orientation="vertical"
        title="Caller"
        render={<div />}
        onValueChange={(next, details) => {
          const values: ('one' | 'two')[] = next
          const reason: 'none' = details.reason
          void values
          void reason
          details.cancel()
        }}
        onKeyDown={(event) => {
          const element: HTMLDivElement = event.currentTarget
          void element
          event.preventBaseUIHandler()
        }}
        className={(state) => (state.disabled ? 'disabled' : state.orientation)}
        style={(state) => ({ gap: state.multiple ? 8 : 0 })}
      />
      <ToggleGroup
        value={['inferred'] as const}
        onValueChange={(next) => {
          const value: 'inferred'[] = next
          void value
        }}
        render={(props, state) => <div {...props} title={String(state.multiple)} />}
      />
    </>
  )
}
function rejectedContracts() {
  // @ts-expect-error String-constrained generic values cannot become numbers.
  const numeric = <ToggleGroup<number> value={[1]} />
  // @ts-expect-error Explicit literals cannot widen.
  const literal = <ToggleGroup<'one'> value={['two']} />
  // @ts-expect-error Named props retain the literal constraint.
  const named: Public.ToggleGroupProps<'one'> = { defaultValue: ['two'] }
  // @ts-expect-error Array contract, including single-selection mode.
  const scalar = <ToggleGroup value="one" />
  // @ts-expect-error Group has no variant option; style individual Toggles.
  const variant = <ToggleGroup variant="outline" />
  // @ts-expect-error Group has no size option.
  const size = <ToggleGroup size="sm" />
  // @ts-expect-error Spacing belongs to caller CSS/style.
  const spacing = <ToggleGroup spacing={2} />
  // @ts-expect-error Not a form control.
  const name = <ToggleGroup name="format" />
  // @ts-expect-error No required validation on this div.
  const required = <ToggleGroup required />
  // @ts-expect-error No form owner prop on this div.
  const form = <ToggleGroup form="draft" />
  // @ts-expect-error No nativeButton prop on the Group.
  const button = <ToggleGroup nativeButton />
  // @ts-expect-error There is no synthetic Root part.
  const root = <ToggleGroup.Root />
  // @ts-expect-error Children are the independent Toggle family, not a Group Item.
  const item = <ToggleGroup.Item />
  // @ts-expect-error Native state does not contain selected values.
  const state = <ToggleGroup className={(state) => state.value} />
  // @ts-expect-error Group ref targets a div, not a button.
  const ref = <ToggleGroup ref={createRef<HTMLButtonElement>()} />
  return [
    numeric,
    literal,
    named,
    scalar,
    variant,
    size,
    spacing,
    name,
    required,
    form,
    button,
    root,
    item,
    state,
    ref
  ]
}
void rejectedContracts
