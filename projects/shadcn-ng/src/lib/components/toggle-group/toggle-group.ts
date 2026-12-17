import { Directive, computed, input } from '@angular/core';
import { cn } from '../../utils/cn';

@Directive({ selector: '[uiToggleGroup]', host: { role: 'group', '[class]': 'c()' } })
export class UiToggleGroup {
  readonly userClass = input<string>('', { alias: 'class' });
  protected readonly c = computed(() => cn('inline-flex items-center justify-center gap-1', this.userClass()));
}
