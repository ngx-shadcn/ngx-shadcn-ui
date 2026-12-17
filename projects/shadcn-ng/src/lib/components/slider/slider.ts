import { Component, computed, forwardRef, input, model, signal } from '@angular/core';
import { type ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';
import { cn } from '../../utils/cn';

@Component({
  selector: 'ui-slider',
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => UiSlider),
      multi: true,
    },
  ],
  template: `
    <input
      type="range"
      [class]="computedClass()"
      [min]="min()"
      [max]="max()"
      [step]="step()"
      [disabled]="isDisabled()"
      [value]="value()"
      (input)="onSlide($event)"
      (blur)="onTouched()"
    />
  `,
})
export class UiSlider implements ControlValueAccessor {
  readonly value = model<number>(50);
  readonly min = input<number>(0);
  readonly max = input<number>(100);
  readonly step = input<number>(1);
  readonly disabled = input<boolean>(false);
  readonly userClass = input<string>('', { alias: 'class' });

  private readonly formDisabled = signal(false);
  protected readonly isDisabled = computed(() => this.disabled() || this.formDisabled());

  private onChange: (value: number) => void = () => {};
  protected onTouched: () => void = () => {};

  protected readonly computedClass = computed(() =>
    cn(
      'w-full h-2 rounded-lg appearance-none cursor-pointer bg-primary/20 accent-primary disabled:cursor-not-allowed disabled:opacity-50',
      this.userClass()
    )
  );

  protected onSlide(event: Event): void {
    const next = Number((event.target as HTMLInputElement).value);
    this.value.set(next);
    this.onChange(next);
  }

  writeValue(val: number | null): void {
    this.value.set(val ?? this.min());
  }

  registerOnChange(fn: (value: number) => void): void {
    this.onChange = fn;
  }

  registerOnTouched(fn: () => void): void {
    this.onTouched = fn;
  }

  setDisabledState(isDisabled: boolean): void {
    this.formDisabled.set(isDisabled);
  }
}
