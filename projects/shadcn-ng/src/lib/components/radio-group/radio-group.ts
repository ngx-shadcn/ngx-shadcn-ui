import { Component, computed, forwardRef, input, model, signal } from '@angular/core';
import { type ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';
import { cn } from '../../utils/cn';

export interface UiRadioOption {
  value: string;
  label: string;
  disabled?: boolean;
}

@Component({
  selector: 'ui-radio-group',
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => UiRadioGroup),
      multi: true,
    },
  ],
  template: `
    <div role="radiogroup" [class]="groupClass()">
      @for (opt of options(); track opt.value) {
        <label
          class="flex items-center gap-2 text-sm cursor-pointer"
          [class.opacity-50]="isDisabled() || opt.disabled"
          [class.cursor-not-allowed]="isDisabled() || opt.disabled"
        >
          <input
            type="radio"
            class="h-4 w-4 accent-primary"
            [name]="name()"
            [value]="opt.value"
            [disabled]="isDisabled() || !!opt.disabled"
            [checked]="value() === opt.value"
            (change)="select(opt.value)"
            (blur)="onTouched()"
          />
          <span>{{ opt.label }}</span>
        </label>
      }
    </div>
  `,
})
export class UiRadioGroup implements ControlValueAccessor {
  readonly options = input.required<UiRadioOption[]>();
  readonly name = input<string>('ui-radio');
  readonly value = model<string>('');
  readonly disabled = input<boolean>(false);
  readonly userClass = input<string>('', { alias: 'class' });

  private readonly formDisabled = signal(false);
  protected readonly isDisabled = computed(() => this.disabled() || this.formDisabled());

  private onChange: (value: string) => void = () => {};
  protected onTouched: () => void = () => {};

  protected readonly groupClass = computed(() => cn('grid gap-2', this.userClass()));

  protected select(val: string): void {
    this.value.set(val);
    this.onChange(val);
    this.onTouched();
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
