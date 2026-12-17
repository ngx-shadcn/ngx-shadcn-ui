import { Component, computed, input, signal } from '@angular/core';
import { cn } from '../../utils/cn';

@Component({
  selector: 'ui-code-block',
  template: `
    <div [class]="wrapperClass()">
      @if (title()) {
        <div class="flex items-center justify-between border-b bg-muted/50 px-3 py-1.5 text-xs text-muted-foreground">
          <span>{{ title() }}</span>
          <button type="button" class="hover:text-foreground cursor-pointer" (click)="copy()">
            {{ copied() ? 'Copied' : 'Copy' }}
          </button>
        </div>
      }
      <pre class="overflow-x-auto p-3 text-xs leading-relaxed"><code>{{ code() }}</code></pre>
    </div>
  `,
})
export class UiCodeBlock {
  readonly code = input.required<string>();
  readonly title = input<string>('');
  readonly userClass = input<string>('', { alias: 'class' });
  protected readonly copied = signal(false);

  protected readonly wrapperClass = computed(() =>
    cn('overflow-hidden rounded-lg border bg-card text-card-foreground', this.userClass())
  );

  copy(): void {
    navigator.clipboard?.writeText(this.code());
    this.copied.set(true);
    setTimeout(() => this.copied.set(false), 1500);
  }
}
