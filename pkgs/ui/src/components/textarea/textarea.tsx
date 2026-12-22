import * as React from 'react'

import { textarea } from './textarea.css.ts'
import { cn } from '../../utils/cn.ts'

function Textarea({ className, ...props }: React.ComponentProps<'textarea'>) {
  return <textarea data-slot="textarea" className={cn(textarea, className)} {...props} />
}

export { Textarea }
