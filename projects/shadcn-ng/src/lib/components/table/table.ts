import { Directive, computed, input } from '@angular/core';
import { cn } from '../../utils/cn';

@Directive({ selector: 'table[uiTable]', host: { '[class]': 'c()' } })
export class UiTable {
  readonly userClass = input<string>('', { alias: 'class' });
  protected readonly c = computed(() => cn('w-full caption-bottom text-sm', this.userClass()));
}

@Directive({ selector: 'thead[uiTableHeader]', host: { '[class]': 'c()' } })
export class UiTableHeader {
  readonly userClass = input<string>('', { alias: 'class' });
  protected readonly c = computed(() => cn('[&_tr]:border-b', this.userClass()));
}

@Directive({ selector: 'tbody[uiTableBody]', host: { '[class]': 'c()' } })
export class UiTableBody {
  readonly userClass = input<string>('', { alias: 'class' });
  protected readonly c = computed(() => cn('[&_tr:last-child]:border-0', this.userClass()));
}

@Directive({ selector: 'tr[uiTableRow]', host: { '[class]': 'c()' } })
export class UiTableRow {
  readonly userClass = input<string>('', { alias: 'class' });
  protected readonly c = computed(() => cn('border-b transition-colors hover:bg-muted/50', this.userClass()));
}

@Directive({ selector: 'th[uiTableHead]', host: { '[class]': 'c()' } })
export class UiTableHead {
  readonly userClass = input<string>('', { alias: 'class' });
  protected readonly c = computed(() => cn('h-10 px-2 text-left align-middle font-medium text-muted-foreground', this.userClass()));
}

@Directive({ selector: 'td[uiTableCell]', host: { '[class]': 'c()' } })
export class UiTableCell {
  readonly userClass = input<string>('', { alias: 'class' });
  protected readonly c = computed(() => cn('p-2 align-middle', this.userClass()));
}
