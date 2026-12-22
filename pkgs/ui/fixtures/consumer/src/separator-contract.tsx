import { createRef, type ComponentPropsWithRef } from 'react'
import {
  Separator as UpstreamSeparator,
  type SeparatorProps as UpstreamProps,
  type SeparatorState as UpstreamState
} from '@base-ui/react/separator'
import { Separator, type SeparatorProps, type SeparatorState } from '@cullenlabs/ui/separator'

type Assert<T extends true> = T
type Equal<A, B> =
  (<T>() => T extends A ? 1 : 2) extends <T>() => T extends B ? 1 : 2 ? true : false

export type SeparatorContract = [
  Assert<Equal<SeparatorProps, UpstreamProps>>,
  Assert<Equal<SeparatorState, UpstreamState>>,
  Assert<Equal<Separator.Props, UpstreamSeparator.Props>>,
  Assert<Equal<Separator.State, UpstreamSeparator.State>>,
  Assert<
    Equal<ComponentPropsWithRef<typeof Separator>, ComponentPropsWithRef<typeof UpstreamSeparator>>
  >,
  Assert<Equal<Extract<'variant' | 'size' | 'rounded', keyof SeparatorProps>, never>>
]

export function SeparatorContractExample() {
  const ref = createRef<HTMLDivElement>()
  return (
    <>
      <Separator aria-label="Earlier separator CSS" className="consumer-separator" />
      <div style={{ display: 'flex', height: 48 }}>
        <Separator
          aria-label="Separator callbacks"
          ref={ref}
          orientation="vertical"
          className={(state: SeparatorState) =>
            state.orientation === 'vertical' ? 'consumer-separator' : undefined
          }
          style={(state) => ({ opacity: state.orientation === 'vertical' ? 0.5 : 1 })}
        />
      </div>
      <Separator aria-label="Element separator" render={<div data-consumer="element" />} />
      <Separator
        aria-label="Callback separator"
        render={(props, state) => <div {...props} data-consumer-orientation={state.orientation} />}
      />
    </>
  )
}
