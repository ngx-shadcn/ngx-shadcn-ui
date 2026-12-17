import { Component, computed, input, signal } from '@angular/core';
import { cn } from '../../utils/cn';

@Component({
  selector: 'ui-hover-card',
  template: `
    <span class="relative inline-block" (mouseenter)="open.set(true)" (mouseleave)="open.set(false)">
      <ng-content select="[hoverTrigger]" />
      @if (open()) {
        <div [class]="cardClass()">
          <ng-content />
        </div>
      }
    </span>
  `,
})
export class UiHoverCard {
  readonly userClass = input<string>('', { alias: 'class' });
  protected readonly open = signal(false);
  protected readonly cardClass = computed(() =>
    cn('absolute left-0 z-50 mt-2 w-64 rounded-md border bg-popover p-4 text-popover-foreground shadow-md outline-none', this.userClass())
  );
}
