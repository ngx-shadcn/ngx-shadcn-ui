import { Directive, computed, input } from '@angular/core';
import { cn } from '../../utils/cn';

@Directive({ selector: '[uiResizablePanel]', host: { '[class]': 'c()' } })
export class UiResizablePanel {
  readonly userClass = input<string>('', { alias: 'class' });
  protected readonly c = computed(() => cn('resize overflow-auto rounded-md border p-4', this.userClass()));
}
