import { useRef, useState, type ComponentPropsWithRef } from 'react'
import { Avatar as UpstreamAvatar } from '@base-ui/react/avatar'
import type * as Upstream from '@base-ui/react/avatar'
import { Avatar, type AvatarVariants, type ImageLoadingStatus } from '@cullenlabs/ui/avatar'
import type * as Public from '@cullenlabs/ui/avatar'
import type { RecipeVariants } from '@vanilla-extract/recipes'
import type { avatarRoot } from '../../../src/components/avatar/avatar.css.ts'

type Assert<T extends true> = T
type Equal<A, B> =
  (<T>() => T extends A ? 1 : 2) extends <T>() => T extends B ? 1 : 2 ? true : false
type Materialize<T> = { [K in keyof T]: T[K] }

type AvatarCompositionHelper = 'Badge' | 'Group' | 'GroupCount'

export type AvatarContract = [
  Assert<Equal<Exclude<keyof typeof Avatar, AvatarCompositionHelper>, keyof typeof UpstreamAvatar>>,
  Assert<Equal<keyof typeof Public, keyof typeof Upstream>>,
  Assert<Equal<AvatarVariants, NonNullable<RecipeVariants<typeof avatarRoot>>>>,
  Assert<Equal<Pick<Avatar.Root.Props, keyof AvatarVariants>, AvatarVariants>>,
  Assert<Equal<Avatar.Root.Props, Public.AvatarRootProps>>,
  Assert<
    Equal<
      Materialize<Omit<Avatar.Root.Props, keyof AvatarVariants>>,
      Materialize<UpstreamAvatar.Root.Props>
    >
  >,
  Assert<
    Equal<
      Materialize<Omit<ComponentPropsWithRef<typeof Avatar.Root>, keyof AvatarVariants>>,
      Materialize<ComponentPropsWithRef<typeof UpstreamAvatar.Root>>
    >
  >,
  Assert<Equal<ImageLoadingStatus, Upstream.ImageLoadingStatus>>,
  Assert<Equal<typeof Public.AvatarRoot, typeof Upstream.AvatarRoot>>,
  Assert<Equal<Public.AvatarRoot.Props, Upstream.AvatarRoot.Props>>,
  Assert<Equal<Public.AvatarRoot.State, Upstream.AvatarRoot.State>>,
  Assert<Equal<Public.AvatarRootState, Upstream.AvatarRootState>>,
  Assert<Equal<Avatar.Root.State, UpstreamAvatar.Root.State>>,
  Assert<Equal<typeof Public.AvatarImage, typeof Upstream.AvatarImage>>,
  Assert<Equal<Public.AvatarImage.Props, Upstream.AvatarImage.Props>>,
  Assert<Equal<Public.AvatarImage.State, Upstream.AvatarImage.State>>,
  Assert<Equal<Public.AvatarImageState, Upstream.AvatarImageState>>,
  Assert<Equal<Avatar.Image.State, UpstreamAvatar.Image.State>>,
  Assert<Equal<typeof Avatar.Image, typeof UpstreamAvatar.Image>>,
  Assert<Equal<Avatar.Image.Props, UpstreamAvatar.Image.Props>>,
  Assert<Equal<Public.AvatarImageProps, Upstream.AvatarImageProps>>,
  Assert<Equal<typeof Public.AvatarFallback, typeof Upstream.AvatarFallback>>,
  Assert<Equal<Public.AvatarFallback.Props, Upstream.AvatarFallback.Props>>,
  Assert<Equal<Public.AvatarFallback.State, Upstream.AvatarFallback.State>>,
  Assert<Equal<Public.AvatarFallbackState, Upstream.AvatarFallbackState>>,
  Assert<Equal<Avatar.Fallback.State, UpstreamAvatar.Fallback.State>>,
  Assert<Equal<typeof Avatar.Fallback, typeof UpstreamAvatar.Fallback>>,
  Assert<Equal<Avatar.Fallback.Props, UpstreamAvatar.Fallback.Props>>,
  Assert<Equal<Public.AvatarFallbackProps, Upstream.AvatarFallbackProps>>
]

function rejectedContracts() {
  // @ts-expect-error Only recipe-supported sizes belong on Root.
  const size = <Avatar.Root size="xl" />
  // @ts-expect-error No invented variant.
  const variant = <Avatar.Root variant="square" />
  // @ts-expect-error Size belongs on Root, not Fallback.
  const fallback = <Avatar.Fallback size="sm" />
  // @ts-expect-error Image has no style size option.
  const image = <Avatar.Image size="sm" />
  // @ts-expect-error No automatic fallback content.
  const initials = <Avatar.Root initials="AB" />
  const badge = <Avatar.Badge />
  const group = <Avatar.Group />
  const count = <Avatar.GroupCount />
  const cancellation = (
    // @ts-expect-error No invented cancellable event details.
    <Avatar.Image onLoadingStatusChange={(_status, details) => details.cancel()} />
  )
  return [size, variant, fallback, image, initials, badge, group, count, cancellation]
}
void rejectedContracts

const portrait =
  'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="20" height="20"%3E%3Crect width="20" height="20" fill="teal"/%3E%3C/svg%3E'
export function AvatarContractExample() {
  const rootRef = useRef<HTMLSpanElement>(null)
  const imageRef = useRef<HTMLImageElement>(null)
  const fallbackRef = useRef<HTMLSpanElement>(null)
  const [src, setSrc] = useState<string>()
  const [status, setStatus] = useState<ImageLoadingStatus>('idle')
  return (
    <section aria-label="Avatar contract">
      <button onClick={() => setSrc(portrait)}>Load fixture portrait</button>
      <button onClick={() => setSrc(undefined)}>Remove fixture portrait</button>
      <output>Fixture portrait: {status}</output>
      <Avatar.Root
        ref={rootRef}
        size="sm"
        className={() => 'consumer-avatar-root'}
        render={(props, state) => (
          <span {...props} data-fixture-status={state.imageLoadingStatus} />
        )}
      >
        <Avatar.Image
          ref={imageRef}
          src={src}
          alt="Fixture portrait"
          srcSet={src}
          sizes="64px"
          loading="eager"
          crossOrigin="anonymous"
          referrerPolicy="no-referrer"
          onLoadingStatusChange={setStatus}
          className={(state) =>
            state.imageLoadingStatus === 'loaded' ? 'consumer-avatar-image' : undefined
          }
          style={(state) => ({ opacity: state.imageLoadingStatus === 'loaded' ? 0.8 : 1 })}
          render={<img />}
        />
        <Avatar.Fallback
          ref={fallbackRef}
          className={() => 'consumer-avatar-fallback'}
          style={(state) => ({ letterSpacing: state.imageLoadingStatus === 'error' ? 2 : 0 })}
          render={(props, state) => (
            <span {...props} data-fixture-fallback={state.imageLoadingStatus} />
          )}
        >
          Caller fallback
        </Avatar.Fallback>
      </Avatar.Root>
    </section>
  )
}
