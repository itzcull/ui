import { mergeProps } from '@base-ui/react/merge-props'
import { useRender } from '@base-ui/react/use-render'
import type { RecipeVariants } from '@vanilla-extract/recipes'

import { cn } from '../../utils/cn.ts'
import { Separator } from '../separator/separator.tsx'
import {
  buttonGroupVariants as buttonGroupRecipe,
  separator as buttonGroupSeparator,
  text as buttonGroupText
} from './button-group.css.ts'

export const buttonGroupVariants = buttonGroupRecipe

export function ButtonGroup({
  className,
  orientation,
  ...props
}: React.ComponentProps<'div'> & RecipeVariants<typeof buttonGroupVariants>) {
  return (
    <div
      role="group"
      data-slot="button-group"
      data-orientation={orientation}
      className={cn(buttonGroupVariants({ orientation }), className)}
      {...props}
    />
  )
}

export function ButtonGroupText({ className, render, ...props }: useRender.ComponentProps<'div'>) {
  return useRender({
    defaultTagName: 'div',
    props: mergeProps<'div'>(
      {
        className: cn(buttonGroupText, className)
      },
      props
    ),
    render,
    state: {
      slot: 'button-group-text'
    }
  })
}

export function ButtonGroupSeparator({
  className,
  orientation = 'vertical',
  ...props
}: React.ComponentProps<typeof Separator>) {
  return (
    <Separator
      data-slot="button-group-separator"
      orientation={orientation}
      className={
        typeof className === 'function'
          ? (state) => cn(buttonGroupSeparator, className(state))
          : cn(buttonGroupSeparator, className)
      }
      {...props}
    />
  )
}
