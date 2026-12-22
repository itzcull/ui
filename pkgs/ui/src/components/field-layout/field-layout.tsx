import { useMemo } from 'react'
import type { RecipeVariants } from '@vanilla-extract/recipes'

import { cn } from '../../utils/cn.ts'
import { Label } from '../label/label.tsx'
import { Separator } from '../separator/separator.tsx'
import {
  field,
  fieldContent,
  fieldDescription,
  fieldError,
  fieldErrorList,
  fieldGroup,
  fieldLabel,
  fieldLegend,
  fieldSeparator,
  fieldSeparatorContent,
  fieldSeparatorLine,
  fieldSet,
  fieldTitle
} from './field-layout.css.ts'

export function FieldSet({ className, ...props }: React.ComponentProps<'fieldset'>) {
  return <fieldset data-slot="field-set" className={cn(fieldSet, className)} {...props} />
}

export function FieldLegend({
  className,
  variant = 'legend',
  ...props
}: React.ComponentProps<'legend'> & { variant?: 'legend' | 'label' }) {
  return (
    <legend
      data-slot="field-legend"
      data-variant={variant}
      className={cn(fieldLegend({ variant }), className)}
      {...props}
    />
  )
}

export function FieldGroup({ className, ...props }: React.ComponentProps<'div'>) {
  return <div data-slot="field-group" className={cn(fieldGroup, className)} {...props} />
}

export function Field({
  className,
  orientation = 'vertical',
  ...props
}: React.ComponentProps<'div'> & RecipeVariants<typeof field>) {
  return (
    <div
      role="group"
      data-slot="field"
      data-orientation={orientation}
      className={cn(field({ orientation }), className)}
      {...props}
    />
  )
}

export function FieldContent({ className, ...props }: React.ComponentProps<'div'>) {
  return <div data-slot="field-content" className={cn(fieldContent, className)} {...props} />
}

export function FieldLabel({ className, ...props }: React.ComponentProps<typeof Label>) {
  return <Label data-slot="field-label" className={cn(fieldLabel, className)} {...props} />
}

export function FieldTitle({ className, ...props }: React.ComponentProps<'div'>) {
  return <div data-slot="field-label" className={cn(fieldTitle, className)} {...props} />
}

export function FieldDescription({ className, ...props }: React.ComponentProps<'p'>) {
  return <p data-slot="field-description" className={cn(fieldDescription, className)} {...props} />
}

export function FieldSeparator({
  children,
  className,
  ...props
}: React.ComponentProps<'div'> & {
  children?: React.ReactNode
}) {
  return (
    <div
      data-slot="field-separator"
      data-content={!!children}
      className={cn(fieldSeparator, className)}
      {...props}
    >
      <Separator className={fieldSeparatorLine} />
      {children && (
        <span className={fieldSeparatorContent} data-slot="field-separator-content">
          {children}
        </span>
      )}
    </div>
  )
}

export function FieldError({
  className,
  children,
  errors,
  ...props
}: React.ComponentProps<'div'> & {
  errors?: Array<{ message?: string } | undefined>
}) {
  const content = useMemo(() => {
    if (children) {
      return children
    }

    if (!errors?.length) {
      return null
    }

    const uniqueErrors = [...new Map(errors.map((error) => [error?.message, error])).values()]

    if (uniqueErrors?.length == 1) {
      return uniqueErrors[0]?.message
    }

    return (
      <ul className={fieldErrorList}>
        {uniqueErrors.map((error, index) => error?.message && <li key={index}>{error.message}</li>)}
      </ul>
    )
  }, [children, errors])

  if (!content) {
    return null
  }

  return (
    <div role="alert" data-slot="field-error" className={cn(fieldError, className)} {...props}>
      {content}
    </div>
  )
}
