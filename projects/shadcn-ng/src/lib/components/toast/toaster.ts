import { Component, inject } from '@angular/core';
import { UiToastService } from './toast.service';
import { cn } from '../../utils/cn';

@Component({
  selector: 'ui-toaster',
  template: `
    <div class="fixed bottom-4 right-4 z-[100] flex flex-col gap-2 w-full max-w-sm">
      @for (toast of toastService.toasts(); track toast.id) {
        <div
          [class]="getToastClass(toast.variant)"
          role="status"
        >
          <div class="grid gap-1">
            <div class="text-sm font-semibold">{{ toast.title }}</div>
            @if (toast.description) {
              <div class="text-sm opacity-90">{{ toast.description }}</div>
            }
          </div>
          <button
            type="button"
            class="ml-auto text-xs opacity-70 hover:opacity-100 cursor-pointer"
            (click)="toastService.dismiss(toast.id)"
          >
            ✕
          </button>
        </div>
      }
    </div>
  `,
})
export class UiToaster {
  protected readonly toastService = inject(UiToastService);

  protected getToastClass(variant?: 'default' | 'destructive'): string {
    return cn(
      'pointer-events-auto relative flex w-full items-center justify-between space-x-2 overflow-hidden rounded-md border p-4 shadow-lg transition-all',
      variant === 'destructive'
        ? 'border-destructive bg-destructive text-destructive-foreground'
        : 'bg-background text-foreground'
    );
  }
}
