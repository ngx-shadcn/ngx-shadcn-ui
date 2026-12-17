import { Directive, computed, input } from '@angular/core';
import { cn } from '../../utils/cn';

@Directive({ selector: '[uiField]', host: { '[class]': 'c()' } })
export class UiField {
  readonly userClass = input<string>('', { alias: 'class' });
  protected readonly c = computed(() => cn('flex flex-col gap-1.5', this.userClass()));
}

@Directive({ selector: '[uiFieldDescription]', host: { '[class]': 'c()' } })
export class UiFieldDescription {
  readonly userClass = input<string>('', { alias: 'class' });
  protected readonly c = computed(() => cn('text-xs text-muted-foreground', this.userClass()));
}

@Directive({ selector: '[uiFieldError]', host: { role: 'alert', '[class]': 'c()' } })
export class UiFieldError {
  readonly userClass = input<string>('', { alias: 'class' });
  protected readonly c = computed(() => cn('text-xs font-medium text-destructive', this.userClass()));
}
