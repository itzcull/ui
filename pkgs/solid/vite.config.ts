import { isAbsolute } from 'node:path'
import { defineConfig } from 'vite-plus'

export default defineConfig({
  build: {
    rolldownOptions: {
      external(id) {
        if (id.startsWith('.') || isAbsolute(id) || id.startsWith('\0')) return false
        if (/^(solid-js|@cullenlabs\/ui-core)(\/|$)/.test(id)) return true
        throw new Error(
          `Unsupported Solid runtime import: ${id}. Use @cullenlabs/ui-core or Solid.`
        )
      }
    },
    lib: {
      entry: 'src/index.ts',
      formats: ['es'],
      fileName: 'index'
    }
  }
})
