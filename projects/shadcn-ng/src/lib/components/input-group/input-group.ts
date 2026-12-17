import { Directive, computed, input } from '@angular/core';
import { cn } from '../../utils/cn';

@Directive({ selector: '[uiInputGroup]', host: { '[class]': 'c()' } })
export class UiInputGroup {
  readonly userClass = input<string>('', { alias: 'class' });
  protected readonly c = computed(() => cn('flex w-full items-center rounded-md border border-input bg-background shadow-sm overflow-hidden', this.userClass()));
}
