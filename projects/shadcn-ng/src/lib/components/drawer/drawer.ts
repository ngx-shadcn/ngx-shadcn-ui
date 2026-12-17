import { Component, computed, input, model } from '@angular/core';
import { cn } from '../../utils/cn';

@Component({
  selector: 'ui-drawer',
  host: {
    '(document:keydown.escape)': 'onEscape()',
  },
  template: `
    @if (open()) {
      <div class="ui-animate-fade fixed inset-0 z-50 bg-black/80" (click)="open.set(false)">
        <div role="dialog" aria-modal="true" [class]="panelClass()" (click)="$event.stopPropagation()">
          <div class="mx-auto mb-4 h-1.5 w-12 rounded-full bg-muted"></div>
          <ng-content />
        </div>
      </div>
    }
  `,
})
export class UiDrawer {
  readonly open = model<boolean>(false);
  readonly userClass = input<string>('', { alias: 'class' });

  protected readonly panelClass = computed(() =>
    cn(
      'fixed inset-x-0 bottom-0 z-50 mt-24 flex flex-col rounded-t-xl border bg-background p-6 shadow-lg',
      this.userClass()
    )
  );

  protected onEscape(): void {
    if (this.open()) this.open.set(false);
  }
}
