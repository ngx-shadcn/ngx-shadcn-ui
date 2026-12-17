import { Component, input, model } from '@angular/core';

@Component({
  selector: 'ui-pagination',
  template: `
    <nav aria-label="pagination" class="flex items-center justify-center gap-1">
      <button type="button" class="h-9 rounded-md border px-3 text-sm hover:bg-accent disabled:opacity-50 cursor-pointer" [disabled]="page() <= 1" (click)="page.set(page() - 1)">Previous</button>
      <span class="px-3 text-sm text-muted-foreground">Page {{ page() }} of {{ totalPages() }}</span>
      <button type="button" class="h-9 rounded-md border px-3 text-sm hover:bg-accent disabled:opacity-50 cursor-pointer" [disabled]="page() >= totalPages()" (click)="page.set(page() + 1)">Next</button>
    </nav>
  `,
})
export class UiPagination {
  readonly page = model<number>(1);
  readonly totalPages = input<number>(1);
}
