import { Component, Directive, computed, forwardRef, input, model, signal } from '@angular/core';
import { type ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';
import { cn } from '../../utils/cn';

@Directive({
  selector: 'option[uiNativeSelectOption]',
})
export class UiNativeSelectOption {}

@Directive({
  selector: 'optgroup[uiNativeSelectOptGroup]',
})
export class UiNativeSelectOptGroup {}

@Component({
  selector: 'ui-native-select',
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => UiNativeSelect),
      multi: true,
    },
  ],
  template: `
    <div class="relative inline-flex w-full items-center">
      <select
        [class]="selectClass()"
        [disabled]="isDisabled()"
        [value]="value()"
        [attr.aria-invalid]="invalid() || null"
        (change)="onSelectChange($event)"
        (blur)="onTouched()"
      >
        <ng-content />
      </select>
      <svg
        aria-hidden="true"
        class="pointer-events-none absolute end-3 h-4 w-4 text-muted-foreground opacity-60"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="2"
        stroke-linecap="round"
        stroke-linejoin="round"
      >
        <path d="m6 9 6 6 6-6" />
      </svg>
    </div>
  `,
})
export class UiNativeSelect implements ControlValueAccessor {
  readonly value = model<string>('');
  readonly size = input<'sm' | 'default'>('default');
  readonly disabled = input<boolean>(false);
  readonly invalid = input<boolean>(false);
  readonly userClass = input<string>('', { alias: 'class' });

  private readonly formDisabled = signal(false);
  protected readonly isDisabled = computed(() => this.disabled() || this.formDisabled());

  private onChange: (value: string) => void = () => {};
  protected onTouched: () => void = () => {};

  protected readonly selectClass = computed(() =>
    cn(
      'w-full appearance-none rounded-md border border-input bg-background pe-9 ps-3 text-sm shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-destructive',
      this.size() === 'sm' ? 'h-8 text-xs' : 'h-9',
      this.userClass()
    )
  );

  protected onSelectChange(event: Event): void {
    const next = (event.target as HTMLSelectElement).value;
    this.value.set(next);
    this.onChange(next);
  }

  writeValue(val: string | null): void {
    this.value.set(val ?? '');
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
