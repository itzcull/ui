import { globalLayer } from '@vanilla-extract/css'

// Applications declare this same order before their reset/utility imports.
globalLayer('theme')
globalLayer('base')
const componentLayer = globalLayer('cullen-ui')
globalLayer('components')
globalLayer('utilities')

export const defaultsLayer = globalLayer({ parent: componentLayer }, 'defaults')
export const recipeLayer = globalLayer({ parent: componentLayer }, 'recipes')
