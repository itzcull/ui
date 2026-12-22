import { createRef, type ComponentRef } from 'react'
import { Slider as Native } from '@base-ui/react/slider'
import type * as Upstream from '@base-ui/react/slider'
import { Slider } from '@cullenlabs/ui/slider'
import type * as Public from '@cullenlabs/ui/slider'

type Assert<T extends true> = T
type Equal<A, B> =
  (<T>() => T extends A ? 1 : 2) extends <T>() => T extends B ? 1 : 2 ? true : false

export type SliderContract = [
  Assert<Equal<keyof typeof Public, keyof typeof Upstream>>,
  Assert<Equal<keyof typeof Slider, keyof typeof Native>>,
  Assert<Equal<typeof Slider.Root, typeof Native.Root>>,
  Assert<Equal<typeof Slider.Label, typeof Native.Label>>,
  Assert<Equal<typeof Slider.Value, typeof Native.Value>>,
  Assert<Equal<typeof Slider.Control, typeof Native.Control>>,
  Assert<Equal<typeof Slider.Track, typeof Native.Track>>,
  Assert<Equal<typeof Slider.Thumb, typeof Native.Thumb>>,
  Assert<Equal<typeof Slider.Indicator, typeof Native.Indicator>>,
  Assert<Equal<Slider.Root.Props, Native.Root.Props>>,
  Assert<Equal<Slider.Root.Props<number>, Public.SliderRootProps<number>>>,
  Assert<
    Equal<
      Slider.Root.Props<readonly [number, number]>,
      Native.Root.Props<readonly [number, number]>
    >
  >,
  Assert<Equal<Public.SliderRootProps, Upstream.SliderRootProps>>,
  Assert<Equal<Slider.Root.State, Upstream.SliderRootState>>,
  Assert<Equal<Public.SliderRootState, Upstream.SliderRootState>>,
  Assert<Equal<Slider.Root.ChangeEventReason, Upstream.SliderRootChangeEventReason>>,
  Assert<Equal<Slider.Root.ChangeEventDetails, Upstream.SliderRootChangeEventDetails>>,
  Assert<Equal<Slider.Root.CommitEventReason, Upstream.SliderRootCommitEventReason>>,
  Assert<Equal<Slider.Root.CommitEventDetails, Upstream.SliderRootCommitEventDetails>>,
  Assert<Equal<Public.SliderRootChangeEventReason, Upstream.SliderRootChangeEventReason>>,
  Assert<Equal<Public.SliderRootChangeEventDetails, Upstream.SliderRootChangeEventDetails>>,
  Assert<
    Equal<
      Public.SliderRootChangeEventCustomProperties,
      Upstream.SliderRootChangeEventCustomProperties
    >
  >,
  Assert<Equal<Public.SliderRootCommitEventReason, Upstream.SliderRootCommitEventReason>>,
  Assert<Equal<Public.SliderRootCommitEventDetails, Upstream.SliderRootCommitEventDetails>>,
  Assert<Equal<Slider.Label.Props, Upstream.SliderLabelProps>>,
  Assert<Equal<Slider.Label.State, Upstream.SliderLabelState>>,
  Assert<Equal<Public.SliderLabelProps, Upstream.SliderLabelProps>>,
  Assert<Equal<Public.SliderLabelState, Upstream.SliderLabelState>>,
  Assert<Equal<Slider.Value.Props, Upstream.SliderValueProps>>,
  Assert<Equal<Slider.Value.State, Upstream.SliderValueState>>,
  Assert<Equal<Public.SliderValueProps, Upstream.SliderValueProps>>,
  Assert<Equal<Public.SliderValueState, Upstream.SliderValueState>>,
  Assert<Equal<Slider.Control.Props, Upstream.SliderControlProps>>,
  Assert<Equal<Slider.Control.State, Upstream.SliderControlState>>,
  Assert<Equal<Public.SliderControlProps, Upstream.SliderControlProps>>,
  Assert<Equal<Public.SliderControlState, Upstream.SliderControlState>>,
  Assert<Equal<Slider.Track.Props, Upstream.SliderTrackProps>>,
  Assert<Equal<Slider.Track.State, Upstream.SliderTrackState>>,
  Assert<Equal<Public.SliderTrackProps, Upstream.SliderTrackProps>>,
  Assert<Equal<Public.SliderTrackState, Upstream.SliderTrackState>>,
  Assert<Equal<Slider.Thumb.Props, Upstream.SliderThumbProps>>,
  Assert<Equal<Slider.Thumb.State, Upstream.SliderThumbState>>,
  Assert<Equal<Public.SliderThumbProps, Upstream.SliderThumbProps>>,
  Assert<Equal<Public.SliderThumbState, Upstream.SliderThumbState>>,
  Assert<Equal<Public.ThumbMetadata, Upstream.ThumbMetadata>>,
  Assert<Equal<Slider.Indicator.Props, Upstream.SliderIndicatorProps>>,
  Assert<Equal<Slider.Indicator.State, Upstream.SliderIndicatorState>>,
  Assert<Equal<Public.SliderIndicatorProps, Upstream.SliderIndicatorProps>>,
  Assert<Equal<Public.SliderIndicatorState, Upstream.SliderIndicatorState>>,
  Assert<Equal<ComponentRef<typeof Slider.Root>, HTMLDivElement>>,
  Assert<Equal<ComponentRef<typeof Slider.Label>, HTMLDivElement>>,
  Assert<Equal<ComponentRef<typeof Slider.Value>, HTMLOutputElement>>,
  Assert<Equal<ComponentRef<typeof Slider.Control>, HTMLDivElement>>,
  Assert<Equal<ComponentRef<typeof Slider.Track>, HTMLDivElement>>,
  Assert<Equal<ComponentRef<typeof Slider.Thumb>, HTMLDivElement>>,
  Assert<Equal<ComponentRef<typeof Slider.Indicator>, HTMLDivElement>>
]

