import type { Meta, StoryObj } from '@storybook/angular';
import { Component } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatRadioModule } from '@angular/material/radio';
import { MatCardModule } from '@angular/material/card';
import { MatProgressBarModule } from '@angular/material/progress-bar';

@Component({
  selector: 'app-m3-overview',
  standalone: true,
  imports: [MatButtonModule, MatIconModule, MatRadioModule, MatCardModule, MatProgressBarModule],
  template: `
    <div class="m3-overview">
      <section class="m3-section">
        <h2 class="m3-section-title">Material Design 3 with Angular Material</h2>
        <p class="m3-description">
          This Storybook showcases native Angular Material components with full Material Design 3 compliance.
          All components use M3 design tokens, color system, typography, elevation, and motion.
        </p>
      </section>

      <section class="m3-section">
        <h3 class="m3-section-subtitle">Button Variants</h3>
        <div class="m3-grid">
          <div class="m3-item">
            <button mat-flat-button color="primary">Filled</button>
            <span class="m3-label">Filled (Flat)</span>
          </div>
          <div class="m3-item">
            <button mat-stroked-button color="primary">Outlined</button>
            <span class="m3-label">Outlined (Stroked)</span>
          </div>
          <div class="m3-item">
            <button mat-button color="primary">Text</button>
            <span class="m3-label">Text</span>
          </div>
          <div class="m3-item">
            <button mat-raised-button color="primary">Elevated</button>
            <span class="m3-label">Elevated (Raised)</span>
          </div>
          <div class="m3-item">
            <button mat-icon-button color="primary">
              <mat-icon>favorite</mat-icon>
            </button>
            <span class="m3-label">Icon Button</span>
          </div>
        </div>
      </section>

      <section class="m3-section">
        <h3 class="m3-section-subtitle">Radio Buttons</h3>
        <mat-radio-group class="m3-grid">
          <mat-radio-button value="1">Option 1</mat-radio-button>
          <mat-radio-button value="2" checked>Option 2 (Selected)</mat-radio-button>
          <mat-radio-button value="3" disabled>Option 3 (Disabled)</mat-radio-button>
        </mat-radio-group>
      </section>

      <section class="m3-section m3-section--full">
        <h3 class="m3-section-subtitle">Dashboard Card</h3>
        <div class="m3-card-container">
          <mat-card appearance="raised">
            <mat-card-header>
              <div mat-card-avatar class="card-avatar">
                <mat-icon>trending_up</mat-icon>
              </div>
              <mat-card-title>Total Revenue</mat-card-title>
              <mat-card-subtitle>Monthly recurring revenue</mat-card-subtitle>
            </mat-card-header>
            <mat-card-content>
              <div class="metric">$48,392</div>
              <mat-progress-bar mode="determinate" value="78"></mat-progress-bar>
            </mat-card-content>
            <mat-card-actions>
              <button mat-button color="primary">VIEW DETAILS</button>
            </mat-card-actions>
          </mat-card>
        </div>
      </section>

      <section class="m3-section">
        <h3 class="m3-section-subtitle">M3 Compliance Checklist</h3>
        <ul class="m3-checklist">
          <li>✅ Native Angular Material components (v20+)</li>
          <li>✅ Color system using semantic roles (primary, secondary, surface, etc.)</li>
          <li>✅ Typography scale (display, headline, title, body, label)</li>
          <li>✅ Elevation system (0-5 levels with proper shadows)</li>
          <li>✅ Shape system (corner radius tokens)</li>
          <li>✅ Built-in accessibility (ARIA, keyboard navigation)</li>
          <li>✅ State layers (hover, focus, pressed)</li>
          <li>✅ Motion system (duration and easing curves)</li>
        </ul>
      </section>
    </div>
  `,
  styles: [`
    .m3-overview {
      padding: 40px;
      max-width: 1200px;
      margin: 0 auto;
      font-family: 'Roboto', sans-serif;
      background-color: var(--mat-sys-surface);
      color: var(--mat-sys-on-surface);
    }

    .m3-section {
      margin-bottom: 48px;
    }

    .m3-section--full {
      width: 100%;
    }

    .m3-section-title {
      font: var(--mat-sys-headline-large);
      color: var(--mat-sys-on-surface);
      margin: 0 0 16px 0;
    }

    .m3-section-subtitle {
      font: var(--mat-sys-title-large);
      color: var(--mat-sys-on-surface);
      margin: 0 0 24px 0;
    }

    .m3-description {
      font: var(--mat-sys-body-large);
      color: var(--mat-sys-on-surface-variant);
      line-height: 1.6;
      margin: 0 0 32px 0;
    }

    .m3-grid {
      display: flex;
      gap: 32px;
      flex-wrap: wrap;
      align-items: flex-start;
    }

    .m3-item {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 12px;
    }

    .m3-label {
      font: var(--mat-sys-label-medium);
      color: var(--mat-sys-on-surface-variant);
    }

    .m3-card-container {
      display: flex;
      justify-content: center;
      max-width: 400px;
    }

    .card-avatar {
      background: var(--mat-sys-primary-container);
      color: var(--mat-sys-on-primary-container);
      border-radius: 12px;
      width: 48px;
      height: 48px;
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .metric {
      font: var(--mat-sys-display-medium);
      color: var(--mat-sys-on-surface);
      margin: 16px 0;
      font-weight: 700;
    }

    .m3-checklist {
      font: var(--mat-sys-body-large);
      color: var(--mat-sys-on-surface);
      line-height: 1.8;
      padding-left: 24px;
    }

    .m3-checklist li {
      margin-bottom: 8px;
    }
  `]
})
class M3OverviewComponent {}

const meta: Meta<M3OverviewComponent> = {
  title: 'Material Design 3/Overview',
  component: M3OverviewComponent,
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component: `
# Material Design 3 with Angular Material

This Storybook demonstrates Angular Material components (v20+) with full Material Design 3 support.

## What is Material Design 3?

Material Design 3 (M3) is Google's latest design system featuring:
- **Dynamic color**: Adaptive color palettes
- **Expressive theming**: More personalization options
- **Improved accessibility**: WCAG 2.1 compliance
- **Modern components**: Updated component library
- **Better motion**: Enhanced animations

## Angular Material Components

All components are **native Angular Material** without custom wrappers:

### Buttons
* mat-button: Text button (low emphasis)
* mat-raised-button: Elevated button
* mat-flat-button: Filled button (high emphasis)
* mat-stroked-button: Outlined button (medium emphasis)
* mat-icon-button: Icon-only button
* mat-fab: Floating action button

### Form Controls
* mat-radio-button: Radio buttons with M3 styling
* mat-checkbox: Checkboxes (available in Angular Material)
* mat-slide-toggle: Toggle switches

### Layout
* mat-card: Cards with outlined/raised appearances
* mat-toolbar: Top app bars
* mat-sidenav: Navigation drawers

## M3 Theme Configuration

The theme is configured in src/styles.scss

## Resources
- [Angular Material Documentation](https://material.angular.dev/)
- [Material Design 3 Guidelines](https://m3.material.io/)
- [WCAG 2.1 Guidelines](https://www.w3.org/WAI/WCAG21/quickref/)
        `,
      },
    },
  },
};

export default meta;
type Story = StoryObj<M3OverviewComponent>;

export const Overview: Story = {};
