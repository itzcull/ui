import { cn } from '../../utils/cn.ts'
import { Loader2Icon } from 'lucide-react'

import { spinner } from './spinner.css.ts'

export function Spinner({ className, ...props }: React.ComponentProps<'svg'>) {
  return (
    <Loader2Icon role="status" aria-label="Loading" className={cn(spinner, className)} {...props} />
  )
}
