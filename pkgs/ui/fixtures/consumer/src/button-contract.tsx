import { createRef, type ComponentPropsWithRef } from 'react'
import {
  Button as UpstreamButton,
  type ButtonProps as UpstreamProps,
  type ButtonState as UpstreamState
} from '@base-ui/react/button'
import {
  Button,
  type ButtonProps,
  type ButtonState,
  type ButtonVariants,
  buttonVariants
} from '@cullenlabs/ui/button'

type Assert<T extends true> = T
type Equal<A, B> =
  (<T>() => T extends A ? 1 : 2) extends <T>() => T extends B ? 1 : 2 ? true : false

export type ButtonContract = [
  Assert<Equal<Pick<ButtonProps, keyof UpstreamProps>, UpstreamProps>>,
  Assert<Equal<ButtonState, UpstreamState>>,
  Assert<Equal<Pick<Button.Props, keyof UpstreamButton.Props>, UpstreamButton.Props>>,
  Assert<Equal<Button.State, UpstreamButton.State>>,
  Assert<
    Equal<
      Pick<
        ComponentPropsWithRef<typeof Button>,
        keyof ComponentPropsWithRef<typeof UpstreamButton>
      >,
      Pick<
        ComponentPropsWithRef<typeof UpstreamButton>,
        keyof ComponentPropsWithRef<typeof UpstreamButton>
      >
    >
  >,
  Assert<Equal<Button.Props, ButtonProps>>,
  Assert<Equal<Pick<ButtonProps, keyof ButtonVariants>, ButtonVariants>>,
  Assert<
    Equal<
      NonNullable<ButtonProps['variant']>,
      'default' | 'secondary' | 'outline' | 'ghost' | 'destructive' | 'link'
    >
  >,
  Assert<
    Equal<
      NonNullable<ButtonProps['size']>,
      'default' | 'xs' | 'sm' | 'lg' | 'icon' | 'icon-xs' | 'icon-sm' | 'icon-lg'
    >
  >,
  Assert<Equal<Extract<'rounded' | 'primary', keyof ButtonProps>, never>>
]

export function ButtonContractExample() {
  const ref = createRef<HTMLElement>()
  return (
    <>
      <Button className="consumer-button">Earlier consumer CSS</Button>
      <Button
        ref={ref}
        variant="outline"
        size="sm"
        disabled
        focusableWhenDisabled
        className={(state: ButtonState) => (state.disabled ? 'consumer-button' : undefined)}
        style={(state) => ({ letterSpacing: state.disabled ? '2px' : undefined })}
      >
        Typed state callbacks
      </Button>
      <a href="#fixture" className={buttonVariants({ variant: 'link' })}>
        Semantic link
      </a>
      <Button nativeButton={false} render={<a href="#fixture" />}>
        Element rendering
      </Button>
      <Button render={(props, state) => <button {...props} data-available={!state.disabled} />}>
        Callback rendering
      </Button>
    </>
  )
}
