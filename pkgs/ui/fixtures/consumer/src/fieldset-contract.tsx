import { createRef, type ComponentRef } from 'react'
import { Fieldset as UpstreamFieldset } from '@base-ui/react/fieldset'
import type * as Upstream from '@base-ui/react/fieldset'
import { Fieldset } from '@cullenlabs/ui/fieldset'
import type * as Public from '@cullenlabs/ui/fieldset'

type Assert<T extends true> = T
type Equal<A, B> =
  (<T>() => T extends A ? 1 : 2) extends <T>() => T extends B ? 1 : 2 ? true : false

export type FieldsetContract = [
  Assert<Equal<keyof typeof Public, keyof typeof Upstream>>,
  Assert<Equal<keyof typeof Fieldset, 'Root' | 'Legend'>>,
  Assert<Equal<typeof Fieldset.Root, typeof UpstreamFieldset.Root>>,
  Assert<Equal<typeof Fieldset.Legend, typeof UpstreamFieldset.Legend>>,
  Assert<Equal<Fieldset.Root.Props, UpstreamFieldset.Root.Props>>,
  Assert<Equal<Fieldset.Root.State, UpstreamFieldset.Root.State>>,
  Assert<Equal<Fieldset.Legend.Props, UpstreamFieldset.Legend.Props>>,
  Assert<Equal<Fieldset.Legend.State, UpstreamFieldset.Legend.State>>,
  Assert<Equal<Public.FieldsetRootProps, Upstream.FieldsetRootProps>>,
  Assert<Equal<Public.FieldsetRootState, Upstream.FieldsetRootState>>,
  Assert<Equal<Public.FieldsetLegendProps, Upstream.FieldsetLegendProps>>,
  Assert<Equal<Public.FieldsetLegendState, Upstream.FieldsetLegendState>>,
  Assert<Equal<ComponentRef<typeof Fieldset.Root>, HTMLElement>>,
  Assert<Equal<ComponentRef<typeof Fieldset.Legend>, HTMLDivElement>>
]

function rejectedContracts() {
  // @ts-expect-error No implicit fields or options composition.
  const options = <Fieldset.Root options={['email']} />
  // @ts-expect-error There is no Root presentation variant.
  const variant = <Fieldset.Root variant="outline" />
  // @ts-expect-error The native FieldLegend helper's variant is not a Base UI option.
  const legendVariant = <Fieldset.Legend variant="label" />
  // @ts-expect-error There is no size recipe option.
  const size = <Fieldset.Root size="sm" />
  // @ts-expect-error There is no orientation recipe option.
  const orientation = <Fieldset.Root orientation="horizontal" />
  // @ts-expect-error The caller owns disabled state, not an invented change lifecycle.
  const change = <Fieldset.Root onDisabledChange={() => {}} />
  // @ts-expect-error Legend requires an HTML div-compatible ref, not an SVG ref.
  const ref = <Fieldset.Legend ref={createRef<SVGSVGElement>()} />
  // @ts-expect-error No old native helper alias in this namespace.
  const native = <Fieldset.FieldSet />
  // @ts-expect-error No implicitly inserted legend prop.
  const label = <Fieldset.Root legend="Address" />
  return [options, variant, legendVariant, size, orientation, change, ref, native, label]
}
void rejectedContracts
