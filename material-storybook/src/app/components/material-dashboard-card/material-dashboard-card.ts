import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressBarModule } from '@angular/material/progress-bar';

export type Trend = 'up' | 'down' | 'flat';

@Component({
  selector: 'app-material-dashboard-card',
  standalone: true,
  imports: [CommonModule, MatCardModule, MatIconModule, MatButtonModule, MatProgressBarModule],
  templateUrl: './material-dashboard-card.html',
  styleUrl: './material-dashboard-card.scss',
})
export class MaterialDashboardCard {
  @Input({ required: true }) title!: string;
  @Input({ required: true }) metric!: string;
  @Input({ required: true }) description!: string;
  @Input() actionLabel = 'View details';
  @Input() elevated = false;
  @Input() progress = 0;
  @Input() trend: Trend = 'flat';

  protected get trendIcon(): string {
    if (this.trend === 'up') {
      return 'trending_up';
    }
    if (this.trend === 'down') {
      return 'trending_down';
    }
    return 'trending_flat';
  }
}
