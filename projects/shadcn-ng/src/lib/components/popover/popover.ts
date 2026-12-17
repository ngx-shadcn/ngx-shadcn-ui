import { Component, ElementRef, computed, inject, input, model } from '@angular/core';
import { cn } from '../../utils/cn';

@Component({
  selector: 'ui-popover',
  host: {
    '(document:click)': 'onDocumentClick($event)',
    '(document:keydown.escape)': 'onEscape()',
  },
  template: `
    <div class="relative inline-block">
      <div (click)="open.update(v => !v)">
        <ng-content select="[popoverTrigger]" />
      </div>
      @if (open()) {
        <div [class]="panelClass()">
          <ng-content />
        </div>
      }
    </div>
  `,
})
export class UiPopover {
  private readonly el = inject(ElementRef<HTMLElement>);

  readonly open = model<boolean>(false);
  readonly align = input<'start' | 'center' | 'end'>('end');
  readonly userClass = input<string>('', { alias: 'class' });

  protected readonly panelClass = computed(() =>
    cn(
      'ui-animate-zoom absolute z-50 mt-2 w-72 rounded-md border bg-popover p-4 text-popover-foreground shadow-md outline-none',
      this.align() === 'start' && 'start-0',
      this.align() === 'center' && 'left-1/2 -translate-x-1/2',
      this.align() === 'end' && 'end-0',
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
