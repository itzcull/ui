import { isAbsolute } from 'node:path'
import { defineConfig } from 'vite-plus'

export default defineConfig({
  build: {
    rolldownOptions: {
      external(id) {
        if (id.startsWith('.') || isAbsolute(id) || id.startsWith('\0')) return false
        if (/^@ui-sdk\/core(\/|$)/.test(id)) return true
        throw new Error(`Unsupported core runtime import: ${id}. Use @ui-sdk/core.`)
      }
    },
    lib: {
      entry: 'src/index.ts',
      formats: ['es'],
      fileName: 'index'
    }
  }
})
