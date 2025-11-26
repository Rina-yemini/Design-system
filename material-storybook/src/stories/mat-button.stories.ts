import type { Meta, StoryObj } from '@storybook/angular';
import { argsToTemplate, componentWrapperDecorator } from '@storybook/angular';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';

const meta: Meta = {
  title: 'Material Design 3/Buttons',
  decorators: [
    componentWrapperDecorator((story) => `<div style="margin: 3em">${story}</div>`),
  ],
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: `
# Angular Material Buttons (M3)

Native Angular Material button components with Material Design 3 styling.

## Button Types
- **mat-button**: Basic text button
- **mat-raised-button**: Contained button with elevation
- **mat-flat-button**: Filled button without elevation (M3 filled)
- **mat-stroked-button**: Outlined button
- **mat-icon-button**: Icon-only button
- **mat-fab**: Floating action button
- **mat-mini-fab**: Mini floating action button

## Features
- ✅ Full M3 theming support
- ✅ Built-in accessibility
- ✅ Multiple color options
- ✅ Icon support
- ✅ Disabled states
        `,
      },
    },
  },
  argTypes: {
    label: {
      control: 'text',
      description: 'Button label text',
    },
    color: {
      control: 'select',
      options: ['primary', 'accent', 'warn', ''],
      description: 'Button color theme',
    },
    disabled: {
      control: 'boolean',
      description: 'Whether the button is disabled',
    },
  },
  args: {
    label: 'Button',
    color: 'primary',
    disabled: false,
  },
};

export default meta;
type Story = StoryObj;

// Basic (Text) Buttons
export const Basic: Story = {
  render: (args) => ({
    props: args,
    template: `<button mat-button [color]="color" [disabled]="disabled">{{label}}</button>`,
    moduleMetadata: {
      imports: [MatButtonModule],
    },
  }),
};

export const BasicWithIcon: Story = {
  render: (args) => ({
    props: args,
    template: `
      <button mat-button [color]="color" [disabled]="disabled">
        <mat-icon>favorite</mat-icon>
        {{label}}
      </button>
    `,
    moduleMetadata: {
      imports: [MatButtonModule, MatIconModule],
    },
  }),
};

// Raised Buttons (Elevated)
export const Raised: Story = {
  render: (args) => ({
    props: args,
    template: `<button mat-raised-button [color]="color" [disabled]="disabled">{{label}}</button>`,
    moduleMetadata: {
      imports: [MatButtonModule],
    },
  }),
};

export const RaisedWithIcon: Story = {
  render: (args) => ({
    props: args,
    template: `
      <button mat-raised-button [color]="color" [disabled]="disabled">
        <mat-icon>cloud_upload</mat-icon>
        {{label}}
      </button>
    `,
    moduleMetadata: {
      imports: [MatButtonModule, MatIconModule],
    },
  }),
  args: {
    label: 'Upload',
  },
};

// Flat Buttons (M3 Filled)
export const Flat: Story = {
  render: (args) => ({
    props: args,
    template: `<button mat-flat-button [color]="color" [disabled]="disabled">{{label}}</button>`,
    moduleMetadata: {
      imports: [MatButtonModule],
    },
  }),
};

export const FlatWithIcon: Story = {
  render: (args) => ({
    props: args,
    template: `
      <button mat-flat-button [color]="color" [disabled]="disabled">
        <mat-icon>save</mat-icon>
        {{label}}
      </button>
    `,
    moduleMetadata: {
      imports: [MatButtonModule, MatIconModule],
    },
  }),
  args: {
    label: 'Save',
  },
};

// Stroked Buttons (Outlined)
export const Stroked: Story = {
  render: (args) => ({
    props: args,
    template: `<button mat-stroked-button [color]="color" [disabled]="disabled">{{label}}</button>`,
    moduleMetadata: {
      imports: [MatButtonModule],
    },
  }),
};

export const StrokedWithIcon: Story = {
  render: (args) => ({
    props: args,
    template: `
      <button mat-stroked-button [color]="color" [disabled]="disabled">
        <mat-icon>edit</mat-icon>
        {{label}}
      </button>
    `,
    moduleMetadata: {
      imports: [MatButtonModule, MatIconModule],
    },
  }),
  args: {
    label: 'Edit',
  },
};

// Icon Buttons
export const IconButton: Story = {
  render: (args) => ({
    props: args,
    template: `
      <button mat-icon-button [color]="color" [disabled]="disabled" aria-label="Example icon button">
        <mat-icon>favorite</mat-icon>
      </button>
    `,
    moduleMetadata: {
      imports: [MatButtonModule, MatIconModule],
    },
  }),
};

// FAB (Floating Action Button)
export const FAB: Story = {
  render: (args) => ({
    props: args,
    template: `
      <button mat-fab [color]="color" [disabled]="disabled" aria-label="Example fab">
        <mat-icon>add</mat-icon>
      </button>
    `,
    moduleMetadata: {
      imports: [MatButtonModule, MatIconModule],
    },
  }),
};

export const MiniFAB: Story = {
  render: (args) => ({
    props: args,
    template: `
      <button mat-mini-fab [color]="color" [disabled]="disabled" aria-label="Example mini fab">
        <mat-icon>edit</mat-icon>
      </button>
    `,
    moduleMetadata: {
      imports: [MatButtonModule, MatIconModule],
    },
  }),
};

// Color Variants
export const AllColors: Story = {
  render: () => ({
    template: `
      <div style="display: flex; gap: 16px; flex-wrap: wrap;">
        <button mat-flat-button color="primary">Primary</button>
        <button mat-flat-button color="accent">Accent</button>
        <button mat-flat-button color="warn">Warn</button>
        <button mat-flat-button>Default</button>
      </div>
    `,
    moduleMetadata: {
      imports: [MatButtonModule],
    },
  }),
};

// Disabled States
export const DisabledStates: Story = {
  render: () => ({
    template: `
      <div style="display: flex; gap: 16px; flex-wrap: wrap; flex-direction: column; align-items: flex-start;">
        <button mat-button disabled>Basic Disabled</button>
        <button mat-raised-button disabled>Raised Disabled</button>
        <button mat-flat-button disabled>Flat Disabled</button>
        <button mat-stroked-button disabled>Stroked Disabled</button>
        <button mat-icon-button disabled><mat-icon>favorite</mat-icon></button>
      </div>
    `,
    moduleMetadata: {
      imports: [MatButtonModule, MatIconModule],
    },
  }),
};

