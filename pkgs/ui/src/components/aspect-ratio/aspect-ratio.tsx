import type { ComponentProps, CSSProperties } from 'react'
import { cn } from '../../utils/cn.ts'
import { root } from './aspect-ratio.css.ts'

export interface AspectRatioProps extends ComponentProps<'div'> {
  ratio: number
}

export function AspectRatio({ ratio, className, ...props }: AspectRatioProps) {
  const style = { '--ratio': ratio } as CSSProperties

  return <div data-slot="aspect-ratio" style={style} className={cn(root, className)} {...props} />
}
