import type { Meta, StoryObj } from '@storybook/angular';
import { App } from '../app/app';

const meta: Meta<App> = {
  title: 'Pages/Prototype Questionnaire',
  component: App,
  tags: ['autodocs'],
  parameters: {
    layout: 'fullscreen',
  },
};

export default meta;

type Story = StoryObj<App>;

export const Default: Story = {};







