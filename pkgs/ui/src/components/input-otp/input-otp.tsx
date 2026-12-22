import * as React from 'react'
import { OTPInput, OTPInputContext } from 'input-otp'

import { cn } from '../../utils/cn.ts'
import { MinusIcon } from 'lucide-react'

import {
  inputOtpContainer,
  inputOtpFakeCaret,
  inputOtpFakeCaretWrapper,
  inputOtpGroup,
  inputOtpInput,
  inputOtpSeparator,
  inputOtpSlot
} from './input-otp.css.ts'

export function InputOTP({
  className,
  containerClassName,
  ...props
}: React.ComponentProps<typeof OTPInput> & {
  containerClassName?: string
}) {
  return (
    <OTPInput
      data-slot="input-otp"
      containerClassName={cn('cn-input-otp', inputOtpContainer, containerClassName)}
      spellCheck={false}
      className={cn(inputOtpInput, className)}
      {...props}
    />
  )
}

export function InputOTPGroup({ className, ...props }: React.ComponentProps<'div'>) {
  return <div data-slot="input-otp-group" className={cn(inputOtpGroup, className)} {...props} />
}

export function InputOTPSlot({
  index,
  className,
  ...props
}: React.ComponentProps<'div'> & {
  index: number
}) {
  const inputOTPContext = React.useContext(OTPInputContext)
  const { char, hasFakeCaret, isActive } = inputOTPContext?.slots[index] ?? {}

  return (
    <div
      data-slot="input-otp-slot"
      data-active={isActive}
      className={cn(inputOtpSlot, className)}
      {...props}
    >
      {char}
      {hasFakeCaret && (
        <div className={inputOtpFakeCaretWrapper}>
          <div className={inputOtpFakeCaret} />
        </div>
      )}
    </div>
  )
}

export function InputOTPSeparator({ ...props }: React.ComponentProps<'div'>) {
  return (
    <div data-slot="input-otp-separator" className={inputOtpSeparator} role="separator" {...props}>
      <MinusIcon />
    </div>
  )
}
