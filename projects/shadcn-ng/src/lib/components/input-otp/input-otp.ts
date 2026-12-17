import { Component, ElementRef, computed, forwardRef, input, model, signal, viewChildren } from '@angular/core';
import { type ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';
import { cn } from '../../utils/cn';

@Component({
  selector: 'ui-input-otp',
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => UiInputOtp),
      multi: true,
    },
  ],
  template: `
    <div [class]="containerClass()">
      @for (idx of indices(); track idx) {
        <input
          #otpInput
          type="text"
          maxlength="1"
          inputmode="numeric"
          autocomplete="one-time-code"
          [disabled]="isDisabled()"
          class="h-10 w-10 rounded-md border border-input bg-background text-center text-sm font-medium shadow-sm focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50"
          [value]="charAt(idx)"
          (input)="onDigit(idx, $event)"
          (keydown)="onKeyDown(idx, $event)"
          (paste)="onPaste($event)"
          (blur)="onTouched()"
        />
      }
    </div>
  `,
})
export class UiInputOtp implements ControlValueAccessor {
  readonly length = input<number>(6);
  readonly value = model<string>('');
  readonly disabled = input<boolean>(false);
  readonly userClass = input<string>('', { alias: 'class' });

  private readonly inputs = viewChildren<ElementRef<HTMLInputElement>>('otpInput');
  private readonly formDisabled = signal(false);
  protected readonly isDisabled = computed(() => this.disabled() || this.formDisabled());

  private onChange: (value: string) => void = () => {};
  protected onTouched: () => void = () => {};

  protected readonly indices = computed(() => Array.from({ length: this.length() }, (_, i) => i));
  protected readonly containerClass = computed(() => cn('flex items-center gap-2', this.userClass()));

  protected charAt(index: number): string {
    const ch = this.value()[index];
    return ch && ch !== ' ' ? ch : '';
  }

  onDigit(index: number, e: Event): void {
    const val = (e.target as HTMLInputElement).value.slice(-1);
    const chars = this.value().padEnd(this.length(), ' ').split('');
    chars[index] = val || ' ';
    const next = chars.join('').trimEnd();
    this.value.set(next);
    this.onChange(next);
    if (val && index + 1 < this.length()) {
      this.inputs()[index + 1]?.nativeElement.focus();
    }
  }

  protected onKeyDown(index: number, e: KeyboardEvent): void {
    if (e.key === 'Backspace' && !this.charAt(index) && index > 0) {
      this.inputs()[index - 1]?.nativeElement.focus();
    }
  }

  protected onPaste(e: ClipboardEvent): void {
    const text = e.clipboardData?.getData('text')?.trim() ?? '';
    if (!text) return;
    e.preventDefault();
    const next = text.slice(0, this.length());
    this.value.set(next);
    this.onChange(next);
    const focusIdx = Math.min(next.length, this.length() - 1);
    this.inputs()[focusIdx]?.nativeElement.focus();
  }

  writeValue(val: string | null): void {
    this.value.set((val ?? '').slice(0, this.length()));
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
