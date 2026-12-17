import { Directive, computed, input } from '@angular/core';
import { cn } from '../../utils/cn';

@Directive({ selector: 'kbd[uiKbd]', host: { '[class]': 'c()' } })
export class UiKbd {
  readonly userClass = input<string>('', { alias: 'class' });
  protected readonly c = computed(() =>
    cn('pointer-events-none inline-flex h-5 select-none items-center gap-1 rounded border bg-muted px-1.5 font-mono text-[10px] font-medium text-muted-foreground', this.userClass())
  );
}
