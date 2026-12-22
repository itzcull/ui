import { playwright } from '@vitest/browser-playwright'
import { defineConfig } from 'vitest/config'

export default defineConfig({
  test: {
    projects: [
      'pkgs/ui/vitest.config.ts',
      { test: { name: 'core', include: ['pkgs/core/src/**/*.test.ts'] } },
      {
        test: {
          name: 'react',
          include: ['pkgs/react/src/**/*.test.tsx'],
          browser: { enabled: true, headless: true, provider: playwright(), instances: [{ browser: 'chromium' }] }
        }
      }
    ]
  }
})
