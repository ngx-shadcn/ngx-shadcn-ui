import { Directive, computed, input } from '@angular/core';
import { cn } from '../../utils/cn';

@Directive({ selector: '[uiScrollArea]', host: { '[class]': 'c()' } })
export class UiScrollArea {
  readonly fade = input<boolean>(false);
  readonly userClass = input<string>('', { alias: 'class' });
  protected readonly c = computed(() => cn('relative overflow-auto', this.fade() && 'scroll-fade', this.userClass()));
}
