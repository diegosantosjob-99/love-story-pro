import { expect, within } from 'storybook/test'
import App from './App'

export default {
  title: 'Pages/App',
  component: App,
  parameters: {
    layout: 'fullscreen',
  },
}

export const Default = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)

    await expect(canvas.getByRole('heading', { level: 1, name: /l\s*o\s*v\s*e\s*s\s*t\s*o\s*r\s*y/i })).toBeInTheDocument()
    await expect(canvas.getByRole('heading', { name: /the journey began/i })).toBeInTheDocument()
    await expect(canvas.getByRole('button', { name: /rewatch our story/i })).toBeInTheDocument()
  },
}
