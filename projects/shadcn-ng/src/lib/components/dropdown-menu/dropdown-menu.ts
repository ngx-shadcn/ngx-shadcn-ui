import { Component, ElementRef, computed, inject, input, model } from '@angular/core';
import { cn } from '../../utils/cn';

@Component({
  selector: 'ui-dropdown-menu',
  host: {
    '(document:click)': 'onDocumentClick($event)',
    '(document:keydown.escape)': 'onEscape()',
  },
  template: `
    <div class="relative inline-block text-left">
      <div (click)="open.update(v => !v)">
        <ng-content select="[dropdownTrigger]" />
      </div>
      @if (open()) {
        <div role="menu" [class]="menuClass()" (click)="open.set(false)">
          <ng-content />
        </div>
      }
    </div>
  `,
})
export class UiDropdownMenu {
  private readonly el = inject(ElementRef<HTMLElement>);

  readonly open = model<boolean>(false);
  readonly align = input<'start' | 'end'>('end');
  readonly userClass = input<string>('', { alias: 'class' });

  protected readonly menuClass = computed(() =>
    cn(
      'ui-animate-zoom absolute z-50 mt-2 min-w-[10rem] overflow-hidden rounded-md border bg-popover p-1 text-popover-foreground shadow-md',
      this.align() === 'start' ? 'start-0' : 'end-0',
      this.userClass()
    )
  );

  protected onDocumentClick(event: MouseEvent): void {
    if (this.open() && !this.el.nativeElement.contains(event.target as Node)) {
      this.open.set(false);
    }
  }

  protected onEscape(): void {
    if (this.open()) this.open.set(false);
  }
}
