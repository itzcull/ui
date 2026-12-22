import * as React from 'react'

import { label } from './label.css.ts'
import { cn } from '../../utils/cn.ts'

function Label({ className, ...props }: React.ComponentProps<'label'>) {
  return <label data-slot="label" className={cn(label, className)} {...props} />
}

export { Label }
