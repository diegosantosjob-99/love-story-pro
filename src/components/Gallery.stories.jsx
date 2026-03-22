import { expect, within } from 'storybook/test'
import Gallery from './Gallery'

export default {
  title: 'Sections/Gallery',
  component: Gallery,
  parameters: {
    layout: 'fullscreen',
  },
}

export const Default = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)

    await expect(canvas.getByRole('heading', { level: 2, name: /memories in motion/i })).toBeInTheDocument()
    await expect(canvas.getByText(/sunset walk/i)).toBeInTheDocument()
    await expect(canvas.getByText(/deep connection/i)).toBeInTheDocument()
  },
}
