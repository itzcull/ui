import { style } from '@vanilla-extract/css'
import { recipe } from '@vanilla-extract/recipes'

export const carousel = style({
  position: 'relative'
})

export const carouselViewport = style({
  overflow: 'hidden'
})

export const carouselContent = recipe({
  base: {
    display: 'flex'
  },
  variants: {
    orientation: {
      horizontal: {
        marginLeft: '-1rem'
      },
      vertical: {
        marginTop: '-1rem',
        flexDirection: 'column'
      }
    }
  },
  defaultVariants: {
    orientation: 'horizontal'
  }
})

export const carouselItem = recipe({
  base: {
    minWidth: 0,
    flexShrink: 0,
    flexGrow: 0,
    flexBasis: '100%'
  },
  variants: {
    orientation: {
      horizontal: {
        paddingLeft: '1rem'
      },
      vertical: {
        paddingTop: '1rem'
      }
    }
  },
  defaultVariants: {
    orientation: 'horizontal'
  }
})

const carouselButtonBase = {
  position: 'absolute' as const,
  touchAction: 'manipulation' as const,
  borderRadius: '9999px'
}

export const carouselPrevious = recipe({
  base: carouselButtonBase,
  variants: {
    orientation: {
      horizontal: {
        top: '50%',
        left: '-3rem',
        transform: 'translateY(-50%)'
      },
      vertical: {
        top: '-3rem',
        left: '50%',
        transform: 'translateX(-50%) rotate(90deg)'
      }
    }
  },
  defaultVariants: {
    orientation: 'horizontal'
  }
})

export const carouselNext = recipe({
  base: carouselButtonBase,
  variants: {
    orientation: {
      horizontal: {
        top: '50%',
        right: '-3rem',
        transform: 'translateY(-50%)'
      },
      vertical: {
        bottom: '-3rem',
        left: '50%',
        transform: 'translateX(-50%) rotate(90deg)'
      }
    }
  },
  defaultVariants: {
    orientation: 'horizontal'
  }
})
