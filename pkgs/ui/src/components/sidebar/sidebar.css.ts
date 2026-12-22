import { createVar, globalStyle, style } from '@vanilla-extract/css'
import { recipe } from '@vanilla-extract/recipes'

import { themeVars } from '../../styles/theme.css.ts'

export const sidebarWidth = createVar()
export const sidebarWidthIcon = createVar()
export const skeletonWidth = createVar()

export const sidebarWrapper = style({
  display: 'flex',
  minHeight: '100svh',
  width: '100%',
  vars: {
    [sidebarWidth]: '16rem',
    [sidebarWidthIcon]: '3rem'
  },
  selectors: {
    '&:has([data-variant="inset"])': {
      backgroundColor: themeVars.color.sidebar
    }
  }
})

export const sidebarStatic = style({
  display: 'flex',
  height: '100%',
  width: sidebarWidth,
  flexDirection: 'column',
  backgroundColor: themeVars.color.sidebar,
  color: themeVars.color.sidebarForeground
})

export const sidebarMobileContent = style({
  width: sidebarWidth,
  padding: 0,
  backgroundColor: themeVars.color.sidebar,
  color: themeVars.color.sidebarForeground
})

export const sidebarMobileBody = style({
  display: 'flex',
  width: '100%',
  height: '100%',
  flexDirection: 'column'
})

export const sidebarDesktop = style({
  display: 'none',
  color: themeVars.color.sidebarForeground,
  '@media': {
    'screen and (min-width: 768px)': {
      display: 'block'
    }
  }
})

export const sidebarGap = style({
  position: 'relative',
  width: sidebarWidth,
  backgroundColor: 'transparent',
  transition: 'width 200ms linear',
  selectors: {
    '[data-collapsible="offcanvas"] &': {
      width: 0
    },
    '[data-side="right"] &': {
      transform: 'rotate(180deg)'
    },
    '[data-variant="floating"][data-collapsible="icon"] &, [data-variant="inset"][data-collapsible="icon"] &':
      {
        width: `calc(${sidebarWidthIcon} + 1rem)`
      },
    '[data-variant="sidebar"][data-collapsible="icon"] &': {
      width: sidebarWidthIcon
    }
  }
})

export const sidebarContainer = style({
  position: 'fixed',
  top: 0,
  bottom: 0,
  zIndex: 10,
  display: 'none',
  width: sidebarWidth,
  height: '100svh',
  transition: 'left 200ms linear, right 200ms linear, width 200ms linear',
  selectors: {
    '&[data-side="left"]': {
      left: 0
    },
    '&[data-side="right"]': {
      right: 0
    },
    '[data-side="left"][data-collapsible="offcanvas"] &': {
      left: `calc(${sidebarWidth} * -1)`
    },
    '[data-side="right"][data-collapsible="offcanvas"] &': {
      right: `calc(${sidebarWidth} * -1)`
    },
    '[data-variant="floating"] &, [data-variant="inset"] &': {
      padding: '0.5rem'
    },
    '[data-variant="floating"][data-collapsible="icon"] &, [data-variant="inset"][data-collapsible="icon"] &':
      {
        width: `calc(${sidebarWidthIcon} + 1rem + 2px)`
      },
    '[data-variant="sidebar"][data-collapsible="icon"] &': {
      width: sidebarWidthIcon
    },
    '[data-variant="sidebar"][data-side="left"] &': {
      borderRight: `1px solid ${themeVars.color.sidebarBorder}`
    },
    '[data-variant="sidebar"][data-side="right"] &': {
      borderLeft: `1px solid ${themeVars.color.sidebarBorder}`
    }
  },
  '@media': {
    'screen and (min-width: 768px)': {
      display: 'flex'
    }
  }
})

export const sidebarInner = style({
  display: 'flex',
  width: '100%',
  height: '100%',
  flexDirection: 'column',
  backgroundColor: themeVars.color.sidebar,
  selectors: {
    '[data-variant="floating"] &': {
      borderRadius: themeVars.radius.lg,
      boxShadow: '0 1px 2px 0 rgb(0 0 0 / 0.05)',
      boxSizing: 'border-box',
      border: `1px solid ${themeVars.color.sidebarBorder}`
    }
  }
})

export const sidebarTrigger = style({})

