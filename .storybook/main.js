/** @type { import('@storybook/react-vite').StorybookConfig } */
const config = {
  stories: [
    '../src/App.stories.jsx',
    '../src/components/*.stories.jsx',
  ],
  addons: [
    '@storybook/addon-vitest',
    '@storybook/addon-a11y',
    '@storybook/addon-docs',
  ],
  framework: '@storybook/react-vite',
}

export default config