export function SliderTypeExample() {
  return (
    <>
      <Slider.Root
        defaultValue={20}
        onValueChange={(value, details) => {
          const scalar: number = value
          const index: number = details.activeThumbIndex
          void scalar
          void index
          details.cancel()
        }}
        onValueCommitted={(value, details) => {
          const scalar: number = value
          void scalar
          void details.event
          // @ts-expect-error Commit details are generic events, not cancellable changes.
          details.cancel()
        }}
        ref={createRef<HTMLDivElement>()}
      />
      <Slider.Root<readonly [number, number]>
        defaultValue={[20, 80]}
        onValueChange={(value) => {
          const tuple: readonly [number, number] = value
          void tuple
          // @ts-expect-error Readonly tuples must not become mutable.
          value[0] = 2
        }}
        onValueCommitted={(value) => {
          const tuple: readonly [number, number] = value
          void tuple
        }}
        orientation="vertical"
        thumbAlignment="edge-client-only"
        thumbCollisionBehavior="swap"
        min={-10}
        max={10}
        step={0.5}
        largeStep={2}
        minStepsBetweenValues={2}
        locale="de-DE"
        format={{ minimumFractionDigits: 1 }}
        className={(state) => (state.dragging ? 'dragging' : undefined)}
        style={(state) => ({ opacity: state.disabled ? 0.5 : 1 })}
        render={(props, state) => <div {...props} data-active={state.activeThumbIndex} />}
      >
        <Slider.Label ref={createRef<HTMLDivElement>()}>Range</Slider.Label>
        <Slider.Value ref={createRef<HTMLOutputElement>()}>
          {(formatted, values) => {
            const text: readonly string[] = formatted
            const numbers: readonly number[] = values
            return `${text.join(' / ')}: ${numbers.join(',')}`
          }}
        </Slider.Value>
        <Slider.Control onPointerDown={(event) => event.preventBaseUIHandler()}>
          <Slider.Track>
            <Slider.Indicator />
          </Slider.Track>
          <Slider.Thumb
            index={0}
            ref={createRef<HTMLDivElement>()}
            inputRef={createRef<HTMLInputElement>()}
            getAriaLabel={(index) => `Thumb ${index}`}
            getAriaValueText={(formatted, value, index) => `${formatted} ${value} ${index}`}
            onFocus={(event) => {
              const input: HTMLInputElement = event.currentTarget
              void input
            }}
          />
          <Slider.Thumb index={1} />
        </Slider.Control>
      </Slider.Root>
      <Slider.Root
        defaultValue={Object.freeze([1, 2] as const)}
        onValueChange={(value) => {
          const tuple: readonly [1, 2] = value
          void tuple
        }}
      />
    </>
  )
}

function rejectedContracts() {
  // @ts-expect-error There is no callable composed Slider facade.
  const callable = <Slider />
  // @ts-expect-error Values are numeric, not strings.
  const text = <Slider.Root defaultValue="20" />
  // @ts-expect-error Null is not a slider value.
  const empty = <Slider.Root value={null} />
  // @ts-expect-error No styling size option.
  const size = <Slider.Root size="sm" />
  // @ts-expect-error No variant option.
  const variant = <Slider.Thumb variant="outline" />
  // @ts-expect-error Native orientation cannot be replaced with a styling choice.
  const axis = <Slider.Root orientation="responsive" />
  // @ts-expect-error Label ids are owned by the upstream Root association.
  const label = <Slider.Label id="custom" />
  // @ts-expect-error Value accepts a callback or null, not arbitrary children.
  const value = <Slider.Value>20</Slider.Value>
  // @ts-expect-error No implicit input part.
  const input = <Slider.Input />
  // @ts-expect-error SVG refs are incompatible with Root's exact div ref.
  const ref = <Slider.Root ref={createRef<SVGSVGElement>()} />
  // @ts-expect-error Root has no inputRef; that belongs on Thumb.
  const inputRef = <Slider.Root inputRef={createRef<HTMLInputElement>()} />
  return [callable, text, empty, size, variant, axis, label, value, input, ref, inputRef]
}
void rejectedContracts
