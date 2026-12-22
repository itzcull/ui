import { createRef, type ComponentRef, type ReactNode } from 'react'
import { Meter as UpstreamMeter } from '@base-ui/react/meter'
import type * as Upstream from '@base-ui/react/meter'
import { Meter } from '@cullenlabs/ui/meter'
import type * as Public from '@cullenlabs/ui/meter'

type Assert<T extends true> = T
type Equal<A, B> =
  (<T>() => T extends A ? 1 : 2) extends <T>() => T extends B ? 1 : 2 ? true : false

export type MeterContract = [
  Assert<Equal<keyof typeof Public, keyof typeof Upstream>>,
  Assert<Equal<keyof typeof Meter, 'Root' | 'Track' | 'Indicator' | 'Value' | 'Label'>>,
  Assert<Equal<typeof Meter.Root, typeof UpstreamMeter.Root>>,
  Assert<Equal<Meter.Root.Props, UpstreamMeter.Root.Props>>,
  Assert<Equal<Public.MeterRootProps, Upstream.MeterRootProps>>,
  Assert<Equal<Meter.Root.State, UpstreamMeter.Root.State>>,
  Assert<Equal<Public.MeterRootState, Upstream.MeterRootState>>,
  Assert<Equal<keyof Meter.Root.State, never>>,
  Assert<Equal<ComponentRef<typeof Meter.Root>, HTMLDivElement>>,
  Assert<Equal<typeof Meter.Track, typeof UpstreamMeter.Track>>,
  Assert<Equal<Meter.Track.Props, UpstreamMeter.Track.Props>>,
  Assert<Equal<Public.MeterTrackProps, Upstream.MeterTrackProps>>,
  Assert<Equal<Meter.Track.State, UpstreamMeter.Track.State>>,
  Assert<Equal<Public.MeterTrackState, Upstream.MeterTrackState>>,
  Assert<Equal<keyof Meter.Track.State, never>>,
  Assert<Equal<ComponentRef<typeof Meter.Track>, HTMLDivElement>>,
  Assert<Equal<typeof Meter.Indicator, typeof UpstreamMeter.Indicator>>,
  Assert<Equal<Meter.Indicator.Props, UpstreamMeter.Indicator.Props>>,
  Assert<Equal<Public.MeterIndicatorProps, Upstream.MeterIndicatorProps>>,
  Assert<Equal<Meter.Indicator.State, UpstreamMeter.Indicator.State>>,
  Assert<Equal<Public.MeterIndicatorState, Upstream.MeterIndicatorState>>,
  Assert<Equal<keyof Meter.Indicator.State, never>>,
  Assert<Equal<ComponentRef<typeof Meter.Indicator>, HTMLDivElement>>,
  Assert<Equal<typeof Meter.Value, typeof UpstreamMeter.Value>>,
  Assert<Equal<Meter.Value.Props, UpstreamMeter.Value.Props>>,
  Assert<Equal<Public.MeterValueProps, Upstream.MeterValueProps>>,
  Assert<Equal<Meter.Value.State, UpstreamMeter.Value.State>>,
  Assert<Equal<Public.MeterValueState, Upstream.MeterValueState>>,
  Assert<Equal<keyof Meter.Value.State, never>>,
  Assert<Equal<ComponentRef<typeof Meter.Value>, HTMLSpanElement>>,
  Assert<Equal<typeof Meter.Label, typeof UpstreamMeter.Label>>,
  Assert<Equal<Meter.Label.Props, UpstreamMeter.Label.Props>>,
  Assert<Equal<Public.MeterLabelProps, Upstream.MeterLabelProps>>,
  Assert<Equal<Meter.Label.State, UpstreamMeter.Label.State>>,
  Assert<Equal<Public.MeterLabelState, Upstream.MeterLabelState>>,
  Assert<Equal<keyof Meter.Label.State, never>>,
  Assert<Equal<ComponentRef<typeof Meter.Label>, HTMLSpanElement>>,
  Assert<
    Equal<
      Meter.Value.Props['children'],
      null | undefined | ((formattedValue: string, value: number) => ReactNode)
    >
  >
]

function rejectedContracts() {
  // @ts-expect-error Root requires a scalar value.
  const missing = <Meter.Root />
  // @ts-expect-error Meter has no indeterminate null value.
  const nullValue = <Meter.Root value={null} />
  // @ts-expect-error Meter is display-only, with no uncontrolled default.
  const defaultValue = <Meter.Root value={10} defaultValue={5} />
  // @ts-expect-error No presentation variants are added.
  const variant = <Meter.Root value={10} variant="default" />
  // @ts-expect-error No size recipe is added.
  const size = <Meter.Root value={10} size="sm" />
  // @ts-expect-error No orientation option is installed.
  const orientation = <Meter.Root value={10} orientation="vertical" />
  // @ts-expect-error Meter is not an interactive control.
  const disabled = <Meter.Root value={10} disabled />
  // @ts-expect-error Native meter thresholds are not this API.
  const low = <Meter.Root value={10} low={5} />
  // @ts-expect-error No high threshold is installed.
  const high = <Meter.Root value={10} high={90} />
  // @ts-expect-error No optimum threshold is installed.
  const optimum = <Meter.Root value={10} optimum={50} />
  // @ts-expect-error The caller owns updates; there is no value lifecycle.
  const change = <Meter.Root value={10} onValueChange={() => {}} />
  // @ts-expect-error Meter has no actions handle.
  const actions = <Meter.Root value={10} actionsRef={createRef()} />
  // @ts-expect-error Value only accepts a callback or null.
  const staticChild = <Meter.Value>Ten</Meter.Value>
  const elementChild = (
    <Meter.Value>
      {/* @ts-expect-error Static JSX is not a Value child. */}
      <span>Ten</span>
    </Meter.Value>
  )
  // @ts-expect-error Track forwards a div ref.
  const ref = <Meter.Track ref={createRef<SVGSVGElement>()} />
  // @ts-expect-error Root is not generic.
  const generic = <Meter.Root<number> value={10} />
  return [
    missing,
    nullValue,
    defaultValue,
    variant,
    size,
    orientation,
    disabled,
    low,
    high,
    optimum,
    change,
    actions,
    staticChild,
    elementChild,
    ref,
    generic
  ]
}
void rejectedContracts
