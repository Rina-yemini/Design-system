import type { Meta, StoryObj } from '@storybook/angular';
import { componentWrapperDecorator } from '@storybook/angular';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressBarModule } from '@angular/material/progress-bar';

const meta: Meta = {
  title: 'Material Design 3/Cards',
  decorators: [
    componentWrapperDecorator((story) => `<div style="margin: 3em; max-width: 400px;">${story}</div>`),
  ],
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: `
# Angular Material Cards (M3)

Native Angular Material card components with Material Design 3 styling.

## Features
- ✅ Full M3 theming support
- ✅ Multiple appearance options (outlined, raised)
- ✅ Flexible layout sections (header, content, actions)
- ✅ Built-in accessibility
- ✅ Image support
- ✅ Avatar support

## Card Sections
- **mat-card-header**: Header section with title, subtitle, and avatar
- **mat-card-title**: Card title
- **mat-card-subtitle**: Card subtitle
- **mat-card-content**: Main content area
- **mat-card-actions**: Action buttons area
- **mat-card-footer**: Footer section
        `,
      },
    },
  },
};

export default meta;
type Story = StoryObj;

// Basic Card
export const BasicCard: Story = {
  render: () => ({
    template: `
      <mat-card>
        <mat-card-content>
          <p>This is a basic card with default appearance.</p>
        </mat-card-content>
      </mat-card>
    `,
    moduleMetadata: {
      imports: [MatCardModule],
    },
  }),
};

// Card with Header
export const CardWithHeader: Story = {
  render: () => ({
    template: `
      <mat-card>
        <mat-card-header>
          <mat-card-title>Card Title</mat-card-title>
          <mat-card-subtitle>Card Subtitle</mat-card-subtitle>
        </mat-card-header>
        <mat-card-content>
          <p>This is the main content of the card. It can contain any HTML elements.</p>
        </mat-card-content>
      </mat-card>
    `,
    moduleMetadata: {
      imports: [MatCardModule],
    },
  }),
};

// Card with Actions
export const CardWithActions: Story = {
  render: () => ({
    template: `
      <mat-card>
        <mat-card-header>
          <mat-card-title>Actions Card</mat-card-title>
          <mat-card-subtitle>Card with action buttons</mat-card-subtitle>
        </mat-card-header>
        <mat-card-content>
          <p>This card demonstrates action buttons at the bottom.</p>
        </mat-card-content>
        <mat-card-actions>
          <button mat-button color="primary">LIKE</button>
          <button mat-button>SHARE</button>
        </mat-card-actions>
      </mat-card>
    `,
    moduleMetadata: {
      imports: [MatCardModule, MatButtonModule],
    },
  }),
};

// Outlined Card (M3)
export const OutlinedCard: Story = {
  render: () => ({
    template: `
      <mat-card appearance="outlined">
        <mat-card-header>
          <mat-card-title>Outlined Card</mat-card-title>
          <mat-card-subtitle>M3 outlined appearance</mat-card-subtitle>
        </mat-card-header>
        <mat-card-content>
          <p>This card uses the outlined appearance (M3 style with border and no elevation).</p>
        </mat-card-content>
        <mat-card-actions>
          <button mat-button color="primary">ACTION</button>
        </mat-card-actions>
      </mat-card>
    `,
    moduleMetadata: {
      imports: [MatCardModule, MatButtonModule],
    },
  }),
};

// Raised Card (M3)
export const RaisedCard: Story = {
  render: () => ({
    template: `
      <mat-card appearance="raised">
        <mat-card-header>
          <mat-card-title>Raised Card</mat-card-title>
          <mat-card-subtitle>M3 raised appearance</mat-card-subtitle>
        </mat-card-header>
        <mat-card-content>
          <p>This card uses the raised appearance (M3 style with elevation).</p>
        </mat-card-content>
        <mat-card-actions>
          <button mat-raised-button color="primary">ACTION</button>
        </mat-card-actions>
      </mat-card>
    `,
    moduleMetadata: {
      imports: [MatCardModule, MatButtonModule],
    },
  }),
};

