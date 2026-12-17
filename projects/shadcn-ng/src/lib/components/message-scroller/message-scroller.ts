import { Component, ElementRef, computed, effect, input, signal, viewChild } from '@angular/core';
import { cn } from '../../utils/cn';

@Component({
  selector: 'ui-message-scroller',
  template: `
    <div class="relative flex flex-col overflow-hidden">
      <div
        #viewport
        [class]="viewportClass()"
        (scroll)="onScroll()"
      >
        <ng-content />
      </div>

      @if (showScrollButton()) {
        <button
          type="button"
          aria-label="Scroll to latest message"
          class="absolute bottom-3 left-1/2 z-10 -translate-x-1/2 inline-flex items-center gap-1 rounded-full border bg-background/95 px-3 py-1 text-xs font-medium shadow-md backdrop-blur hover:bg-accent cursor-pointer"
          (click)="scrollToBottom(true)"
        >
          ↓ New messages
        </button>
      }
    </div>
  `,
})
export class UiMessageScroller {
  readonly autoScrollTrigger = input<unknown>(null);
  readonly fadeEdges = input<boolean>(true);
  readonly threshold = input<number>(48);
  readonly userClass = input<string>('', { alias: 'class' });

  private readonly viewport = viewChild<ElementRef<HTMLElement>>('viewport');
  protected readonly isAtBottom = signal(true);
  protected readonly showScrollButton = computed(() => !this.isAtBottom());

  protected readonly viewportClass = computed(() =>
    cn(
      'flex flex-col gap-3 overflow-y-auto scroll-smooth p-4',
      this.fadeEdges() && 'scroll-fade',
      this.userClass()
    )
  );

  constructor() {
    effect(() => {
      // Re-run whenever autoScrollTrigger changes
      this.autoScrollTrigger();
      if (this.isAtBottom()) {
        queueMicrotask(() => this.scrollToBottom(false));
      }
    });
  }

  protected onScroll(): void {
    const el = this.viewport()?.nativeElement;
    if (!el) return;
    const distanceFromBottom = el.scrollHeight - el.scrollTop - el.clientHeight;
    this.isAtBottom.set(distanceFromBottom <= this.threshold());
  }

  scrollToBottom(smooth = true): void {
    const el = this.viewport()?.nativeElement;
    if (!el) return;
    el.scrollTo({ top: el.scrollHeight, behavior: smooth ? 'smooth' : 'auto' });
    this.isAtBottom.set(true);
  }
}
