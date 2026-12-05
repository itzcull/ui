import { defineConfig } from 'vite'

export default defineConfig({
  build: {
    rolldownOptions: { external: ['react', '@base-ui/react/button', '@ui-sdk/core', '@ui-sdk/react/primitive'] },
    lib: {
      entry: 'src/index.ts',
      formats: ['es'],
      fileName: 'index'
    }
  }
})
