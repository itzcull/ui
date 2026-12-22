import { cn } from '../../utils/cn.ts'

import { skeleton } from './skeleton.css.ts'

function Skeleton({ className, ...props }: React.ComponentProps<'div'>) {
  return <div data-slot="skeleton" className={cn(skeleton, className)} {...props} />
}

export { Skeleton }
