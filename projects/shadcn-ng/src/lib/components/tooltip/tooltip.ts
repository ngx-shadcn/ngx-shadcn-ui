import { Component, computed, input, signal } from '@angular/core';
import { cn } from '../../utils/cn';

@Component({
  selector: 'ui-tooltip',
  template: `
    <span class="relative inline-flex" (mouseenter)="open.set(true)" (mouseleave)="open.set(false)" (focusin)="open.set(true)" (focusout)="open.set(false)">
      <ng-content />
      @if (open()) {
        <span role="tooltip" [class]="tipClass()">{{ content() }}</span>
      }
    </span>
  `,
})
export class UiTooltip {
  readonly content = input.required<string>();
  readonly side = input<'top' | 'bottom'>('top');
  readonly userClass = input<string>('', { alias: 'class' });
  protected readonly open = signal(false);

  protected readonly tipClass = computed(() =>
    cn(
      'pointer-events-none absolute left-1/2 z-50 -translate-x-1/2 whitespace-nowrap rounded-md bg-primary px-3 py-1.5 text-xs text-primary-foreground shadow-md',
      this.side() === 'top' ? 'bottom-full mb-2' : 'top-full mt-2',
      this.userClass()
    )
  );
}
