import { Component, computed, input, model } from '@angular/core';
import { cn } from '../../utils/cn';

@Component({
  selector: 'ui-sheet',
  host: {
    '(document:keydown.escape)': 'onEscape()',
  },
  template: `
    @if (open()) {
      <div class="ui-animate-fade fixed inset-0 z-50 bg-black/80" (click)="open.set(false)">
        <div role="dialog" aria-modal="true" [class]="panelClass()" (click)="$event.stopPropagation()">
          <button
            type="button"
            aria-label="Close"
            class="absolute end-4 top-4 rounded-sm opacity-70 hover:opacity-100 cursor-pointer"
            (click)="open.set(false)"
          >
            ✕
          </button>
          <ng-content />
        </div>
      </div>
    }
  `,
})
export class UiSheet {
  readonly open = model<boolean>(false);
  readonly side = input<'left' | 'right' | 'top' | 'bottom'>('right');
  readonly userClass = input<string>('', { alias: 'class' });

  protected readonly panelClass = computed(() =>
    cn(
      'fixed z-50 border bg-background p-6 shadow-lg transition',
      this.side() === 'right' && 'inset-y-0 right-0 w-3/4 max-w-sm border-l',
      this.side() === 'left' && 'inset-y-0 left-0 w-3/4 max-w-sm border-r',
      this.side() === 'top' && 'inset-x-0 top-0 border-b',
      this.side() === 'bottom' && 'inset-x-0 bottom-0 border-t',
      this.userClass()
    )
  );

  protected onEscape(): void {
    if (this.open()) this.open.set(false);
  }
}
