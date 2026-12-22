import { vanillaExtractPlugin } from '@vanilla-extract/vite-plugin'
import react from '@vitejs/plugin-react'
import { playwright } from '@vitest/browser-playwright'
import { defineConfig } from 'vitest/config'

// Tests import `@cullenlabs/ui/*`, so they exercise the built package. Run the build first.
export default defineConfig({
  root: import.meta.dirname,
  plugins: [
    // Only the consumer fixtures are compiled here.
    vanillaExtractPlugin({ identifiers: 'short' }),
    react()
  ],
  // Prebundle these up front. Finding one mid-run makes Vite reload the page and fails the tests in progress.
  optimizeDeps: {
    include: [
      '@base-ui/react/*',
      '@vanilla-extract/dynamic',
      '@vanilla-extract/recipes/createRuntimeFn',
      'clsx',
      'lucide-react',
      'react-dom/client',
      'tailwind-merge'
    ]
  },
  resolve: { dedupe: ['react', 'react-dom'] },
  test: {
    name: 'ui',
    globals: true,
    restoreMocks: true,
    include: ['src/**/*.test.tsx'],
    setupFiles: ['./vitest.setup.ts'],
    browser: { enabled: true, headless: true, screenshotFailures: false, provider: playwright(), instances: [{ browser: 'chromium' }] }
  }
})
