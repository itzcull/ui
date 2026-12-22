import * as ResizablePrimitive from 'react-resizable-panels'

import {
  resizableHandle,
  resizableHandleIcon,
  resizablePanel,
  resizablePanelGroup
} from './resizable.css.ts'
import { cn } from '../../utils/cn.ts'

export function ResizablePanelGroup({ className, ...props }: ResizablePrimitive.GroupProps) {
  return (
    <ResizablePrimitive.Group
      data-slot="resizable-panel-group"
      className={cn(resizablePanelGroup, className)}
      {...props}
    />
  )
}

export function ResizablePanel({ className, ...props }: ResizablePrimitive.PanelProps) {
  return (
    <ResizablePrimitive.Panel
      data-slot="resizable-panel"
      className={cn(resizablePanel, className)}
      {...props}
    />
  )
}

export function ResizableHandle({
  withHandle,
  className,
  ...props
}: ResizablePrimitive.SeparatorProps & {
  withHandle?: boolean
}) {
  return (
    <ResizablePrimitive.Separator
      data-slot="resizable-handle"
      className={cn(resizableHandle(), className)}
      {...props}
    >
      {withHandle && <div className={resizableHandleIcon} />}
    </ResizablePrimitive.Separator>
  )
}
