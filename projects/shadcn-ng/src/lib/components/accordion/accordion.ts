import { Component, input, signal } from '@angular/core';

@Component({
  selector: 'ui-accordion-item',
  template: `
    <div class="border-b">
      <button
        type="button"
        class="flex w-full flex-1 items-center justify-between py-4 text-sm font-medium transition-all hover:underline text-left cursor-pointer"
        [attr.aria-expanded]="isOpen()"
        (click)="toggle()"
      >
        {{ title() }}
        <span class="transition-transform duration-200" [class.rotate-180]="isOpen()">▾</span>
      </button>
      @if (isOpen()) {
        <div class="pb-4 pt-0 text-sm text-muted-foreground">
          <ng-content />
        </div>
      }
    </div>
  `,
})
export class UiAccordionItem {
  readonly title = input.required<string>();
  readonly defaultOpen = input<boolean>(false);
  protected readonly isOpen = signal(false);

  ngOnInit(): void {
    if (this.defaultOpen()) this.isOpen.set(true);
  }

  toggle(): void {
    this.isOpen.update((v) => !v);
  }
}
