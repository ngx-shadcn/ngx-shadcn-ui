import { Component, computed, input } from '@angular/core';
import { cn } from '../../utils/cn';

@Component({
  selector: 'ui-progress',
  template: `
    <div
      role="progressbar"
      [attr.aria-valuenow]="value()"
      aria-valuemin="0"
      [attr.aria-valuemax]="max()"
      [class]="containerClass()"
    >
      <div
        class="h-full w-full flex-1 bg-primary transition-all"
        [style.transform]="'translateX(-' + (100 - percentage()) + '%)'"
      ></div>
    </div>
  `,
})
export class UiProgress {
  readonly value = input<number>(0);
  readonly max = input<number>(100);
  readonly userClass = input<string>('', { alias: 'class' });

  protected readonly percentage = computed(() =>
    Math.min(100, Math.max(0, (this.value() / this.max()) * 100))
  );

  protected readonly containerClass = computed(() =>
    cn('relative h-2 w-full overflow-hidden rounded-full bg-primary/20', this.userClass())
  );
}
