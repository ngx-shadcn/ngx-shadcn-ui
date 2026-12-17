import { Component, computed, input, model } from '@angular/core';
import { cn } from '../../utils/cn';

@Component({
  selector: 'ui-command',
  template: `
    <div [class]="wrapperClass()">
      <input
        type="text"
        class="flex h-10 w-full rounded-t-md border-b bg-transparent px-3 py-2 text-sm outline-none placeholder:text-muted-foreground"
        [placeholder]="placeholder()"
        [value]="search()"
        (input)="search.set($any($event.target).value)"
      />
      <div class="max-h-[300px] overflow-y-auto p-1">
        <ng-content />
      </div>
    </div>
  `,
})
export class UiCommand {
  readonly placeholder = input<string>('Type a command or search...');
  readonly search = model<string>('');
  readonly userClass = input<string>('', { alias: 'class' });
  protected readonly wrapperClass = computed(() =>
    cn('flex h-full w-full flex-col overflow-hidden rounded-md border bg-popover text-popover-foreground shadow-md', this.userClass())
  );
}
