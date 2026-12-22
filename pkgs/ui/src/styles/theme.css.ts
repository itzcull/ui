import { createGlobalTheme, createGlobalThemeContract } from '@vanilla-extract/css'
import { darkColorThemeValues, rootThemeValues, themeContract } from './theme-values.ts'

export const themeVars = createGlobalThemeContract(themeContract, (value) => `--${value}`)

createGlobalTheme(':root', themeVars.color, rootThemeValues.color)
createGlobalTheme(':root', themeVars.radius, {
  base: rootThemeValues.radius.base,
  sm: `calc(${themeVars.radius.base} * 0.6)`,
  md: `calc(${themeVars.radius.base} * 0.8)`,
  lg: themeVars.radius.base,
  xl: `calc(${themeVars.radius.base} * 1.4)`,
  '2xl': `calc(${themeVars.radius.base} * 1.8)`,
  '3xl': `calc(${themeVars.radius.base} * 2.2)`,
  '4xl': `calc(${themeVars.radius.base} * 2.6)`
})
createGlobalTheme(':root', themeVars.spacing, rootThemeValues.spacing)
createGlobalTheme('.dark', themeVars.color, darkColorThemeValues)
