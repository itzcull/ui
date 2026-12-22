import { mergeProps } from '@base-ui/react/merge-props'
import { useRender } from '@base-ui/react/use-render'

import { cn } from '../../utils/cn.ts'
import { badgeVariants as badgeRecipe } from './badge.css.ts'

type BadgeRecipeOptions = Exclude<Parameters<typeof badgeRecipe>[0], undefined>
type BadgeVariantOptions = BadgeRecipeOptions & { className?: string }

export function badgeVariants({ className, ...variants }: BadgeVariantOptions = {}) {
  return cn('group/badge', badgeRecipe(variants), className)
}

export function Badge({
  className,
  variant = 'default',
  render,
  ...props
}: useRender.ComponentProps<'span'> & BadgeRecipeOptions) {
  return useRender({
    defaultTagName: 'span',
    props: mergeProps<'span'>(
      {
        className: cn(badgeVariants({ variant }), className)
      },
      props
    ),
    render,
    state: {
      slot: 'badge',
      variant
    }
  })
}
