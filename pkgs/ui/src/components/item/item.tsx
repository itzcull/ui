import * as React from 'react'
import { mergeProps } from '@base-ui/react/merge-props'
import { useRender } from '@base-ui/react/use-render'
import type { RecipeVariants } from '@vanilla-extract/recipes'

import { cn } from '../../utils/cn.ts'
import { Separator } from '../separator/separator.tsx'
import {
  item,
  itemActions,
  itemContent,
  itemDescription,
  itemFooter,
  itemGroup,
  itemHeader,
  itemMedia,
  itemSeparator,
  itemTitle
} from './item.css.ts'

export function ItemGroup({ className, ...props }: React.ComponentProps<'div'>) {
  return <div role="list" data-slot="item-group" className={cn(itemGroup, className)} {...props} />
}

export function ItemSeparator({ className, ...props }: React.ComponentProps<typeof Separator>) {
  return (
    <Separator
      data-slot="item-separator"
      orientation="horizontal"
      className={
        typeof className === 'function'
          ? (state) => cn(itemSeparator, className(state))
          : cn(itemSeparator, className)
      }
      {...props}
    />
  )
}

export function Item({
  className,
  variant = 'default',
  size = 'default',
  render,
  ...props
}: useRender.ComponentProps<'div'> & RecipeVariants<typeof item>) {
  return useRender({
    defaultTagName: 'div',
    props: mergeProps<'div'>(
      {
        className: cn(item({ variant, size }), className)
      },
      props
    ),
    render,
    state: {
      slot: 'item',
      variant,
      size
    }
  })
}

export function ItemMedia({
  className,
  variant = 'default',
  ...props
}: React.ComponentProps<'div'> & RecipeVariants<typeof itemMedia>) {
  return (
    <div
      data-slot="item-media"
      data-variant={variant}
      className={cn(itemMedia({ variant }), className)}
      {...props}
    />
  )
}

export function ItemContent({ className, ...props }: React.ComponentProps<'div'>) {
  return <div data-slot="item-content" className={cn(itemContent, className)} {...props} />
}

export function ItemTitle({ className, ...props }: React.ComponentProps<'div'>) {
  return <div data-slot="item-title" className={cn(itemTitle, className)} {...props} />
}

export function ItemDescription({ className, ...props }: React.ComponentProps<'p'>) {
  return <p data-slot="item-description" className={cn(itemDescription, className)} {...props} />
}

export function ItemActions({ className, ...props }: React.ComponentProps<'div'>) {
  return <div data-slot="item-actions" className={cn(itemActions, className)} {...props} />
}

export function ItemHeader({ className, ...props }: React.ComponentProps<'div'>) {
  return <div data-slot="item-header" className={cn(itemHeader, className)} {...props} />
}

export function ItemFooter({ className, ...props }: React.ComponentProps<'div'>) {
  return <div data-slot="item-footer" className={cn(itemFooter, className)} {...props} />
}
