import {
  createContext,
  createElement,
  useContext,
  useId,
  useMemo,
  type ComponentPropsWithRef,
  type CSSProperties,
  type ReactElement
} from 'react'
import {
  buttonAttributes,
  prepareButtonRecipe,
  type ButtonRecipe,
  type ButtonVariants,
  type ButtonState,
  type DefineButtonOptions
} from '@cullenlabs/ui-core'

interface ButtonStyles {
  className?: string | ((state: ButtonState) => string | undefined)
  style?: CSSProperties | ((state: ButtonState) => CSSProperties | undefined)
}

interface ButtonProps
  extends Omit<ComponentPropsWithRef<'button'>, keyof ButtonStyles>, ButtonStyles {
  focusableWhenDisabled?: boolean
}

type ButtonLabelProps = ComponentPropsWithRef<'span'>
type ButtonLabelStyles = Pick<ButtonLabelProps, 'className' | 'style'>

export type ButtonOptions<D = {}> = DefineButtonOptions<ButtonStyles, ButtonLabelStyles> &
  ButtonRecipe<D, CSSProperties, keyof ButtonProps>

export interface ButtonParts<D = {}> {
  Button: (props: ButtonProps & Partial<ButtonVariants<D>>) => ReactElement
  ButtonLabel: (props: ButtonLabelProps) => ReactElement
}

const LabelAttributes = createContext<ButtonLabelProps | null>(null)

export function defineButton<const D = {}>(options?: ButtonOptions<D>): ButtonParts<D> {
  const recipe = prepareButtonRecipe<D, CSSProperties, keyof ButtonProps>(options)

  function Button(props: ButtonProps & Partial<ButtonVariants<D>>): ReactElement {
    const {
      disabled = false,
      focusableWhenDisabled = false,
      type = 'button',
      className,
      style,
      onClickCapture,
      ...elementProps
    } = { ...options?.button, ...options?.config, ...props }
    for (const key of recipe.variantNames) Reflect.deleteProperty(elementProps, key)
    const slots = recipe.resolve(props, disabled)
    const id = useId()
    const { root, label } = useMemo(
      () => buttonAttributes(id, { disabled, focusableWhenDisabled }),
      [id, disabled, focusableWhenDisabled]
    )

    return createElement(
      LabelAttributes.Provider,
      { value: { ...label, ...slots.label } },
      createElement('button', {
        ...root,
        ...elementProps,
        type,
        disabled: root.disabled !== undefined,
        className:
          typeof className === 'function'
            ? className({ disabled })
            : (className ?? slots.root.className),
        style: typeof style === 'function' ? style({ disabled }) : (style ?? slots.root.style),
        onClickCapture: disabled
          ? event => {
              event.preventDefault()
              event.stopPropagation()
            }
          : onClickCapture
      })
    )
  }

  function ButtonLabel(props: ButtonLabelProps): ReactElement {
    const attributes = useContext(LabelAttributes)
    if (!attributes) throw new Error('Use ButtonLabel inside Button.')
    return createElement('span', { ...attributes, ...options?.label, ...props })
  }

  return { Button, ButtonLabel }
}
