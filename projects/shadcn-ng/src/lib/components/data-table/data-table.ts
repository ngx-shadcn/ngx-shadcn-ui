import { Component, computed, input, output, signal } from '@angular/core';
import { cn } from '../../utils/cn';

export interface UiDataTableColumn<T> {
  key: keyof T & string;
  header: string;
  sortable?: boolean;
  align?: 'left' | 'center' | 'right';
  cell?: (row: T) => string;
}

@Component({
  selector: 'ui-data-table',
  template: `
    <div [class]="wrapperClass()">
      @if (searchable()) {
        <div class="flex items-center justify-between gap-3 py-3">
          <input
            type="search"
            class="flex h-9 w-full max-w-sm rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
            [placeholder]="searchPlaceholder()"
            [value]="searchQuery()"
            (input)="onSearch($event)"
          />
          @if (selectable() && selectedIndices().size > 0) {
            <span class="text-xs text-muted-foreground">
              {{ selectedIndices().size }} of {{ filteredRows().length }} selected
            </span>
          }
        </div>
      }

      <div class="rounded-md border overflow-x-auto">
        <table class="w-full caption-bottom text-sm">
          <thead class="[&_tr]:border-b">
            <tr class="border-b transition-colors">
              @if (selectable()) {
                <th class="h-10 w-10 px-3 text-left align-middle">
                  <input
                    type="checkbox"
                    class="h-4 w-4 accent-primary cursor-pointer"
                    [checked]="allPageSelected()"
                    (change)="toggleAllPage()"
                    aria-label="Select all rows"
                  />
                </th>
              }
              @for (col of columns(); track col.key) {
                <th
                  class="h-10 px-3 align-middle font-medium text-muted-foreground"
                  [class.text-left]="(col.align ?? 'left') === 'left'"
                  [class.text-center]="col.align === 'center'"
                  [class.text-right]="col.align === 'right'"
                >
                  @if (col.sortable) {
                    <button
                      type="button"
                      class="inline-flex items-center gap-1 hover:text-foreground cursor-pointer"
                      (click)="toggleSort(col.key)"
                    >
                      <span>{{ col.header }}</span>
                      @if (sortKey() === col.key) {
                        <span class="text-xs">{{ sortDir() === 'asc' ? '↑' : '↓' }}</span>
                      }
                    </button>
                  } @else {
                    {{ col.header }}
                  }
                </th>
              }
            </tr>
          </thead>

          <tbody class="[&_tr:last-child]:border-0">
            @for (row of pagedRows(); track $index) {
              <tr
                class="border-b transition-colors hover:bg-muted/50"
                [class.bg-muted/40]="isSelected(row)"
                (click)="rowClick.emit(row)"
              >
                @if (selectable()) {
                  <td class="px-3 py-2.5 align-middle" (click)="$event.stopPropagation()">
                    <input
                      type="checkbox"
                      class="h-4 w-4 accent-primary cursor-pointer"
                      [checked]="isSelected(row)"
                      (change)="toggleRow(row)"
                      aria-label="Select row"
                    />
                  </td>
                }
                @for (col of columns(); track col.key) {
                  <td
                    class="px-3 py-2.5 align-middle"
                    [class.text-left]="(col.align ?? 'left') === 'left'"
                    [class.text-center]="col.align === 'center'"
                    [class.text-right]="col.align === 'right'"
                  >
                    {{ formatCell(row, col) }}
                  </td>
                }
              </tr>
            } @empty {
              <tr>
                <td
                  [attr.colspan]="columns().length + (selectable() ? 1 : 0)"
                  class="h-24 text-center text-sm text-muted-foreground"
                >
                  {{ emptyText() }}
                </td>
              </tr>
            }
          </tbody>
        </table>
      </div>

      @if (pageSize() > 0 && totalPages() > 1) {
        <div class="flex items-center justify-between py-3 text-xs text-muted-foreground">
          <span>Page {{ page() }} of {{ totalPages() }} ({{ filteredRows().length }} rows)</span>
          <div class="flex items-center gap-2">
            <button
              type="button"
              class="inline-flex h-8 items-center rounded-md border border-input bg-background px-3 text-xs font-medium hover:bg-accent disabled:opacity-50 cursor-pointer"
              [disabled]="page() <= 1"
              (click)="page.set(page() - 1)"
            >
              Previous
            </button>
            <button
              type="button"
              class="inline-flex h-8 items-center rounded-md border border-input bg-background px-3 text-xs font-medium hover:bg-accent disabled:opacity-50 cursor-pointer"
              [disabled]="page() >= totalPages()"
              (click)="page.set(page() + 1)"
            >
              Next
            </button>
          </div>
        </div>
      }
    </div>
  `,
})
export class UiDataTable<T extends Record<string, unknown>> {
  readonly data = input.required<T[]>();
  readonly columns = input.required<UiDataTableColumn<T>[]>();
  readonly searchable = input<boolean>(true);
  readonly searchPlaceholder = input<string>('Filter rows...');
  readonly selectable = input<boolean>(false);
  readonly pageSize = input<number>(10);
  readonly emptyText = input<string>('No results.');
  readonly userClass = input<string>('', { alias: 'class' });