export const sidebarRail = style({
  position: 'absolute',
  top: 0,
  bottom: 0,
  zIndex: 20,
  display: 'none',
  width: '1rem',
  transition: 'all 150ms linear',
  selectors: {
    '&::after': {
      content: '""',
      position: 'absolute',
      top: 0,
      bottom: 0,
      insetInlineStart: '50%',
      width: '2px'
    },
    '&:hover::after': {
      backgroundColor: themeVars.color.sidebarBorder
    },
    '[data-side="left"] &': {
      right: '-1rem',
      transform: 'translateX(-50%)',
      cursor: 'w-resize'
    },
    '[data-side="right"] &': {
      left: 0,
      transform: 'translateX(-50%)',
      cursor: 'e-resize'
    },
    '[data-side="left"] &[data-state="collapsed"], [data-side="right"] &[data-state="collapsed"]': {
      transform: 'translateX(-50%)'
    },
    '[data-side="left"][data-state="collapsed"] &': {
      cursor: 'e-resize'
    },
    '[data-side="right"][data-state="collapsed"] &': {
      cursor: 'w-resize'
    },
    '[data-collapsible="offcanvas"] &': {
      transform: 'translateX(0)'
    },
    '[data-collapsible="offcanvas"] &::after': {
      insetInlineStart: '100%'
    },
    '[data-collapsible="offcanvas"] &:hover': {
      backgroundColor: themeVars.color.sidebar
    },
    '[data-side="left"][data-collapsible="offcanvas"] &': {
      right: '-0.5rem'
    },
    '[data-side="right"][data-collapsible="offcanvas"] &': {
      left: '-0.5rem'
    }
  },
  '@media': {
    'screen and (min-width: 640px)': {
      display: 'flex'
    }
  }
})

export const sidebarInset = style({
  position: 'relative',
  display: 'flex',
  width: '100%',
  flex: 1,
  flexDirection: 'column',
  backgroundColor: themeVars.color.background,
  '@media': {
    'screen and (min-width: 768px)': {
      selectors: {
        '[data-variant="inset"] ~ &': {
          margin: '0.5rem',
          marginLeft: 0,
          borderRadius: themeVars.radius.xl,
          boxShadow: '0 1px 2px 0 rgb(0 0 0 / 0.05)'
        },
        '[data-variant="inset"][data-state="collapsed"] ~ &': {
          marginLeft: '0.5rem'
        }
      }
    }
  }
})

export const sidebarInput = style({
  width: '100%',
  height: '2rem',
  backgroundColor: themeVars.color.background,
  boxShadow: 'none'
})

export const sidebarHeader = style({
  display: 'flex',
  flexDirection: 'column',
  gap: '0.5rem',
  padding: '0.5rem'
})

export const sidebarFooter = style({
  display: 'flex',
  flexDirection: 'column',
  gap: '0.5rem',
  padding: '0.5rem'
})

export const sidebarSeparator = style({
  width: 'auto',
  marginInline: '0.5rem',
  backgroundColor: themeVars.color.sidebarBorder
})

export const sidebarContent = style({
  display: 'flex',
  minHeight: 0,
  flex: 1,
  flexDirection: 'column',
  gap: '0.5rem',
  overflow: 'auto',
  selectors: {
    '[data-collapsible="icon"] &': {
      overflow: 'hidden'
    }
  },
  scrollbarWidth: 'none'
})

globalStyle(`${sidebarContent}::-webkit-scrollbar`, {
  display: 'none'
})

export const sidebarGroup = style({
  position: 'relative',
  display: 'flex',
  width: '100%',
  minWidth: 0,
  flexDirection: 'column',
  padding: '0.5rem'
})

export const sidebarGroupLabel = style({
  display: 'flex',
  height: '2rem',
  flexShrink: 0,
  alignItems: 'center',
  borderRadius: themeVars.radius.md,
  paddingInline: '0.75rem',
  fontSize: '0.75rem',
  fontWeight: 500,
  color: `color-mix(in oklab, ${themeVars.color.sidebarForeground} 70%, transparent)`,
  outline: 'none',
  transition: 'margin 200ms linear, opacity 200ms linear',
  selectors: {
    '&:focus-visible': {
      boxShadow: `0 0 0 2px ${themeVars.color.sidebarRing}`
    },
    '[data-collapsible="icon"] &': {
      marginTop: '-2rem',
      opacity: 0
    }
  }
})

globalStyle(`${sidebarGroupLabel} > svg`, {
  width: '1rem',
  height: '1rem',
  flexShrink: 0
})

export const sidebarGroupAction = style({
  position: 'absolute',
  top: '0.875rem',
  right: '0.75rem',
  display: 'flex',
  width: '1.25rem',
  aspectRatio: '1 / 1',
  alignItems: 'center',
  justifyContent: 'center',
  borderRadius: themeVars.radius.md,
  padding: 0,
  color: themeVars.color.sidebarForeground,
  outline: 'none',
  transition: 'transform 150ms ease',
  selectors: {
    '&::after': {
      content: '""',
      position: 'absolute',
      inset: '-0.5rem'
    },
    '&:hover': {
      backgroundColor: themeVars.color.sidebarAccent,
      color: themeVars.color.sidebarAccentForeground
    },
    '&:focus-visible': {
      boxShadow: `0 0 0 2px ${themeVars.color.sidebarRing}`
    },
    '[data-collapsible="icon"] &': {
      display: 'none'
    }
  }
})

