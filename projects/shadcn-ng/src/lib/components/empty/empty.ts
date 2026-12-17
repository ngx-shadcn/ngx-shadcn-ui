import { Component, input } from '@angular/core';

@Component({
  selector: 'ui-empty',
  template: `
    <div class="flex min-h-[200px] flex-col items-center justify-center rounded-lg border border-dashed p-8 text-center">
      <h3 class="text-lg font-semibold">{{ title() }}</h3>
      @if (description()) {
        <p class="mt-1 text-sm text-muted-foreground max-w-sm">{{ description() }}</p>
      }
      <div class="mt-4"><ng-content /></div>
    </div>
  `,
})
export class UiEmpty {
  readonly title = input.required<string>();
  readonly description = input<string>('');
}
