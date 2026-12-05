import { isAbsolute } from 'node:path'
import { defineConfig } from 'vite'

export default defineConfig({
  build: {
    rolldownOptions: {
      external(id) {
        if (id.startsWith('.') || isAbsolute(id) || id.startsWith('\0')) return false
        if (/^(react|@ui-sdk\/core)(\/|$)/.test(id)) return true
        throw new Error(`Unsupported runtime import: ${id}. Use @ui-sdk/core or the host framework.`)
      }
    },
    lib: {
      entry: 'src/index.ts',
      formats: ['es'],
      fileName: 'index'
    }
  }
})
