import { forwardRef } from 'react'
import type { RecipeVariants } from '@vanilla-extract/recipes'
import { Button as ButtonPrimitive } from '@base-ui/react/button'

import { cn } from '../../utils/cn.ts'
import { buttonVariants as buttonRecipe } from './button.css.ts'

export type { ButtonState } from '@base-ui/react/button'
export type ButtonVariants = NonNullable<RecipeVariants<typeof buttonRecipe>>
export interface ButtonProps extends ButtonPrimitive.Props, ButtonVariants {}

export function buttonVariants({
  className,
  ...variants
}: ButtonVariants & { className?: string } = {}) {
  return cn('group/button', buttonRecipe(variants), className)
}

export const Button = forwardRef<HTMLElement, ButtonProps>(function Button(
  { className, variant, size, ...props },
  ref
) {
  return (
    <ButtonPrimitive
      {...props}
      ref={ref}
      className={
        typeof className === 'function'
          ? (state) => buttonVariants({ variant, size, className: className(state) })
          : buttonVariants({ variant, size, className })
      }
    />
  )
})

export namespace Button {
  export type Props = ButtonProps
  export type State = ButtonPrimitive.State
}
