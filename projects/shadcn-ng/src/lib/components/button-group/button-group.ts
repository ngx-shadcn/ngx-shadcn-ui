import { Directive, computed, input } from '@angular/core';
import { cn } from '../../utils/cn';

@Directive({ selector: '[uiButtonGroup]', host: { role: 'group', '[class]': 'c()' } })
export class UiButtonGroup {
  readonly orientation = input<'horizontal' | 'vertical'>('horizontal');
  readonly userClass = input<string>('', { alias: 'class' });
  protected readonly c = computed(() =>
    cn(
      'inline-flex w-fit items-stretch [&>*:not(:first-child):not(:last-child)]:rounded-none',
      this.orientation() === 'horizontal'
        ? 'flex-row [&>*:first-child]:rounded-r-none [&>*:last-child]:rounded-l-none [&>*:not(:first-child)]:-ml-px'
        : 'flex-col [&>*:first-child]:rounded-b-none [&>*:last-child]:rounded-t-none [&>*:not(:first-child)]:-mt-px',
      this.userClass()
    )
  );
}