globalStyle(`${sidebarGroupAction} > svg`, {
  width: '1rem',
  height: '1rem',
  flexShrink: 0
})

export const sidebarGroupContent = style({
  width: '100%',
  fontSize: '0.875rem'
})

export const sidebarMenu = style({
  display: 'flex',
  width: '100%',
  minWidth: 0,
  flexDirection: 'column',
  gap: '0.25rem'
})

export const sidebarMenuItem = style({
  position: 'relative'
})

export const sidebarMenuButton = recipe({
  base: {
    display: 'flex',
    width: '100%',
    alignItems: 'center',
    gap: '0.5rem',
    overflow: 'hidden',
    borderRadius: themeVars.radius.lg,
    paddingInline: '0.75rem',
    paddingBlock: '0.5rem',
    textAlign: 'left',
    fontSize: '0.875rem',
    outline: 'none',
    transition:
      'width 150ms ease, height 150ms ease, padding 150ms ease, background-color 150ms ease, color 150ms ease',
    selectors: {
      '[data-sidebar="menu-item"]:has([data-sidebar="menu-action"]) &': {
        paddingRight: '2rem'
      },
      '&:hover, &:active, &[data-open], &[data-active]': {
        backgroundColor: themeVars.color.sidebarAccent,
        color: themeVars.color.sidebarAccentForeground
      },
      '&:focus-visible': {
        boxShadow: `0 0 0 2px ${themeVars.color.sidebarRing}`
      },
      '&:disabled, &[aria-disabled="true"]': {
        pointerEvents: 'none',
        opacity: 0.5
      },
      '&[data-active]': {
        fontWeight: 500
      },
      '[data-collapsible="icon"] &': {
        width: '2rem',
        height: '2rem',
        padding: '0.5rem'
      }
    }
  },
  variants: {
    variant: {
      default: {},
      outline: {
        backgroundColor: themeVars.color.background,
        boxShadow: `0 0 0 1px ${themeVars.color.sidebarBorder}`,
        selectors: {
          '&:hover': {
            boxShadow: `0 0 0 1px ${themeVars.color.sidebarAccent}`
          }
        }
      }
    },
    size: {
      default: {
        height: '2.25rem',
        fontSize: '0.875rem'
      },
      sm: {
        height: '2rem',
        fontSize: '0.75rem'
      },
      lg: {
        height: '3.5rem',
        paddingInline: '0.75rem',
        fontSize: '0.875rem',
        selectors: {
          '[data-collapsible="icon"] &': {
            padding: 0
          }
        }
      }
    }
  },
  defaultVariants: {
    variant: 'default',
    size: 'default'
  }
})

globalStyle(`${sidebarMenuButton.classNames.base} svg`, {
  width: '1rem',
  height: '1rem',
  flexShrink: 0
})

globalStyle(`${sidebarMenuButton.classNames.base} > span:last-child`, {
  overflow: 'hidden',
  textOverflow: 'ellipsis',
  whiteSpace: 'nowrap'
})

export const sidebarMenuAction = style({
  position: 'absolute',
  top: '0.375rem',
  right: '0.25rem',
  display: 'flex',
  width: '1.25rem',
  aspectRatio: '1 / 1',
  alignItems: 'center',
  justifyContent: 'center',
  borderRadius: themeVars.radius.md,
  padding: 0,
  color: themeVars.color.sidebarForeground,
  outline: 'none',
  transition: 'transform 150ms ease, opacity 150ms ease, color 150ms ease',
  selectors: {
    '&::after': {
      content: '""',
      position: 'absolute',
      inset: '-0.5rem'
    },
    '&:hover': {
      backgroundColor: themeVars.color.sidebarAccent,
      color: themeVars.color.sidebarAccentForeground
    },
    '&:focus-visible': {
      boxShadow: `0 0 0 2px ${themeVars.color.sidebarRing}`
    },
    '[data-sidebar="menu-button"]:hover ~ &, [data-sidebar="menu-button"][data-active] ~ &': {
      color: themeVars.color.sidebarAccentForeground
    },
    '[data-sidebar="menu-button"][data-size="default"] ~ &': {
      top: '0.5rem'
    },
    '[data-sidebar="menu-button"][data-size="lg"] ~ &': {
      top: '0.625rem'
    },
    '[data-sidebar="menu-button"][data-size="sm"] ~ &': {
      top: '0.25rem'
    },
    '[data-collapsible="icon"] &': {
      display: 'none'
    }
  }
})

