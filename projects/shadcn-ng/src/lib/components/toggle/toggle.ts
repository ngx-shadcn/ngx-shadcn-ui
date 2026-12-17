import { Component, computed, input, model } from '@angular/core';
import { cn } from '../../utils/cn';

@Component({
  selector: 'ui-toggle',
  template: `
    <button
      type="button"
      [attr.aria-pressed]="pressed()"
      [class]="btnClass()"
      (click)="pressed.update(v => !v)"
    >
      <ng-content />
    </button>
  `,
})
export class UiToggle {
  readonly pressed = model<boolean>(false);
  readonly userClass = input<string>('', { alias: 'class' });
  protected readonly btnClass = computed(() =>
    cn(
      'inline-flex h-9 items-center justify-center rounded-md px-3 text-sm font-medium transition-colors hover:bg-muted cursor-pointer',
      this.pressed() ? 'bg-accent text-accent-foreground' : 'bg-transparent',
      this.userClass()
    )
  );
}
