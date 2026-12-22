import * as React from 'react'

import { cn } from '../../utils/cn.ts'
import { action, description, root, title } from './alert.css.ts'

type AlertVariantOptions = Exclude<Parameters<typeof root>[0], undefined>

export function Alert({
  className,
  variant,
  ...props
}: React.ComponentProps<'div'> & AlertVariantOptions) {
  return (
    <div data-slot="alert" role="alert" className={cn(root({ variant }), className)} {...props} />
  )
}

export function AlertTitle({ className, ...props }: React.ComponentProps<'div'>) {
  return <div data-slot="alert-title" className={cn(title, className)} {...props} />
}

export function AlertDescription({ className, ...props }: React.ComponentProps<'div'>) {
  return <div data-slot="alert-description" className={cn(description, className)} {...props} />
}

export function AlertAction({ className, ...props }: React.ComponentProps<'div'>) {
  return <div data-slot="alert-action" className={cn(action, className)} {...props} />
}
