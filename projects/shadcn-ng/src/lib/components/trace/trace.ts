import { Component, input } from '@angular/core';

export type UiTraceStatus = 'pending' | 'running' | 'done' | 'error';

@Component({
  selector: 'ui-trace-item',
  template: `
    <div class="flex items-start gap-2.5 py-1.5 text-xs">
      <span class="mt-0.5 inline-block h-2 w-2 rounded-full shrink-0"
        [class.bg-muted-foreground]="status() === 'pending'"
        [class.bg-primary]="status() === 'running' || status() === 'done'"
        [class.bg-destructive]="status() === 'error'"
      ></span>
      <div class="flex-1 min-w-0">
        <div class="font-medium" [class.shimmer]="status() === 'running'">{{ title() }}</div>
        @if (description()) {
          <div class="text-muted-foreground">{{ description() }}</div>
        }
        <ng-content />
      </div>
    </div>
  `,
})
export class UiTraceItem {
  readonly title = input.required<string>();
  readonly description = input<string>('');
  readonly status = input<UiTraceStatus>('done');
}
