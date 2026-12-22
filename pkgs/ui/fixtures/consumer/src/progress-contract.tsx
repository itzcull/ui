import { createRef, type ComponentRef, type ReactNode } from 'react'
import { Progress as UpstreamProgress } from '@base-ui/react/progress'
import type * as Upstream from '@base-ui/react/progress'
import { Progress } from '@cullenlabs/ui/progress'
import type * as Public from '@cullenlabs/ui/progress'

type Assert<T extends true> = T
type Equal<A, B> =
  (<T>() => T extends A ? 1 : 2) extends <T>() => T extends B ? 1 : 2 ? true : false

export type ProgressContract = [
  Assert<Equal<keyof typeof Public, keyof typeof Upstream>>,
  Assert<Equal<keyof typeof Progress, 'Root' | 'Track' | 'Indicator' | 'Value' | 'Label'>>,
  Assert<Equal<Progress.Status, UpstreamProgress.Status>>,
  Assert<Equal<Public.ProgressStatus, 'indeterminate' | 'progressing' | 'complete'>>,
  Assert<Equal<typeof Progress.Root, typeof UpstreamProgress.Root>>,
  Assert<Equal<Progress.Root.Props, UpstreamProgress.Root.Props>>,
  Assert<Equal<Public.ProgressRootProps, Upstream.ProgressRootProps>>,
  Assert<Equal<Progress.Root.State, UpstreamProgress.Root.State>>,
  Assert<Equal<Public.ProgressRootState, Upstream.ProgressRootState>>,
  Assert<Equal<Progress.Root.State, { status: Progress.Status }>>,
  Assert<Equal<ComponentRef<typeof Progress.Root>, HTMLDivElement>>,
  Assert<Equal<typeof Progress.Track, typeof UpstreamProgress.Track>>,
  Assert<Equal<Progress.Track.Props, UpstreamProgress.Track.Props>>,
  Assert<Equal<Public.ProgressTrackProps, Upstream.ProgressTrackProps>>,
  Assert<Equal<Progress.Track.State, UpstreamProgress.Track.State>>,
  Assert<Equal<Public.ProgressTrackState, Upstream.ProgressTrackState>>,
  Assert<Equal<Progress.Track.State, { status: Progress.Status }>>,
  Assert<Equal<ComponentRef<typeof Progress.Track>, HTMLDivElement>>,
  Assert<Equal<typeof Progress.Indicator, typeof UpstreamProgress.Indicator>>,
  Assert<Equal<Progress.Indicator.Props, UpstreamProgress.Indicator.Props>>,
  Assert<Equal<Public.ProgressIndicatorProps, Upstream.ProgressIndicatorProps>>,
  Assert<Equal<Progress.Indicator.State, UpstreamProgress.Indicator.State>>,
  Assert<Equal<Public.ProgressIndicatorState, Upstream.ProgressIndicatorState>>,
  Assert<Equal<Progress.Indicator.State, { status: Progress.Status }>>,
  Assert<Equal<ComponentRef<typeof Progress.Indicator>, HTMLDivElement>>,
  Assert<Equal<typeof Progress.Value, typeof UpstreamProgress.Value>>,
  Assert<Equal<Progress.Value.Props, UpstreamProgress.Value.Props>>,
  Assert<Equal<Public.ProgressValueProps, Upstream.ProgressValueProps>>,
  Assert<Equal<Progress.Value.State, UpstreamProgress.Value.State>>,
  Assert<Equal<Public.ProgressValueState, Upstream.ProgressValueState>>,
  Assert<Equal<Progress.Value.State, { status: Progress.Status }>>,
  Assert<Equal<ComponentRef<typeof Progress.Value>, HTMLSpanElement>>,
  Assert<Equal<typeof Progress.Label, typeof UpstreamProgress.Label>>,
  Assert<Equal<Progress.Label.Props, UpstreamProgress.Label.Props>>,
  Assert<Equal<Public.ProgressLabelProps, Upstream.ProgressLabelProps>>,
  Assert<Equal<Progress.Label.State, UpstreamProgress.Label.State>>,
  Assert<Equal<Public.ProgressLabelState, Upstream.ProgressLabelState>>,
  Assert<Equal<Progress.Label.State, { status: Progress.Status }>>,
  Assert<Equal<ComponentRef<typeof Progress.Label>, HTMLSpanElement>>,
  Assert<
    Equal<
      Progress.Value.Props['children'],
      null | undefined | ((formattedValue: string | null, value: number | null) => ReactNode)
    >
  >
]

function rejectedContracts() {
  // @ts-expect-error Root requires an explicit number or null, despite its doc comment.
  const missing = <Progress.Root />
  // @ts-expect-error No uncontrolled default is installed.
  const defaultValue = <Progress.Root value={10} defaultValue={5} />
  // @ts-expect-error No presentation variants are added.
  const variant = <Progress.Root value={10} variant="default" />
  // @ts-expect-error No size recipe is added.
  const size = <Progress.Root value={10} size="sm" />
  // @ts-expect-error No animation option is added.
  const animation = <Progress.Root value={10} animation="pulse" />
  // @ts-expect-error The caller owns updates; there is no value lifecycle.
  const change = <Progress.Root value={10} onValueChange={() => {}} />
  // @ts-expect-error Value only accepts a callback or null.
  const staticChild = <Progress.Value>Ten</Progress.Value>
  // @ts-expect-error Track forwards a div ref.
  const ref = <Progress.Track ref={createRef<SVGSVGElement>()} />
  // @ts-expect-error Root is not generic.
  const generic = <Progress.Root<number> value={10} />
  // @ts-expect-error Status is type-only, never a component or runtime value.
  const status = Progress.Status
  return [
    missing,
    defaultValue,
    variant,
    size,
    animation,
    change,
    staticChild,
    ref,
    generic,
    status
  ]
}
void rejectedContracts
