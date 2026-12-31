import { defineConfig } from 'vite-plus'
import { playwright } from 'vite-plus/test/browser-playwright'

export default defineConfig({
  fmt: {
    singleQuote: true,
    semi: false,
    trailingComma: 'none',
    arrowParens: 'avoid'
  },
  test: {
    clearMocks: false,
    projects: [
      { test: { name: 'core', include: ['pkgs/core/src/**/*.test.ts'] } },
      {
        test: {
          name: 'react',
          include: ['pkgs/react/src/**/*.test.tsx'],
          browser: {
            enabled: true,
            headless: true,
            provider: playwright(),
            instances: [{ browser: 'chromium' }]
          }
        }
      }
    ]
  }
})
