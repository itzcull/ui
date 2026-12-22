import { createGlobalThemeContract } from '@vanilla-extract/css'

// Base UI writes these variables at runtime. Their names must remain unhashed.
export const baseUiVars = createGlobalThemeContract({
  positioner: {
    anchorWidth: 'anchor-width',
    availableHeight: 'available-height',
    availableWidth: 'available-width',
    transformOrigin: 'transform-origin',
    width: 'positioner-width',
    height: 'positioner-height'
  },
  accordion: {
    panelHeight: 'accordion-panel-height'
  },
  drawer: {
    swipeProgress: 'drawer-swipe-progress',
    swipeMovementX: 'drawer-swipe-movement-x',
    swipeMovementY: 'drawer-swipe-movement-y',
    snapPointOffset: 'drawer-snap-point-offset',
    swipeStrength: 'drawer-swipe-strength'
  }
})
