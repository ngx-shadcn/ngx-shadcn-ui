import { Component, computed, input } from '@angular/core';
import { cn } from '../../utils/cn';

@Component({
  selector: 'ui-skeleton',
  template: '',
  host: {
    '[class]': 'computedClass()',
  },
})
export class UiSkeleton {
  readonly userClass = input<string>('', { alias: 'class' });
  protected readonly computedClass = computed(() =>
    cn('animate-pulse rounded-md bg-primary/10 block', this.userClass())
  );
}
