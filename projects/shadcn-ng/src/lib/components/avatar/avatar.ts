import { Component, computed, input, signal } from '@angular/core';
import { cn } from '../../utils/cn';

@Component({
  selector: 'ui-avatar',
  template: `
    @if (src() && !failed()) {
      <img
        [src]="src()"
        [alt]="alt()"
        class="aspect-square h-full w-full object-cover"
        (error)="failed.set(true)"
      />
    } @else {
      <span class="flex h-full w-full items-center justify-center rounded-full bg-muted text-sm font-medium">
        {{ fallback() }}
      </span>
    }
  `,
  host: { '[class]': 'computedClass()' },
})
export class UiAvatar {
  readonly src = input<string>('');
  readonly alt = input<string>('Avatar');
  readonly fallback = input<string>('?');
  readonly userClass = input<string>('', { alias: 'class' });
  protected readonly failed = signal(false);

  protected readonly computedClass = computed(() =>
    cn('relative flex h-10 w-10 shrink-0 overflow-hidden rounded-full', this.userClass())
  );
}
