import { Component, ElementRef, inject, signal } from '@angular/core';

@Component({
  selector: 'ui-context-menu',
  host: {
    '(document:click)': 'onDocumentClick($event)',
    '(document:keydown.escape)': 'open.set(false)',
  },
  template: `
    <div class="relative inline-block" (contextmenu)="onRightClick($event)">
      <ng-content select="[contextTrigger]" />
      @if (open()) {
        <div
          role="menu"
          class="ui-animate-zoom fixed z-50 min-w-[8rem] rounded-md border bg-popover p-1 text-popover-foreground shadow-md"
          [style.left.px]="x()"
          [style.top.px]="y()"
          (click)="open.set(false)"
        >
          <ng-content />
        </div>
      }
    </div>
  `,
})
export class UiContextMenu {
  private readonly el = inject(ElementRef<HTMLElement>);

  protected readonly open = signal(false);
  protected readonly x = signal(0);
  protected readonly y = signal(0);

  onRightClick(e: MouseEvent): void {
    e.preventDefault();
    this.x.set(e.clientX);
    this.y.set(e.clientY);
    this.open.set(true);
  }

  protected onDocumentClick(event: MouseEvent): void {
    if (this.open() && !this.el.nativeElement.contains(event.target as Node)) {
      this.open.set(false);
    }
  }
}