// Card with Avatar
export const CardWithAvatar: Story = {
  render: () => ({
    template: `
      <mat-card>
        <mat-card-header>
          <div mat-card-avatar style="background-color: var(--mat-sys-primary); display: flex; align-items: center; justify-content: center;">
            <mat-icon style="color: var(--mat-sys-on-primary);">account_circle</mat-icon>
          </div>
          <mat-card-title>User Name</mat-card-title>
          <mat-card-subtitle>user@example.com</mat-card-subtitle>
        </mat-card-header>
        <mat-card-content>
          <p>This card includes an avatar in the header.</p>
        </mat-card-content>
      </mat-card>
    `,
    moduleMetadata: {
      imports: [MatCardModule, MatIconModule],
    },
  }),
};

// Dashboard Card Example
export const DashboardCard: Story = {
  render: () => ({
    template: `
      <mat-card appearance="raised">
        <mat-card-header>
          <div mat-card-avatar style="
            background-color: var(--mat-sys-primary-container);
            color: var(--mat-sys-on-primary-container);
            display: flex;
            align-items: center;
            justify-content: center;
            border-radius: 12px;
          ">
            <mat-icon>trending_up</mat-icon>
          </div>
          <mat-card-title>Active Users</mat-card-title>
          <mat-card-subtitle>Users online in the past hour</mat-card-subtitle>
        </mat-card-header>
        <mat-card-content>
          <div style="font: var(--mat-sys-display-medium); font-weight: 700; margin: 16px 0;">
            1,248
          </div>
          <mat-progress-bar mode="determinate" value="72"></mat-progress-bar>
        </mat-card-content>
        <mat-card-actions>
          <button mat-button color="primary">VIEW DETAILS</button>
        </mat-card-actions>
      </mat-card>
    `,
    moduleMetadata: {
      imports: [MatCardModule, MatButtonModule, MatIconModule, MatProgressBarModule],
    },
  }),
};

// Card with Footer
export const CardWithFooter: Story = {
  render: () => ({
    template: `
      <mat-card>
        <mat-card-header>
          <mat-card-title>Card with Footer</mat-card-title>
        </mat-card-header>
        <mat-card-content>
          <p>This card has a footer section.</p>
        </mat-card-content>
        <mat-card-footer style="padding: 16px; background-color: var(--mat-sys-surface-variant); color: var(--mat-sys-on-surface-variant);">
          <p style="margin: 0; font: var(--mat-sys-body-small);">Last updated: 2 hours ago</p>
        </mat-card-footer>
      </mat-card>
    `,
    moduleMetadata: {
      imports: [MatCardModule],
    },
  }),
};

// Multiple Cards
export const MultipleCards: Story = {
  render: () => ({
    template: `
      <div style="display: flex; flex-direction: column; gap: 16px; max-width: 400px;">
        <mat-card appearance="outlined">
          <mat-card-header>
            <mat-card-title>Card 1</mat-card-title>
          </mat-card-header>
          <mat-card-content>
            <p>Outlined appearance</p>
          </mat-card-content>
        </mat-card>
        
        <mat-card appearance="raised">
          <mat-card-header>
            <mat-card-title>Card 2</mat-card-title>
          </mat-card-header>
          <mat-card-content>
            <p>Raised appearance</p>
          </mat-card-content>
        </mat-card>
        
        <mat-card>
          <mat-card-header>
            <mat-card-title>Card 3</mat-card-title>
          </mat-card-header>
          <mat-card-content>
            <p>Default appearance</p>
          </mat-card-content>
        </mat-card>
      </div>
    `,
    moduleMetadata: {
      imports: [MatCardModule],
    },
  }),
  decorators: [
    componentWrapperDecorator((story) => `<div style="margin: 3em;">${story}</div>`),
  ],
};

