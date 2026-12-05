import {
  createContext, createElement, useContext, useId, useMemo,
  type ComponentPropsWithRef, type CSSProperties, type ReactElement
} from 'react'
import {
  buttonAttributes,
  type ButtonState,
  type DefineButtonOptions
} from '@cullenlabs/ui-core'

interface ButtonStyles {
  className?: string | ((state: ButtonState) => string | undefined)
  style?: CSSProperties | ((state: ButtonState) => CSSProperties | undefined)
}

interface ButtonProps extends Omit<ComponentPropsWithRef<'button'>, keyof ButtonStyles>, ButtonStyles {
  focusableWhenDisabled?: boolean
}

type ButtonLabelProps = ComponentPropsWithRef<'span'>
type ButtonLabelStyles = Pick<ButtonLabelProps, 'className' | 'style'>

export interface ButtonOptions extends DefineButtonOptions<ButtonStyles, ButtonLabelStyles> {}

export interface ButtonParts {
  Button: (props: ButtonProps) => ReactElement
  ButtonLabel: (props: ButtonLabelProps) => ReactElement
}

const LabelAttributes = createContext<ReturnType<typeof buttonAttributes>['label'] | null>(null)

/** Creates button parts with shared defaults. Instance props take precedence. */
export function defineButton(options: ButtonOptions = {}): ButtonParts {
  function Button(props: ButtonProps): ReactElement {
    const {
      disabled = false, focusableWhenDisabled = false, type = 'button',
      className, style, onClickCapture, ...elementProps
    } = { ...options.button, ...props }
    const id = useId()
    const { root, label } = useMemo(
      () => buttonAttributes(id, { disabled, focusableWhenDisabled }),
      [id, disabled, focusableWhenDisabled]
    )

    return createElement(LabelAttributes.Provider, { value: label }, createElement('button', {
      ...root,
      ...elementProps,
      type,
      disabled: root.disabled !== undefined,
      className: typeof className === 'function' ? className({ disabled }) : className,
      style: typeof style === 'function' ? style({ disabled }) : style,
      onClickCapture: disabled ? event => {
        event.preventDefault()
        event.stopPropagation()
      } : onClickCapture
    }))
  }

  function ButtonLabel(props: ButtonLabelProps): ReactElement {
    const attributes = useContext(LabelAttributes)
    if (!attributes) throw new Error('Use ButtonLabel inside Button.')
    return createElement('span', { ...attributes, ...options.label, ...props })
  }

  return { Button, ButtonLabel }
}
