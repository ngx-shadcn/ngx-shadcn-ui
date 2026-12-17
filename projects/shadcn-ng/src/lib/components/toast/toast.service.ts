import { Injectable, signal } from '@angular/core';

export interface UiToast {
  id: number;
  title: string;
  description?: string;
  variant?: 'default' | 'destructive';
}

@Injectable({ providedIn: 'root' })
export class UiToastService {
  private counter = 0;
  readonly toasts = signal<UiToast[]>([]);

  show(toast: Omit<UiToast, 'id'>, durationMs = 4000): number {
    const id = ++this.counter;
    this.toasts.update((list) => [...list, { ...toast, id }]);
    if (durationMs > 0) {
      setTimeout(() => this.dismiss(id), durationMs);
    }
    return id;
  }

  dismiss(id: number): void {
    this.toasts.update((list) => list.filter((t) => t.id !== id));
  }
}
