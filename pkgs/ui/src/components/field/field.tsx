import { forwardRef } from 'react'
import type { RecipeVariants } from '@vanilla-extract/recipes'
import { Field as FieldPrimitive } from '@base-ui/react/field'
import { cn } from '../../utils/cn.ts'
import { fieldRoot, fieldLabel, fieldDescription, fieldError } from './field.css.ts'
import { input } from '../input/input.css.ts'

export type * from '@base-ui/react/field'

export type FieldVariants = NonNullable<RecipeVariants<typeof fieldRoot>>
export interface FieldRootProps extends FieldPrimitive.Root.Props, FieldVariants {}

export namespace Field {
  export type ValidityData = FieldPrimitive.ValidityData
  export const Root = forwardRef<HTMLDivElement, FieldRootProps>(function Root(
    { orientation, className, ...props },
    ref
  ) {
    return (
      <FieldPrimitive.Root
        {...props}
        ref={ref}
        className={
          typeof className === 'function'
            ? (state) => cn(fieldRoot({ orientation }), className(state))
            : cn(fieldRoot({ orientation }), className)
        }
      />
    )
  })
  export namespace Root {
    export type Props = FieldRootProps
    export type State = FieldPrimitive.Root.State
    export type Actions = FieldPrimitive.Root.Actions
  }
  export const Label: typeof FieldPrimitive.Label = forwardRef<
    HTMLElement,
    FieldPrimitive.Label.Props
  >(function Label({ className, ...props }, ref) {
    return (
      <FieldPrimitive.Label
        {...props}
        ref={ref}
        className={
          typeof className === 'function'
            ? (state) => cn(fieldLabel(), className(state))
            : cn(fieldLabel(), className)
        }
      />
    )
  })
  export namespace Label {
    export type Props = FieldPrimitive.Label.Props
    export type State = FieldPrimitive.Label.State
  }
  export const Description: typeof FieldPrimitive.Description = forwardRef<
    HTMLParagraphElement,
    FieldPrimitive.Description.Props
  >(function Description({ className, ...props }, ref) {
    return (
      <FieldPrimitive.Description
        {...props}
        ref={ref}
        className={
          typeof className === 'function'
            ? (state) => cn(fieldDescription(), className(state))
            : cn(fieldDescription(), className)
        }
      />
    )
  })
  export namespace Description {
    export type Props = FieldPrimitive.Description.Props
    export type State = FieldPrimitive.Description.State
  }
  export const Error: typeof FieldPrimitive.Error = forwardRef<
    HTMLDivElement,
    FieldPrimitive.Error.Props
  >(function Error({ className, ...props }, ref) {
    return (
      <FieldPrimitive.Error
        {...props}
        ref={ref}
        className={
          typeof className === 'function'
            ? (state) => cn(fieldError(), className(state))
            : cn(fieldError(), className)
        }
      />
    )
  })
  export namespace Error {
    export type Props = FieldPrimitive.Error.Props
    export type State = FieldPrimitive.Error.State
  }
  export const Control: typeof FieldPrimitive.Control = forwardRef<
    HTMLElement,
    FieldPrimitive.Control.Props
  >(function Control({ className, ...props }, ref) {
    return (
      <FieldPrimitive.Control
        {...props}
        ref={ref}
        className={
          typeof className === 'function'
            ? (state) => cn(input(), className(state))
            : cn(input(), className)
        }
      />
    )
  })
  export namespace Control {
    export type Props = FieldPrimitive.Control.Props
    export type State = FieldPrimitive.Control.State
    export type ChangeEventReason = FieldPrimitive.Control.ChangeEventReason
    export type ChangeEventDetails = FieldPrimitive.Control.ChangeEventDetails
  }
  export const Validity = FieldPrimitive.Validity
  export namespace Validity {
    export type Props = FieldPrimitive.Validity.Props
    export type State = FieldPrimitive.Validity.State
  }
  export const Item = FieldPrimitive.Item
  export namespace Item {
    export type Props = FieldPrimitive.Item.Props
    export type State = FieldPrimitive.Item.State
  }
}
