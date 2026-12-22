import { createRef, type ComponentPropsWithRef, type ComponentRef } from 'react'
import { Toggle as UpstreamToggle } from '@base-ui/react/toggle'
import type * as Upstream from '@base-ui/react/toggle'
import { Toggle, type ToggleVariants } from '@cullenlabs/ui/toggle'
import type * as Public from '@cullenlabs/ui/toggle'
import type { RecipeVariants } from '@vanilla-extract/recipes'
import type { toggle } from '../../../src/components/toggle/toggle.css.ts'

type Assert<T extends true> = T
type Equal<A, B> =
  (<T>() => T extends A ? 1 : 2) extends <T>() => T extends B ? 1 : 2 ? true : false
type Materialize<T> = { [K in keyof T]: T[K] }

export type ToggleContract = [
  Assert<Equal<keyof typeof Public, keyof typeof Upstream>>,
  Assert<Equal<ToggleVariants, NonNullable<RecipeVariants<typeof toggle>>>>,
  Assert<Equal<ToggleVariants['variant'], 'default' | 'outline' | undefined>>,
  Assert<Equal<ToggleVariants['size'], 'default' | 'sm' | 'lg' | undefined>>,
  Assert<Equal<Toggle.Props<'bold'>, Public.ToggleProps<'bold'>>>,
  Assert<Equal<Toggle.Props, Public.ToggleProps<string>>>,
  Assert<Equal<Toggle.Props<'bold'>['value'], 'bold' | undefined>>,
  Assert<Equal<Pick<Toggle.Props, keyof ToggleVariants>, ToggleVariants>>,
  Assert<
    Equal<
      Materialize<Omit<Toggle.Props<'bold'>, keyof ToggleVariants>>,
      Materialize<UpstreamToggle.Props<'bold'>>
    >
  >,
  Assert<
    Equal<
      Materialize<Omit<ComponentPropsWithRef<typeof Toggle<'bold'>>, keyof ToggleVariants>>,
      Materialize<ComponentPropsWithRef<typeof UpstreamToggle<'bold'>>>
    >
  >,
  Assert<Equal<ComponentRef<typeof Toggle>, HTMLButtonElement>>,
  Assert<Equal<Toggle.State, UpstreamToggle.State>>,
  Assert<Equal<Public.ToggleState, Upstream.ToggleState>>,
  Assert<Equal<Toggle.ChangeEventReason, UpstreamToggle.ChangeEventReason>>,
  Assert<Equal<Toggle.ChangeEventDetails, UpstreamToggle.ChangeEventDetails>>,
  Assert<Equal<Public.ToggleChangeEventReason, Upstream.ToggleChangeEventReason>>,
  Assert<Equal<Public.ToggleChangeEventDetails, Upstream.ToggleChangeEventDetails>>
]

export function ToggleTypeExample() {
  const props: Toggle.Props<'bold' | 'italic'> = { value: 'bold', variant: 'outline', size: 'lg' }
  return (
    <>
      <Toggle<'bold' | 'italic'>
        {...props}
        ref={createRef<HTMLButtonElement>()}
        nativeButton
        render={<button />}
        name="format"
        title="Formatting"
        onClick={(event) => {
          const button: HTMLButtonElement = event.currentTarget
          void button
          event.preventBaseUIHandler()
        }}
        onPressedChange={(pressed, details) => {
          const state: boolean = pressed
          const reason: 'none' = details.reason
          void state
          void reason
          details.cancel()
        }}
        className={(state) => (state.pressed ? 'pressed' : undefined)}
        style={(state) => ({ opacity: state.disabled ? 0.5 : 1 })}
      >
        Bold
      </Toggle>
      <Toggle
        value="inferred"
        render={(props, state) => <button {...props} title={String(state.pressed)} />}
      />
    </>
  )
}
function rejectedContracts() {
  // @ts-expect-error Values must remain strings.
  const numeric = <Toggle<number> value={1} />
  // @ts-expect-error Explicit literal values cannot widen.
  const literal = <Toggle<'bold'> value="italic" />
  // @ts-expect-error Named props retain the literal value.
  const named: Public.ToggleProps<'bold'> = { value: 'italic' }
  // @ts-expect-error Only evidenced variants.
  const variant = <Toggle variant="ghost" />
  // @ts-expect-error Only evidenced sizes.
  const size = <Toggle size="icon" />
  // @ts-expect-error No compound Root API.
  const root = <Toggle.Root />
  // @ts-expect-error No wrapper state options.
  const state = <Toggle className={(value) => value.variant} />
  // @ts-expect-error Native button ref is not an input.
  const ref = <Toggle ref={createRef<HTMLInputElement>()} />
  return [numeric, literal, named, variant, size, root, state, ref]
}
void rejectedContracts
