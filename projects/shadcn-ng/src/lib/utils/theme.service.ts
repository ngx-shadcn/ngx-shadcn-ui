import { Injectable, effect, signal } from '@angular/core';

export type ThemeMode = 'light' | 'dark' | 'system';

@Injectable({ providedIn: 'root' })
export class UiThemeService {
  readonly theme = signal<ThemeMode>('system');

  constructor() {
    effect(() => {
      const mode = this.theme();
      if (typeof document === 'undefined') return;
      const root = document.documentElement;
      root.classList.remove('light', 'dark');
      if (mode === 'system') {
        const isDark = window.matchMedia?.('(prefers-color-scheme: dark)').matches;
        root.classList.add(isDark ? 'dark' : 'light');
      } else {
        root.classList.add(mode);
      }
    });
  }

  setTheme(mode: ThemeMode): void {
    this.theme.set(mode);
  }

  toggle(): void {
    this.theme.update((t) => (t === 'dark' ? 'light' : 'dark'));
  }
}
