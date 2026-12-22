import { createContext, forwardRef, useContext } from 'react'
import type { RecipeVariants } from '@vanilla-extract/recipes'
import { Avatar as AvatarPrimitive } from '@base-ui/react/avatar'
import { cn } from '../../utils/cn.ts'
import {
  avatarBadge,
  avatarFallback,
  avatarGroup,
  avatarGroupCount,
  avatarImage,
  avatarRoot
} from './avatar.css.ts'

export type * from '@base-ui/react/avatar'

export type AvatarVariants = NonNullable<RecipeVariants<typeof avatarRoot>>
export interface AvatarRootProps extends AvatarPrimitive.Root.Props, AvatarVariants {}

// Presentation only; every Root resets size, including a nested Root with no size prop.
const AvatarSizeContext = createContext<AvatarVariants['size']>(undefined)

export namespace Avatar {
  export const Root = forwardRef<HTMLSpanElement, AvatarRootProps>(function Root(
    { size, className, ...props },
    ref
  ) {
    return (
      <AvatarSizeContext.Provider value={size}>
        <AvatarPrimitive.Root
          {...props}
          ref={ref}
          data-slot="avatar"
          data-size={size ?? 'default'}
          className={
            typeof className === 'function'
              ? (state) => cn(avatarRoot({ size }), className(state))
              : cn(avatarRoot({ size }), className)
          }
        />
      </AvatarSizeContext.Provider>
    )
  })
  export namespace Root {
    export type Props = AvatarRootProps
    export type State = AvatarPrimitive.Root.State
  }

  export const Image: typeof AvatarPrimitive.Image = forwardRef<
    HTMLImageElement,
    AvatarPrimitive.Image.Props
  >(function Image({ className, ...props }, ref) {
    return (
      <AvatarPrimitive.Image
        {...props}
        ref={ref}
        data-slot="avatar-image"
        className={
          typeof className === 'function'
            ? (state) => cn(avatarImage(), className(state))
            : cn(avatarImage(), className)
        }
      />
    )
  })
  export namespace Image {
    export type Props = AvatarPrimitive.Image.Props
    export type State = AvatarPrimitive.Image.State
  }

  export const Fallback: typeof AvatarPrimitive.Fallback = forwardRef<
    HTMLSpanElement,
    AvatarPrimitive.Fallback.Props
  >(function Fallback({ className, ...props }, ref) {
    const size = useContext(AvatarSizeContext)
    return (
      <AvatarPrimitive.Fallback
        {...props}
        ref={ref}
        data-slot="avatar-fallback"
        className={
          typeof className === 'function'
            ? (state) => cn(avatarFallback({ size }), className(state))
            : cn(avatarFallback({ size }), className)
        }
      />
    )
  })
  export namespace Fallback {
    export type Props = AvatarPrimitive.Fallback.Props
    export type State = AvatarPrimitive.Fallback.State
  }

  export function Badge({ className, ...props }: React.ComponentProps<'span'>) {
    return <span data-slot="avatar-badge" className={cn(avatarBadge, className)} {...props} />
  }

  export function Group({ className, ...props }: React.ComponentProps<'div'>) {
    return <div data-slot="avatar-group" className={cn(avatarGroup, className)} {...props} />
  }

  export function GroupCount({ className, ...props }: React.ComponentProps<'div'>) {
    return (
      <div data-slot="avatar-group-count" className={cn(avatarGroupCount, className)} {...props} />
    )
  }
}
