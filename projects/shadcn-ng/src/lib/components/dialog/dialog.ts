import { Component, computed, input, model } from '@angular/core';
import { cn } from '../../utils/cn';

@Component({
  selector: 'ui-dialog',
  host: {
    '(document:keydown.escape)': 'onEscape()',
  },
  template: `
    @if (open()) {
      <div
        class="ui-animate-fade fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4"
        (click)="onBackdropClick()"
      >
        <div
          role="dialog"
          aria-modal="true"
          [class]="contentClass()"
          (click)="$event.stopPropagation()"
        >
          @if (showCloseButton()) {
            <button
              type="button"
              aria-label="Close"
              class="absolute end-4 top-4 rounded-sm opacity-70 transition-opacity hover:opacity-100 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring cursor-pointer"
              (click)="close()"
            >
              ✕
            </button>
          }
          <ng-content />
        </div>
      </div>
    }
  `,
})
export class UiDialog {
  readonly open = model<boolean>(false);
  readonly closeOnBackdrop = input<boolean>(true);
  readonly closeOnEscape = input<boolean>(true);
  readonly showCloseButton = input<boolean>(true);
  readonly userClass = input<string>('', { alias: 'class' });

  protected readonly contentClass = computed(() =>
    cn(
      'ui-animate-zoom relative z-50 grid w-full max-w-lg gap-4 border bg-background p-6 shadow-lg sm:rounded-lg',
      this.userClass()
    )
  );

  protected onEscape(): void {
    if (this.open() && this.closeOnEscape()) {
      this.close();
    }
  }

  onBackdropClick(): void {
    if (this.closeOnBackdrop()) this.close();
  }

  close(): void {
    this.open.set(false);
  }
}
