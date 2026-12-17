import { Component, input, model } from '@angular/core';

@Component({
  selector: 'ui-date-picker',
  template: `
    <input
      type="date"
      class="flex h-9 w-full max-w-[220px] rounded-md border border-input bg-background px-3 py-1 text-sm shadow-sm focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
      [attr.aria-label]="label()"
      [value]="value()"
      (change)="value.set($any($event.target).value)"
    />
  `,
})
export class UiDatePicker {
  readonly value = model<string>('');
  readonly label = input<string>('Pick a date');
}