  readonly rowClick = output<T>();
  readonly selectionChange = output<T[]>();

  protected readonly searchQuery = signal('');
  protected readonly sortKey = signal<(keyof T & string) | null>(null);
  protected readonly sortDir = signal<'asc' | 'desc'>('asc');
  protected readonly page = signal(1);
  protected readonly selectedIndices = signal<Set<T>>(new Set());

  protected readonly wrapperClass = computed(() => cn('w-full', this.userClass()));

  protected readonly filteredRows = computed(() => {
    const q = this.searchQuery().trim().toLowerCase();
    let rows = this.data();
    if (q) {
      rows = rows.filter((row) =>
        this.columns().some((col) => this.formatCell(row, col).toLowerCase().includes(q))
      );
    }
    const key = this.sortKey();
    if (key) {
      const dir = this.sortDir() === 'asc' ? 1 : -1;
      rows = [...rows].sort((a, b) => {
        const av = a[key];
        const bv = b[key];
        if (av === bv) return 0;
        if (av == null) return -1 * dir;
        if (bv == null) return 1 * dir;
        return String(av).localeCompare(String(bv), undefined, { numeric: true }) * dir;
      });
    }
    return rows;
  });

  protected readonly totalPages = computed(() => {
    const size = this.pageSize();
    if (size <= 0) return 1;
    return Math.max(1, Math.ceil(this.filteredRows().length / size));
  });

  protected readonly pagedRows = computed(() => {
    const size = this.pageSize();
    const rows = this.filteredRows();
    if (size <= 0) return rows;
    const current = Math.min(this.page(), this.totalPages());
    const start = (current - 1) * size;
    return rows.slice(start, start + size);
  });

  protected readonly allPageSelected = computed(() => {
    const rows = this.pagedRows();
    const sel = this.selectedIndices();
    return rows.length > 0 && rows.every((r) => sel.has(r));
  });

  protected formatCell(row: T, col: UiDataTableColumn<T>): string {
    if (col.cell) return col.cell(row);
    const val = row[col.key];
    return val == null ? '' : String(val);
  }

  protected onSearch(event: Event): void {
    this.searchQuery.set((event.target as HTMLInputElement).value);
    this.page.set(1);
  }

  protected toggleSort(key: keyof T & string): void {
    if (this.sortKey() === key) {
      if (this.sortDir() === 'asc') {
        this.sortDir.set('desc');
      } else {
        this.sortKey.set(null);
      }
    } else {
      this.sortKey.set(key);
      this.sortDir.set('asc');
    }
  }

  protected isSelected(row: T): boolean {
    return this.selectedIndices().has(row);
  }

  protected toggleRow(row: T): void {
    this.selectedIndices.update((curr) => {
      const next = new Set(curr);
      if (next.has(row)) next.delete(row);
      else next.add(row);
      return next;
    });
    this.selectionChange.emit(Array.from(this.selectedIndices()));
  }

  protected toggleAllPage(): void {
    const rows = this.pagedRows();
    const shouldSelect = !this.allPageSelected();
    this.selectedIndices.update((curr) => {
      const next = new Set(curr);
      for (const r of rows) {
        if (shouldSelect) next.add(r);
        else next.delete(r);
      }
      return next;
    });
    this.selectionChange.emit(Array.from(this.selectedIndices()));
  }
}
