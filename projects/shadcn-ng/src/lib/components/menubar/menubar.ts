import { Directive, computed, input } from '@angular/core';
import { cn } from '../../utils/cn';

@Directive({ selector: '[uiMenubar]', host: { role: 'menubar', '[class]': 'c()' } })
export class UiMenubar {
  readonly userClass = input<string>('', { alias: 'class' });
  protected readonly c = computed(() =>
    cn('flex h-9 items-center space-x-1 rounded-md border bg-background p-1 shadow-sm', this.userClass())
  );
}
