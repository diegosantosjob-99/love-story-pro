import { expect, within } from 'storybook/test'
import HorizontalTimeline from './HorizontalTimeline'

export default {
  title: 'Sections/Horizontal Timeline',
  component: HorizontalTimeline,
  parameters: {
    layout: 'fullscreen',
  },
}

export const Default = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)

    await expect(canvas.getByText(/feb 2020/i)).toBeInTheDocument()
    await expect(canvas.getByRole('heading', { level: 3, name: /where it began/i })).toBeInTheDocument()
    await expect(canvas.getByText(/traveling together/i)).toBeInTheDocument()
  },
}
