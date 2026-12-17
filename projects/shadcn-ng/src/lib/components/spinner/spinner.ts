import { Component, computed, input } from '@angular/core';
import { cn } from '../../utils/cn';

@Component({
  selector: 'ui-spinner',
  template: `<span role="status" aria-label="Loading" [class]="c()"></span>`,
})
export class UiSpinner {
  readonly userClass = input<string>('', { alias: 'class' });
  protected readonly c = computed(() =>
    cn('inline-block h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent', this.userClass())
  );
}
