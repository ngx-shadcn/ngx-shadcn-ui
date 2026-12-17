import { Directive, computed, input } from '@angular/core';
import { cn } from '../../utils/cn';

@Directive({
  selector: '[uiBubble]',
  host: { '[class]': 'computedClass()' },
})
export class UiBubble {
  readonly variant = input<'default' | 'muted'>('default');
  readonly userClass = input<string>('', { alias: 'class' });
  protected readonly computedClass = computed(() =>
    cn(
      'inline-block rounded-2xl px-4 py-2 text-sm',
      this.variant() === 'default' ? 'bg-primary text-primary-foreground' : 'bg-muted text-foreground',
      this.userClass()
    )
  );
}
