// noinspection JSUnusedGlobalSymbols

import type { StorybookConfig } from '@storybook/react-vite'

const config: StorybookConfig = {
  stories: [
    '../src/app/**/*.stories.@(ts|tsx|js|jsx)'
  ],
  addons: [
    '@storybook/addon-vitest'
  ],
  framework: {
    'name': '@storybook/react-vite',
    'options': {}
  },
  storySorts: [{ method: 'alphabetical' }],
}

export default config
