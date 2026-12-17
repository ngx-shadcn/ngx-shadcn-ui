import { Component, computed, input, model } from '@angular/core';
import { cn } from '../../utils/cn';

@Component({
  selector: 'ui-alert-dialog',
  template: `
    @if (open()) {
      <div class="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4">
        <div role="alertdialog" aria-modal="true" [class]="contentClass()">
          <ng-content />
        </div>
      </div>
    }
  `,
})
export class UiAlertDialog {
  readonly open = model<boolean>(false);
  readonly userClass = input<string>('', { alias: 'class' });
  protected readonly contentClass = computed(() =>
    cn('relative z-50 grid w-full max-w-lg gap-4 border bg-background p-6 shadow-lg sm:rounded-lg', this.userClass())
  );
}
