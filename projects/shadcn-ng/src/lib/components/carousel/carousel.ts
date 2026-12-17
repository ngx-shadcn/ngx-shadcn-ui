import { Component, input, signal } from '@angular/core';

@Component({
  selector: 'ui-carousel',
  template: `
    <div class="relative flex items-center gap-2">
      <button type="button" class="h-8 w-8 rounded-full border bg-background flex items-center justify-center hover:bg-accent cursor-pointer" (click)="prev()" aria-label="Previous slide">‹</button>
      <div class="flex-1 overflow-hidden">
        <ng-content />
      </div>
      <button type="button" class="h-8 w-8 rounded-full border bg-background flex items-center justify-center hover:bg-accent cursor-pointer" (click)="next()" aria-label="Next slide">›</button>
    </div>
  `,
})
export class UiCarousel {
  readonly total = input<number>(3);
  readonly currentIndex = signal(0);

  prev(): void {
    this.currentIndex.update((i) => (i > 0 ? i - 1 : this.total() - 1));
  }
  next(): void {
    this.currentIndex.update((i) => (i + 1) % this.total());
  }
}
