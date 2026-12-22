import { cn } from '../../utils/cn.ts'

import { kbd, kbdGroup } from './kbd.css.ts'

export function Kbd({ className, ...props }: React.ComponentProps<'kbd'>) {
  return <kbd data-slot="kbd" className={cn(kbd, className)} {...props} />
}

export function KbdGroup({ className, ...props }: React.ComponentProps<'div'>) {
  return <kbd data-slot="kbd-group" className={cn(kbdGroup, className)} {...props} />
}
