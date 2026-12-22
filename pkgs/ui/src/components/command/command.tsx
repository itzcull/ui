import * as React from 'react'
import { Command as CommandPrimitive } from 'cmdk'

import { cn } from '../../utils/cn.ts'
import { Button } from '../button/button.tsx'
import { Dialog } from '../dialog/dialog.tsx'
import { InputGroup, InputGroupAddon } from '../input-group/input-group.tsx'
import { SearchIcon, CheckIcon, XIcon } from 'lucide-react'
import {
  command,
  commandDialogContent,
  commandEmpty,
  commandGroup,
  commandInput,
  commandInputGroup,
  commandInputIcon,
  commandInputWrapper,
  commandItem,
  commandItemCheck,
  commandList,
  commandSeparator,
  commandShortcut
} from './command.css.ts'

export function Command({ className, ...props }: React.ComponentProps<typeof CommandPrimitive>) {
  return <CommandPrimitive data-slot="command" className={cn(command, className)} {...props} />
}

export function CommandDialog({
  title = 'Command Palette',
  description = 'Search for a command to run...',
  children,
  className,
  showCloseButton = false,
  ...props
}: Omit<Dialog.Root.Props, 'children'> & {
  title?: string
  description?: string
  className?: string
  showCloseButton?: boolean
  children: React.ReactNode
}) {
  return (
    <Dialog.Root {...props}>
      <Dialog.Portal>
        <Dialog.Backdrop />
        <Dialog.Popup className={cn(commandDialogContent, className)}>
          <div className="sr-only">
            <Dialog.Title>{title}</Dialog.Title>
            <Dialog.Description>{description}</Dialog.Description>
          </div>
          {children}
          {showCloseButton && (
            <Dialog.Close
              aria-label="Close dialog"
              render={<Button variant="ghost" size="icon-sm" className="absolute top-4 right-4" />}
            >
              <XIcon />
              <span className="sr-only">Close</span>
            </Dialog.Close>
          )}
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  )
}

export function CommandInput({
  className,
  ...props
}: React.ComponentProps<typeof CommandPrimitive.Input>) {
  return (
    <div data-slot="command-input-wrapper" className={commandInputWrapper}>
      <InputGroup className={commandInputGroup}>
        <CommandPrimitive.Input
          data-slot="command-input"
          className={cn(commandInput, className)}
          {...props}
        />
        <InputGroupAddon>
          <SearchIcon className={commandInputIcon} />
        </InputGroupAddon>
      </InputGroup>
    </div>
  )
}

export function CommandList({
  className,
  ...props
}: React.ComponentProps<typeof CommandPrimitive.List>) {
  return (
    <CommandPrimitive.List
      data-slot="command-list"
      className={cn(commandList, className)}
      {...props}
    />
  )
}

export function CommandEmpty({
  className,
  ...props
}: React.ComponentProps<typeof CommandPrimitive.Empty>) {
  return (
    <CommandPrimitive.Empty
      data-slot="command-empty"
      className={cn(commandEmpty, className)}
      {...props}
    />
  )
}

export function CommandGroup({
  className,
  ...props
}: React.ComponentProps<typeof CommandPrimitive.Group>) {
  return (
    <CommandPrimitive.Group
      data-slot="command-group"
      className={cn(commandGroup, className)}
      {...props}
    />
  )
}

export function CommandSeparator({
  className,
  ...props
}: React.ComponentProps<typeof CommandPrimitive.Separator>) {
  return (
    <CommandPrimitive.Separator
      data-slot="command-separator"
      className={cn(commandSeparator, className)}
      {...props}
    />
  )
}

export function CommandItem({
  className,
  children,
  ...props
}: React.ComponentProps<typeof CommandPrimitive.Item>) {
  return (
    <CommandPrimitive.Item
      data-slot="command-item"
      className={cn(commandItem, className)}
      {...props}
    >
      {children}
      <CheckIcon className={commandItemCheck} />
    </CommandPrimitive.Item>
  )
}

export function CommandShortcut({ className, ...props }: React.ComponentProps<'span'>) {
  return <span data-slot="command-shortcut" className={cn(commandShortcut, className)} {...props} />
}
