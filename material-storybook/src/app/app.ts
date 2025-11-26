import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';

type StepStatus = 'complete' | 'current' | 'upcoming';

interface Step {
  label: string;
  status: StepStatus;
}

interface QuickLink {
  icon: string;
  label: string;
}

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, MatIconModule, MatButtonModule],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  protected steps: Step[] = [
    { label: 'פרטים אישיים', status: 'complete' },
    { label: 'מצב תפקודי', status: 'current' },
    { label: 'הצהרות ומסמכים', status: 'upcoming' },
  ];

  protected assistanceOptions = [
    { value: 'none', label: 'אין צורך', helper: 'מבצע באופן עצמאי' },
    { value: 'aid', label: 'עזרים', helper: 'הסברים ודוגמאות' },
    { value: 'person', label: 'מלווה', helper: 'סיוע של אדם נוסף' },
  ];

  protected frequencyOptions = [
    { value: 'always', label: 'תמיד' },
    { value: 'often', label: 'לעיתים קרובות' },
    { value: 'sometimes', label: 'לפעמים' },
    { value: 'rarely', label: 'לעיתים נדירות' },
  ];

  protected quickLinks: QuickLink[] = [
    { icon: 'route', label: 'תנועה וניידות' },
    { icon: 'lightbulb', label: 'הסברים ודוגמאות' },
  ];

  protected secondaryQuestions: string[] = [
    'הליכה במרחב הבית',
    'עלייה וירידה במדרגות',
    'כניסה ויציאה מהרכב',
    'שימוש בכיסא גלגלים',
    'נשיאת חפצים כבדים',
    'שמירה על שיווי משקל',
    'מעבר בין משטחים',
    'פתיחה וסגירה של דלתות',
    'שימוש בתחבורה ציבורית',
    'התמצאות בסביבה חדשה',
  ];

  protected selectedAssistance = this.assistanceOptions[1].value;
  protected selectedFrequency = this.frequencyOptions[1].value;

  protected get progressRatio(): number {
    const completed = this.steps.filter(step => step.status !== 'upcoming').length;
    if (this.steps.length <= 1) {
      return 1;
    }
    return Math.min(1, Math.max(0, (completed - 1) / (this.steps.length - 1)));
  }

  protected selectAssistance(option: string): void {
    this.selectedAssistance = option;
  }

  protected selectFrequency(option: string): void {
    this.selectedFrequency = option;
  }
}
