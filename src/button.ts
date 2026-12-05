import { Button as BaseButton } from '@base-ui/react/button'
import { createElement, type ComponentPropsWithRef, type ReactElement } from 'react'

type ButtonProps = ComponentPropsWithRef<typeof BaseButton>
type ButtonLabelProps = ComponentPropsWithRef<'span'>

export interface ButtonOptions {
  button?: Pick<ButtonProps, 'disabled' | 'focusableWhenDisabled' | 'type' | 'className' | 'style'>
  label?: Pick<ButtonLabelProps, 'className' | 'style'>
}

export interface ButtonParts {
  Button: (props: ButtonProps) => ReactElement
  ButtonLabel: (props: ButtonLabelProps) => ReactElement
}

/** Creates button parts with shared defaults. Instance props take precedence. */
export function defineButton(options: ButtonOptions = {}): ButtonParts {
  function Button(props: ButtonProps): ReactElement {
    return createElement(BaseButton, { ...options.button, ...props })
  }

  function ButtonLabel(props: ButtonLabelProps): ReactElement {
    return createElement('span', { ...options.label, ...props })
  }

  return { Button, ButtonLabel }
}
