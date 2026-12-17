import { Component, ElementRef, computed, forwardRef, inject, input, model, signal } from '@angular/core';
import { type ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';
import { cn } from '../../utils/cn';

export interface UiComboboxOption {
  value: string;
  label: string;
}

@Component({
  selector: 'ui-combobox',
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => UiCombobox),
      multi: true,
    },
  ],
  host: {
    '(document:click)': 'onDocumentClick($event)',
    '(document:keydown.escape)': 'open.set(false)',
  },
  template: `
    <div class="relative w-full max-w-xs">
      <input
        type="text"
        role="combobox"
        [attr.aria-expanded]="open()"
        [disabled]="isDisabled()"
        class="flex h-9 w-full rounded-md border border-input bg-background px-3 py-1 text-sm shadow-sm focus:outline-none focus:ring-1 focus:ring-ring disabled:cursor-not-allowed disabled:opacity-50"
        [placeholder]="placeholder()"
        [value]="query()"
        (focus)="open.set(true)"
        (input)="onSearch($event)"
        (blur)="onTouched()"
      />
      @if (open()) {
        <ul role="listbox" [class]="listClass()">
          @for (opt of filtered(); track opt.value) {
            <li
              role="option"
              [attr.aria-selected]="value() === opt.value"
              class="cursor-pointer rounded-sm px-2 py-1.5 text-sm hover:bg-accent hover:text-accent-foreground"
              [class.font-medium]="value() === opt.value"
              (click)="select(opt)"
            >
              {{ opt.label }}
            </li>
          } @empty {
            <li class="px-2 py-1.5 text-sm text-muted-foreground">{{ emptyText() }}</li>
          }
        </ul>
      }
    </div>
  `,
})
export class UiCombobox implements ControlValueAccessor {
  private readonly el = inject(ElementRef<HTMLElement>);

  readonly options = input.required<UiComboboxOption[]>();
  readonly value = model<string>('');
  readonly placeholder = input<string>('Search...');
  readonly emptyText = input<string>('No results found.');
  readonly disabled = input<boolean>(false);
  readonly userClass = input<string>('', { alias: 'class' });

  private readonly formDisabled = signal(false);
  protected readonly isDisabled = computed(() => this.disabled() || this.formDisabled());

  protected readonly open = signal(false);
  protected readonly query = signal('');

  private onChange: (value: string) => void = () => {};
  protected onTouched: () => void = () => {};

  protected readonly filtered = computed(() => {
    const q = this.query().toLowerCase();
    return this.options().filter((o) => o.label.toLowerCase().includes(q));
  });

  protected readonly listClass = computed(() =>
    cn(
      'ui-animate-zoom absolute z-50 mt-1 max-h-60 w-full overflow-auto rounded-md border bg-popover p-1 text-popover-foreground shadow-md',
      this.userClass()
    )
  );

  onSearch(e: Event): void {
    this.query.set((e.target as HTMLInputElement).value);
    this.open.set(true);
  }

  select(opt: UiComboboxOption): void {
    this.value.set(opt.value);
    this.query.set(opt.label);
    this.open.set(false);
    this.onChange(opt.value);
    this.onTouched();
  }

  protected onDocumentClick(event: MouseEvent): void {
    if (this.open() && !this.el.nativeElement.contains(event.target as Node)) {
      this.open.set(false);
    }
  }

  writeValue(val: string | null): void {
    const next = val ?? '';
    this.value.set(next);
    const matched = this.options().find((o) => o.value === next);
    this.query.set(matched ? matched.label : next);
  }

  registerOnChange(fn: (value: string) => void): void {
    this.onChange = fn;
  }

  registerOnTouched(fn: () => void): void {
    this.onTouched = fn;
  }

  setDisabledState(isDisabled: boolean): void {
    this.formDisabled.set(isDisabled);
  }
}
