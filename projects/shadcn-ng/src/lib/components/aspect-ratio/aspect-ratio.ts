import { Component, input } from '@angular/core';

@Component({
  selector: 'ui-aspect-ratio',
  template: `
    <div class="relative w-full overflow-hidden" [style.aspect-ratio]="ratio()">
      <ng-content />
    </div>
  `,
})
export class UiAspectRatio {
  readonly ratio = input<string>('16 / 9');
}
