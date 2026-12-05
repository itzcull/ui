import { defineConfig } from 'vite'

export default defineConfig({
  build: {
    rolldownOptions: { external: ['react', '@base-ui/react/button'] },
    lib: {
      entry: 'src/index.ts',
      formats: ['es'],
      fileName: 'index'
    }
  }
})
