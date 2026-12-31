import type { ButtonRootOptions, ButtonState } from './button.ts'

type OptionKey = 'config' | 'styles' | 'button' | 'label'
const reservedNames = [
  'base',
  'disabled',
  'type',
  'focusableWhenDisabled',
  '__proto__',
  'constructor',
  'prototype'
] as const
type Choices = readonly [string, ...string[]]

export type ButtonVariants<D> = {
  -readonly [K in Exclude<keyof D, OptionKey>]: D[K] extends Choices ? D[K][number] : never
}

interface SlotStyle<CSS extends object> {
  className?: string
  style?: CSS
}

type Entry<D, CSS extends object> =
  | SlotStyle<CSS>
  | ((state: Readonly<ButtonState & ButtonVariants<D>>) => SlotStyle<CSS>)

type Slot<D, CSS extends object> = { base?: Entry<D, CSS> } & {
  [K in keyof ButtonVariants<D>]?: Partial<Record<ButtonVariants<D>[K], Entry<D, CSS>>>
}

interface Recipe<D, CSS extends object> {
  config?: ButtonRootOptions & Partial<ButtonVariants<D>>
  styles?: { root?: Slot<D, CSS>; label?: Slot<D, CSS> }
}

// Infer choices from declarations only. Defaults and style keys must use those choices.
export type ButtonRecipe<D, CSS extends object, HostProp extends PropertyKey = never> = {
  [K in keyof D]: K extends keyof Recipe<D, CSS>
    ? Recipe<D, CSS>[K]
    : K extends 'button' | 'label'
      ? unknown
      : K extends (typeof reservedNames)[number] | HostProp
        ? never
        : D[K] & Choices
} & Recipe<NoInfer<D>, CSS>

function isChoices(value: unknown): value is Choices {
  return (
    Array.isArray(value) && value.length > 0 && value.every(choice => typeof choice === 'string')
  )
}

export function prepareButtonRecipe<
  const D,
  CSS extends object,
  HostProp extends PropertyKey = never
>(
  definition?: ButtonRecipe<D, NoInfer<CSS>, HostProp>
): {
  variantNames: readonly string[]
  resolve: (
    props: Partial<ButtonVariants<D>>,
    disabled: boolean
  ) => {
    root: SlotStyle<CSS>
    label: SlotStyle<CSS>
  }
} {
  const variants = new Map<keyof ButtonVariants<D> & string, Choices>()
  for (const [name, choices] of Object.entries<unknown>({ ...definition })) {
    if (['config', 'styles', 'button', 'label'].includes(name)) continue
    if (reservedNames.some(key => key === name)) {
      throw new Error(`Reserved Button variant name: ${name}`)
    }
    if (!isChoices(choices)) {
      throw new Error(`Button variant ${name} requires a non-empty list of strings`)
    }
    // The definition type maps all non-option keys to choices. The checks above also cover JavaScript callers.
    variants.set(name as keyof ButtonVariants<D> & string, choices)
  }

  return {
    variantNames: [...variants.keys()],
    resolve(props, disabled) {
      const selected = [...variants].map(([key, choices]) => {
        const value = props[key] ?? definition?.config?.[key] ?? choices[0]
        if (!choices.includes(value)) throw new Error(`Invalid Button variant ${key}: ${value}`)
        return [key, value] as const
      })
      // Every declared key has a checked selection; fromEntries does not preserve the key/value relationship.
      const state = { ...Object.fromEntries(selected), disabled } as ButtonState & ButtonVariants<D>
      function resolveSlot(slot?: Slot<D, CSS>): SlotStyle<CSS> {
        const result: SlotStyle<CSS> = {}
        function apply(entry?: Entry<D, CSS>) {
          const style = typeof entry === 'function' ? entry(state) : entry
          if (style?.className)
            result.className = [result.className, style.className].filter(Boolean).join(' ')
          if (style?.style) result.style = { ...result.style, ...style.style }
        }
        apply(slot?.base)
        for (const key of variants.keys()) {
          const rules = slot?.[key]
          if (rules && Object.hasOwn(rules, state[key])) apply(rules[state[key]])
        }
        return result
      }
      return {
        root: resolveSlot(definition?.styles?.root),
        label: resolveSlot(definition?.styles?.label)
      }
    }
  }
}
