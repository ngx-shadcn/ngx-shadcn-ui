import { Component, computed, input } from '@angular/core';
import { cn } from '../../utils/cn';

@Component({
  selector: 'ui-message',
  template: `
    <div [class]="computedClass()">
      @if (author()) {
        <div class="text-xs font-medium text-muted-foreground mb-1">{{ author() }}</div>
      }
      <div class="text-sm"><ng-content /></div>
    </div>
  `,
})
export class UiMessage {
  readonly role = input<'user' | 'assistant' | 'system'>('assistant');
  readonly author = input<string>('');
  readonly userClass = input<string>('', { alias: 'class' });

  protected readonly computedClass = computed(() =>
    cn(
      'rounded-xl px-4 py-3 border',
      this.role() === 'user' ? 'bg-primary text-primary-foreground border-transparent ml-auto max-w-[85%]' : 'bg-card text-card-foreground max-w-[90%]',
      this.userClass()
    )
  );
}