globalStyle(`${sidebarMenuAction} > svg`, {
  width: '1rem',
  height: '1rem',
  flexShrink: 0
})

export const sidebarMenuActionShowOnHover = style({
  '@media': {
    'screen and (min-width: 768px)': {
      opacity: 0
    }
  },
  selectors: {
    '[data-sidebar="menu-item"]:hover &, [data-sidebar="menu-item"]:focus-within &, [data-sidebar="menu-button"][data-active] ~ &, &[aria-expanded="true"]':
      {
        opacity: 1,
        color: themeVars.color.sidebarAccentForeground
      }
  }
})

export const sidebarMenuBadge = style({
  pointerEvents: 'none',
  position: 'absolute',
  right: '0.25rem',
  display: 'flex',
  minWidth: '1.25rem',
  height: '1.25rem',
  alignItems: 'center',
  justifyContent: 'center',
  borderRadius: themeVars.radius.md,
  paddingInline: '0.25rem',
  fontSize: '0.75rem',
  fontWeight: 500,
  fontVariantNumeric: 'tabular-nums',
  userSelect: 'none',
  color: themeVars.color.sidebarForeground,
  selectors: {
    '[data-sidebar="menu-button"]:hover ~ &, [data-sidebar="menu-button"][data-active] ~ &': {
      color: themeVars.color.sidebarAccentForeground
    },
    '[data-sidebar="menu-button"][data-size="default"] ~ &': {
      top: '0.375rem'
    },
    '[data-sidebar="menu-button"][data-size="lg"] ~ &': {
      top: '0.625rem'
    },
    '[data-sidebar="menu-button"][data-size="sm"] ~ &': {
      top: '0.25rem'
    },
    '[data-collapsible="icon"] &': {
      display: 'none'
    }
  }
})

export const sidebarMenuSkeleton = style({
  display: 'flex',
  height: '2rem',
  alignItems: 'center',
  gap: '0.5rem',
  borderRadius: themeVars.radius.md,
  paddingInline: '0.5rem'
})

export const sidebarMenuSkeletonIcon = style({
  width: '1rem',
  height: '1rem',
  borderRadius: themeVars.radius.md
})

export const sidebarMenuSkeletonText = style({
  height: '1rem',
  flex: 1,
  maxWidth: skeletonWidth
})

export const sidebarMenuSub = style({
  display: 'flex',
  minWidth: 0,
  flexDirection: 'column',
  gap: '0.25rem',
  marginInline: '0.875rem',
  paddingInline: '0.625rem',
  paddingBlock: '0.125rem',
  borderLeft: `1px solid ${themeVars.color.sidebarBorder}`,
  transform: 'translateX(1px)',
  selectors: {
    '[data-collapsible="icon"] &': {
      display: 'none'
    }
  }
})

export const sidebarMenuSubItem = style({
  position: 'relative'
})

export const sidebarMenuSubButton = recipe({
  base: {
    display: 'flex',
    minWidth: 0,
    height: '1.75rem',
    alignItems: 'center',
    gap: '0.5rem',
    overflow: 'hidden',
    borderRadius: themeVars.radius.md,
    paddingInline: '0.5rem',
    color: themeVars.color.sidebarForeground,
    outline: 'none',
    transform: 'translateX(-1px)',
    selectors: {
      '&:hover, &:active, &[data-active]': {
        backgroundColor: themeVars.color.sidebarAccent,
        color: themeVars.color.sidebarAccentForeground
      },
      '&:focus-visible': {
        boxShadow: `0 0 0 2px ${themeVars.color.sidebarRing}`
      },
      '&:disabled, &[aria-disabled="true"]': {
        pointerEvents: 'none',
        opacity: 0.5
      },
      '[data-collapsible="icon"] &': {
        display: 'none'
      }
    }
  },
  variants: {
    size: {
      sm: {
        fontSize: '0.75rem'
      },
      md: {
        fontSize: '0.875rem'
      }
    }
  },
  defaultVariants: {
    size: 'md'
  }
})

globalStyle(`${sidebarMenuSubButton.classNames.base} > span:last-child`, {
  overflow: 'hidden',
  textOverflow: 'ellipsis',
  whiteSpace: 'nowrap'
})

globalStyle(`${sidebarMenuSubButton.classNames.base} > svg`, {
  width: '1rem',
  height: '1rem',
  flexShrink: 0,
  color: themeVars.color.sidebarAccentForeground
})

globalStyle(`${sidebarMobileContent} > button`, {
  display: 'none'
})
