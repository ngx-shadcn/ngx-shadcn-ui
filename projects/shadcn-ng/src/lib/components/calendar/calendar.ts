import { Component, computed, input, model } from '@angular/core';
import { cn } from '../../utils/cn';

@Component({
  selector: 'ui-calendar',
  template: `
    <div [class]="containerClass()">
      <div class="text-sm font-medium text-center mb-2">{{ monthLabel() }}</div>
      <div class="grid grid-cols-7 gap-1 text-center text-xs text-muted-foreground mb-1">
        <span>Su</span><span>Mo</span><span>Tu</span><span>We</span><span>Th</span><span>Fr</span><span>Sa</span>
      </div>
      <div class="grid grid-cols-7 gap-1">
        @for (day of days(); track day) {
          <button
            type="button"
            class="h-8 w-8 rounded-md text-xs transition-colors hover:bg-accent hover:text-accent-foreground cursor-pointer"
            [class.bg-primary]="selectedDay() === day"
            [class.text-primary-foreground]="selectedDay() === day"
            (click)="selectedDay.set(day)"
          >
            {{ day }}
          </button>
        }
      </div>
    </div>
  `,
})
export class UiCalendar {
  readonly monthLabel = input<string>('December 2026');
  readonly totalDays = input<number>(31);
  readonly selectedDay = model<number>(17);
  readonly userClass = input<string>('', { alias: 'class' });
  protected readonly days = computed(() => Array.from({ length: this.totalDays() }, (_, i) => i + 1));
  protected readonly containerClass = computed(() => cn('rounded-md border p-3 w-fit bg-background', this.userClass()));
}
