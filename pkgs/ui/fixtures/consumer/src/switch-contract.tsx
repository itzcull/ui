import { createRef, type ComponentPropsWithRef, type ComponentRef } from 'react'
import { Switch as UpstreamSwitch } from '@base-ui/react/switch'
import type * as Upstream from '@base-ui/react/switch'
import { Switch, type SwitchVariants } from '@cullenlabs/ui/switch'
import type * as Public from '@cullenlabs/ui/switch'
import type { RecipeVariants } from '@vanilla-extract/recipes'
import type { switchRoot } from '../../../src/components/switch/switch.css.ts'

type Assert<T extends true> = T
type Equal<A, B> =
  (<T>() => T extends A ? 1 : 2) extends <T>() => T extends B ? 1 : 2 ? true : false
type Materialize<T> = { [K in keyof T]: T[K] }

export type SwitchContract = [
  Assert<Equal<keyof typeof Public, keyof typeof Upstream>>,
  Assert<Equal<keyof typeof Switch, 'Root' | 'Thumb'>>,
  Assert<Equal<SwitchVariants, NonNullable<RecipeVariants<typeof switchRoot>>>>,
  Assert<Equal<SwitchVariants['size'], 'default' | 'sm' | undefined>>,
  Assert<Equal<Switch.Root.Props, Public.SwitchRootProps>>,
  Assert<Equal<Pick<Switch.Root.Props, keyof SwitchVariants>, SwitchVariants>>,
  Assert<
    Equal<
      Materialize<Omit<Switch.Root.Props, keyof SwitchVariants>>,
      Materialize<UpstreamSwitch.Root.Props>
    >
  >,
  Assert<
    Equal<
      Materialize<Omit<ComponentPropsWithRef<typeof Switch.Root>, keyof SwitchVariants>>,
      Materialize<ComponentPropsWithRef<typeof UpstreamSwitch.Root>>
    >
  >,
  Assert<Equal<ComponentRef<typeof Switch.Root>, HTMLElement>>,
  Assert<Equal<ComponentRef<typeof Switch.Thumb>, HTMLSpanElement>>,
  Assert<Equal<Switch.Root.State, UpstreamSwitch.Root.State>>,
  Assert<Equal<Public.SwitchRootState, Upstream.SwitchRootState>>,
  Assert<Equal<Switch.Root.ChangeEventReason, UpstreamSwitch.Root.ChangeEventReason>>,
  Assert<Equal<Switch.Root.ChangeEventDetails, UpstreamSwitch.Root.ChangeEventDetails>>,
  Assert<Equal<Public.SwitchRootChangeEventReason, Upstream.SwitchRootChangeEventReason>>,
  Assert<Equal<Public.SwitchRootChangeEventDetails, Upstream.SwitchRootChangeEventDetails>>,
  Assert<Equal<typeof Switch.Thumb, typeof UpstreamSwitch.Thumb>>,
  Assert<Equal<Switch.Thumb.Props, UpstreamSwitch.Thumb.Props>>,
  Assert<Equal<Public.SwitchThumbProps, Upstream.SwitchThumbProps>>,
  Assert<Equal<Switch.Thumb.State, UpstreamSwitch.Thumb.State>>,
  Assert<Equal<Public.SwitchThumbState, Upstream.SwitchThumbState>>
]

export function SwitchTypeExample() {
  return (
    <Switch.Root
      size="sm"
      ref={createRef<HTMLElement>()}
      inputRef={createRef<HTMLInputElement>()}
      nativeButton
      render={<button />}
      name="setting"
      value="yes"
      uncheckedValue="no"
      required
      onCheckedChange={(_checked, details) => {
        const reason: 'none' = details.reason
        void reason
        details.cancel()
      }}
      className={(state) => (state.checked ? 'checked' : undefined)}
      style={(state) => ({ opacity: state.disabled ? 0.5 : 1 })}
    >
      <Switch.Thumb
        ref={createRef<HTMLSpanElement>()}
        render={(props, state) => <span {...props} title={String(state.checked)} />}
      />
    </Switch.Root>
  )
}
function rejectedContracts() {
  // @ts-expect-error Only evidenced Root sizes.
  const size = <Switch.Root size="lg" />
  // @ts-expect-error Size belongs only to Root.
  const thumb = <Switch.Thumb size="sm" />
  // @ts-expect-error No invented variant.
  const variant = <Switch.Root variant="default" />
  // @ts-expect-error The installed API omits native onChange.
  const change = <Switch.Root onChange={() => {}} />
  // @ts-expect-error No generic Switch API.
  const generic = <Switch.Root<boolean> />
  // @ts-expect-error Size is not native state.
  const state = <Switch.Root className={(value) => value.size} />
  // @ts-expect-error No injected-content convenience.
  const icon = <Switch.Root icon="check" />
  return [size, thumb, variant, change, generic, state, icon]
}
void rejectedContracts
