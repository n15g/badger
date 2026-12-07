// noinspection JSUnusedGlobalSymbols

import type { Preview } from '@storybook/react-vite'
import '../src/app/global.css'
import StorybookProviders from './StorybookProviders.tsx'
import { createStorybookDb, getStorybookDb } from './storybook-db.ts'
import { getStorybookScenario } from './storybook-scenario.ts'

const preview: Preview = {
  globalTypes: {
    theme: {
      description: 'Badger preview theme',
      toolbar: {
        title: 'Theme',
        icon: 'paintbrush',
        items: [
          { value: 'light', title: 'Light' },
          { value: 'dark', title: 'Dark' },
        ],
      },
    },
  },
  initialGlobals: { theme: 'light' },
  async beforeEach({ parameters, loaded }) {
    const scenario = getStorybookScenario(parameters)
    if (scenario.characters === undefined) return
    const { db, cleanup } = await createStorybookDb(scenario.characters)
    loaded.badgerDb = db
    return cleanup
  },
  parameters: {
    layout: 'centered',
  },
  decorators: [
    (Story, { id, parameters, loaded, globals }) => {
      const scenario = getStorybookScenario(parameters)
      return (
        <StorybookProviders key={id}
                            scenario={scenario}
                            db={scenario.characters === undefined ? undefined : getStorybookDb(loaded)}
                            mode={globals.theme === 'dark' ? 'dark' : 'light'}>
          <Story/>
        </StorybookProviders>
      )
    },
  ],
}

export default preview
