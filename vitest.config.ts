import { defineConfig } from 'vitest/config'
import { playwright } from '@vitest/browser-playwright'
import { storybookTest } from '@storybook/addon-vitest/vitest-plugin'

export default defineConfig({
  test: {
    attachmentsDir: 'test-results',
    projects: [
      {
        test: {
          name: 'unit',
          environment: 'node',
          include: ['src/**/*.test.ts', 'test/**/*.test.ts'],
          clearMocks: true,
          restoreMocks: true,
        },
      },
      {
        plugins: [storybookTest({
          storybookScript: 'npm run storybook -- --no-open',
        })],
        test: {
          name: 'storybook',
          // Allow the local browser runner to save failure screenshots for CI.
          api: { host: '127.0.0.1', allowWrite: true, allowExec: false },
          browser: {
            enabled: true,
            headless: true,
            screenshotFailures: true,
            provider: playwright(),
            instances: [{ browser: 'chromium' }],
          },
        },
      },
    ],
  },
})
