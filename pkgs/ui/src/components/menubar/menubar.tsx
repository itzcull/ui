import { forwardRef } from 'react'
import { Menubar as MenubarPrimitive } from '@base-ui/react/menubar'
import { cn } from '../../utils/cn.ts'
import { menubar } from './menubar.css.ts'

export type * from '@base-ui/react/menubar'

export const Menubar: typeof MenubarPrimitive = forwardRef<HTMLDivElement, MenubarPrimitive.Props>(
  function Menubar({ className, ...props }, ref) {
    return (
      <MenubarPrimitive
        {...props}
        ref={ref}
        className={
          typeof className === 'function'
            ? (state) => cn(menubar(), className(state))
            : cn(menubar(), className)
        }
      />
    )
  }
)

export namespace Menubar {
  export type Props = MenubarPrimitive.Props
  export type State = MenubarPrimitive.State
}
