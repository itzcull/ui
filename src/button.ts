import { Button as BaseButton } from '@base-ui/react/button'
import { definePrimitive } from '@ui-sdk/core'
import { createParts } from '@ui-sdk/react/primitive'
import { createElement, type ComponentPropsWithRef, type ReactElement } from 'react'

type ButtonProps = ComponentPropsWithRef<typeof BaseButton>
type ButtonLabelProps = ComponentPropsWithRef<'span'>

function buttonState({ disabled = false }: Pick<ButtonProps, 'disabled'>) {
  return { disabled }
}

const button = definePrimitive({
  name: 'button',
  options: { disabled: 'boolean' },
  state: buttonState,
  sync: buttonState,
  api: () => ({}),
  slots: slot => ({
    root: slot({ attrs: ({ disabled }) => ({ disabled: disabled ? '' : undefined }) }),
    label: slot({ attrs: ({ disabled }) => ({ 'data-disabled': disabled ? '' : undefined }) })
  })
})

const { Root, Label } = createParts(button, { root: 'button', label: 'span' })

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
    const { disabled, ...buttonProps } = { ...options.button, ...props }
    return createElement(Root, { disabled, render: createElement(BaseButton, buttonProps) })
  }

  function ButtonLabel(props: ButtonLabelProps): ReactElement {
    return createElement(Label, { ...options.label, ...props })
  }

  return { Button, ButtonLabel }
}
