import { definePrimitive, type Attrs } from '@ui-sdk/core'
import { attrs } from '@ui-sdk/core/renderer'

export interface ButtonState {
  disabled: boolean
}

export interface ButtonRootOptions {
  disabled?: boolean
  focusableWhenDisabled?: boolean
  type?: 'button' | 'reset' | 'submit'
}

export interface DefineButtonOptions<
  RootOptions extends object = Record<never, never>,
  LabelOptions extends object = Record<never, never>
> {
  button?: ButtonRootOptions & RootOptions
  label?: LabelOptions
}

export interface ButtonBehavior extends ButtonState {
  focusableWhenDisabled: boolean
}

export interface ButtonAttributes {
  root: Attrs
  label: Attrs
}

const button = definePrimitive({
  name: 'button',
  options: { disabled: 'boolean', focusableWhenDisabled: 'boolean' },
  state: ({ disabled, focusableWhenDisabled }: ButtonBehavior) => ({
    disabled,
    focusableWhenDisabled
  }),
  api: () => ({}),
  slots: slot => ({
    root: slot({
      attrs: ({ disabled, focusableWhenDisabled }) => ({
        disabled: disabled && !focusableWhenDisabled ? '' : undefined,
        'aria-disabled': disabled && focusableWhenDisabled ? 'true' : undefined,
        'data-disabled': disabled ? '' : undefined
      })
    }),
    label: slot({ attrs: ({ disabled }) => ({ 'data-disabled': disabled ? '' : undefined }) })
  })
})

export function buttonAttributes(id: string, behavior: ButtonBehavior): ButtonAttributes {
  const instance = button({ id, ...behavior })
  const root = attrs(instance.part('root'))
  const label = attrs(instance.part('label'))
  instance.destroy()
  return { root, label }
}
