import * as React from 'react'
import type { RecipeVariants } from '@vanilla-extract/recipes'

import { cn } from '../../utils/cn.ts'
import { Button } from '../button/button.tsx'
import { Input } from '../input/input.tsx'
import { Textarea } from '../textarea/textarea.tsx'
import {
  inputGroup,
  inputGroupAddon,
  inputGroupButton,
  inputGroupInput,
  inputGroupText,
  inputGroupTextarea
} from './input-group.css.ts'

export function InputGroup({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div data-slot="input-group" role="group" className={cn(inputGroup, className)} {...props} />
  )
}

export function InputGroupAddon({
  className,
  align = 'inline-start',
  ...props
}: React.ComponentProps<'div'> & RecipeVariants<typeof inputGroupAddon>) {
  return (
    <div
      role="group"
      data-slot="input-group-addon"
      data-align={align}
      className={cn(inputGroupAddon({ align }), className)}
      onClick={(e) => {
        if ((e.target as HTMLElement).closest('button')) {
          return
        }
        e.currentTarget.parentElement?.querySelector('input')?.focus()
      }}
      {...props}
    />
  )
}

export function InputGroupButton({
  className,
  type = 'button',
  variant = 'ghost',
  size = 'xs',
  ...props
}: Omit<React.ComponentProps<typeof Button>, 'size' | 'type'> &
  RecipeVariants<typeof inputGroupButton> & {
    type?: 'button' | 'submit' | 'reset'
  }) {
  return (
    <Button
      type={type}
      data-size={size}
      variant={variant}
      className={(state) =>
        cn(
          inputGroupButton({ size }),
          typeof className === 'function' ? className(state) : className
        )
      }
      {...props}
    />
  )
}

export function InputGroupText({ className, ...props }: React.ComponentProps<'span'>) {
  return <span className={cn(inputGroupText, className)} {...props} />
}

export function InputGroupInput({ className, ...props }: React.ComponentProps<typeof Input>) {
  return (
    <Input
      data-slot="input-group-control"
      className={(state) =>
        cn(inputGroupInput, typeof className === 'function' ? className(state) : className)
      }
      {...props}
    />
  )
}

export function InputGroupTextarea({ className, ...props }: React.ComponentProps<'textarea'>) {
  return (
    <Textarea
      data-slot="input-group-control"
      className={cn(inputGroupTextarea, className)}
      {...props}
    />
  )
}
