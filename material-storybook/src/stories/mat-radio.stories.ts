import type { Meta, StoryObj } from '@storybook/angular';
import { componentWrapperDecorator } from '@storybook/angular';
import { MatRadioModule } from '@angular/material/radio';
import { FormsModule } from '@angular/forms';

const meta: Meta = {
  title: 'Material Design 3/Radio Buttons',
  decorators: [
    componentWrapperDecorator((story) => `<div style="margin: 3em">${story}</div>`),
  ],
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: `
# Angular Material Radio Buttons (M3)

Native Angular Material radio button components with Material Design 3 styling.

## Features
- ✅ Full M3 theming support
- ✅ Built-in accessibility (ARIA)
- ✅ Keyboard navigation
- ✅ Form integration (ngModel, Reactive Forms)
- ✅ Multiple color options
- ✅ Disabled states
- ✅ Label positioning

## Components
- **mat-radio-group**: Container for radio buttons
- **mat-radio-button**: Individual radio button
        `,
      },
    },
  },
};

export default meta;
type Story = StoryObj;

// Basic Radio Group
export const BasicRadioGroup: Story = {
  render: () => ({
    template: `
      <mat-radio-group aria-label="Select an option">
        <mat-radio-button value="1">Option 1</mat-radio-button>
        <mat-radio-button value="2">Option 2</mat-radio-button>
        <mat-radio-button value="3">Option 3</mat-radio-button>
      </mat-radio-group>
    `,
    moduleMetadata: {
      imports: [MatRadioModule],
    },
  }),
};

// With ngModel
export const WithNgModel: Story = {
  render: () => ({
    props: {
      favoriteSeason: 'Spring',
    },
    template: `
      <div>
        <label id="radio-group-label">Pick your favorite season:</label>
        <mat-radio-group
          aria-labelledby="radio-group-label"
          [(ngModel)]="favoriteSeason">
          <mat-radio-button value="Spring">Spring</mat-radio-button>
          <mat-radio-button value="Summer">Summer</mat-radio-button>
          <mat-radio-button value="Autumn">Autumn</mat-radio-button>
          <mat-radio-button value="Winter">Winter</mat-radio-button>
        </mat-radio-group>
        <p>Your favorite season is: {{favoriteSeason}}</p>
      </div>
    `,
    moduleMetadata: {
      imports: [MatRadioModule, FormsModule],
    },
  }),
};

// Color Options
export const ColorOptions: Story = {
  render: () => ({
    template: `
      <div style="display: flex; flex-direction: column; gap: 16px;">
        <mat-radio-group value="primary">
          <mat-radio-button value="primary" color="primary">Primary</mat-radio-button>
        </mat-radio-group>
        
        <mat-radio-group value="accent">
          <mat-radio-button value="accent" color="accent">Accent</mat-radio-button>
        </mat-radio-group>
        
        <mat-radio-group value="warn">
          <mat-radio-button value="warn" color="warn">Warn</mat-radio-button>
        </mat-radio-group>
      </div>
    `,
    moduleMetadata: {
      imports: [MatRadioModule],
    },
  }),
};

// Disabled Radio Buttons
export const DisabledRadioButtons: Story = {
  render: () => ({
    template: `
      <mat-radio-group aria-label="Select an option">
        <mat-radio-button value="1">Enabled</mat-radio-button>
        <mat-radio-button value="2" disabled>Disabled</mat-radio-button>
        <mat-radio-button value="3" checked disabled>Disabled & Checked</mat-radio-button>
      </mat-radio-group>
    `,
    moduleMetadata: {
      imports: [MatRadioModule],
    },
  }),
};

// Label Position
export const LabelPosition: Story = {
  render: () => ({
    template: `
      <div style="display: flex; flex-direction: column; gap: 16px;">
        <mat-radio-group>
          <mat-radio-button value="1" labelPosition="before">Label Before</mat-radio-button>
          <mat-radio-button value="2" labelPosition="after">Label After</mat-radio-button>
        </mat-radio-group>
      </div>
    `,
    moduleMetadata: {
      imports: [MatRadioModule],
    },
  }),
};

// Vertical Layout
export const VerticalLayout: Story = {
  render: () => ({
    template: `
      <mat-radio-group 
        aria-label="Select an option"
        style="display: flex; flex-direction: column; gap: 8px;">
        <mat-radio-button value="1">Option 1</mat-radio-button>
        <mat-radio-button value="2">Option 2</mat-radio-button>
        <mat-radio-button value="3">Option 3</mat-radio-button>
        <mat-radio-button value="4">Option 4</mat-radio-button>
      </mat-radio-group>
    `,
    moduleMetadata: {
      imports: [MatRadioModule],
    },
  }),
};

// Horizontal Layout
export const HorizontalLayout: Story = {
  render: () => ({
    template: `
      <mat-radio-group 
        aria-label="Select an option"
        style="display: flex; gap: 16px;">
        <mat-radio-button value="1">Option 1</mat-radio-button>
        <mat-radio-button value="2">Option 2</mat-radio-button>
        <mat-radio-button value="3">Option 3</mat-radio-button>
      </mat-radio-group>
    `,
    moduleMetadata: {
      imports: [MatRadioModule],
    },
  }),
};

// All States Demo
export const AllStates: Story = {
  render: () => ({
    template: `
      <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 24px;">
        <div>
          <h3>Enabled</h3>
          <mat-radio-group style="display: flex; flex-direction: column; gap: 8px;">
            <mat-radio-button value="1">Unselected</mat-radio-button>
            <mat-radio-button value="2" checked>Selected</mat-radio-button>
          </mat-radio-group>
        </div>
        
        <div>
          <h3>Disabled</h3>
          <mat-radio-group style="display: flex; flex-direction: column; gap: 8px;">
            <mat-radio-button value="3" disabled>Disabled Unselected</mat-radio-button>
            <mat-radio-button value="4" disabled checked>Disabled Selected</mat-radio-button>
          </mat-radio-group>
        </div>
      </div>
    `,
    moduleMetadata: {
      imports: [MatRadioModule],
    },
  }),
};

