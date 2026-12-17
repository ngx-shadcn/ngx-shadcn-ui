import { Component, computed, input } from '@angular/core';
import { cn } from '../../utils/cn';

@Component({
  selector: 'ui-marker',
  template: `
    <div [class]="computedClass()">
      <span class="h-px flex-1 bg-border"></span>
      <span class="px-2 text-xs text-muted-foreground">{{ label() }}</span>
      <span class="h-px flex-1 bg-border"></span>
    </div>
  `,
})
export class UiMarker {
  readonly label = input.required<string>();
  readonly userClass = input<string>('', { alias: 'class' });
  protected readonly computedClass = computed(() =>
    cn('flex items-center my-4', this.userClass())
  );
}
