import { Component, computed, input, model } from '@angular/core';
import { cn } from '../../utils/cn';

@Component({
  selector: 'ui-sidebar',
  template: `
    <aside [class]="asideClass()">
      <ng-content />
    </aside>
  `,
})
export class UiSidebar {
  readonly collapsed = model<boolean>(false);
  readonly userClass = input<string>('', { alias: 'class' });
  protected readonly asideClass = computed(() =>
    cn(
      'flex h-full flex-col border-r bg-background transition-all duration-200',
      this.collapsed() ? 'w-16 p-2' : 'w-64 p-4',
      this.userClass()
    )
  );
}
