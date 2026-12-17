import { Component, input, model } from '@angular/core';

@Component({
  selector: 'ui-collapsible',
  template: `
    <div class="space-y-2">
      <div (click)="open.update(v => !v)" class="cursor-pointer">
        <ng-content select="[collapsibleTrigger]" />
      </div>
      @if (open()) {
        <div>
          <ng-content />
        </div>
      }
    </div>
  `,
})
export class UiCollapsible {
  readonly open = model<boolean>(false);
  readonly disabled = input<boolean>(false);
}
