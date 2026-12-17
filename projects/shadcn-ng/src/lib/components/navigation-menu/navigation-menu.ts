import { Directive, computed, input } from '@angular/core';
import { cn } from '../../utils/cn';

@Directive({ selector: 'nav[uiNavigationMenu]', host: { '[class]': 'c()' } })
export class UiNavigationMenu {
  readonly userClass = input<string>('', { alias: 'class' });
  protected readonly c = computed(() =>
    cn('relative z-10 flex max-w-max flex-1 items-center justify-center gap-1', this.userClass())
  );
}
