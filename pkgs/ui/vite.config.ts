import { existsSync, readdirSync } from 'node:fs'
import { isAbsolute } from 'node:path'
import { vanillaExtractPlugin } from '@vanilla-extract/vite-plugin'
import { defineConfig } from 'vite'

import packageJson from './package.json' with { type: 'json' }

const runtimePackages = Object.keys({ ...packageJson.dependencies, ...packageJson.peerDependencies })

// Every component directory is a public module, matching the `./*` export.
const componentsDirectory = 'src/components'
const components = existsSync(componentsDirectory) ? readdirSync(componentsDirectory) : []
const entries = components.map(name => {
  const module = `${componentsDirectory}/${name}/${name}`
  return existsSync(`${module}.tsx`) ? `${module}.tsx` : `${module}.ts`
})

export default defineConfig({
  plugins: [vanillaExtractPlugin({ identifiers: 'short' })],
  build: {
    cssCodeSplit: false,
    // Minifying rewrites theme values such as `oklch(1 0 0)`. Leave that to the consumer's build.
    cssMinify: false,
    rolldownOptions: {
      external(id) {
        if (id.startsWith('.') || isAbsolute(id) || id.startsWith('\0')) return false
        if (runtimePackages.some(name => id === name || id.startsWith(`${name}/`))) return true
        throw new Error(`Undeclared runtime import: ${id}. Add it to dependencies or peerDependencies.`)
      },
      output: {
        preserveModules: true,
        preserveModulesRoot: 'src',
        // Vanilla Extract in a consumer's build compiles every `*.css.js` file, so compiled styles need another name.
        entryFileNames: ({ name }) => `${name.replace(/\.css$/, '.styles')}.js`
      }
    },
    lib: {
      entry: ['src/styles/theme.css.ts', 'src/utils/cn.ts', ...entries],
      formats: ['es'],
      cssFileName: 'styles'
    }
  }
})
