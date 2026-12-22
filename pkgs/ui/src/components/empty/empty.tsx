import type { RecipeVariants } from '@vanilla-extract/recipes'

import { cn } from '../../utils/cn.ts'

import {
  empty,
  emptyContent,
  emptyDescription,
  emptyHeader,
  emptyMedia,
  emptyTitle
} from './empty.css.ts'

export function Empty({ className, ...props }: React.ComponentProps<'div'>) {
  return <div data-slot="empty" className={cn(empty, className)} {...props} />
}

export function EmptyHeader({ className, ...props }: React.ComponentProps<'div'>) {
  return <div data-slot="empty-header" className={cn(emptyHeader, className)} {...props} />
}

export function EmptyMedia({
  className,
  variant = 'default',
  ...props
}: React.ComponentProps<'div'> & RecipeVariants<typeof emptyMedia>) {
  return (
    <div
      data-slot="empty-icon"
      data-variant={variant}
      className={cn(emptyMedia({ variant }), className)}
      {...props}
    />
  )
}

export function EmptyTitle({ className, ...props }: React.ComponentProps<'div'>) {
  return <div data-slot="empty-title" className={cn(emptyTitle, className)} {...props} />
}

export function EmptyDescription({ className, ...props }: React.ComponentProps<'p'>) {
  return (
    <div data-slot="empty-description" className={cn(emptyDescription, className)} {...props} />
  )
}

export function EmptyContent({ className, ...props }: React.ComponentProps<'div'>) {
  return <div data-slot="empty-content" className={cn(emptyContent, className)} {...props} />
}
