import { Directive, Injectable, computed, effect, inject, input, signal } from '@angular/core';

export type UiDir = 'ltr' | 'rtl';

@Injectable({ providedIn: 'root' })
export class UiDirectionService {
  readonly dir = signal<UiDir>('ltr');
  readonly isRtl = computed(() => this.dir() === 'rtl');

  constructor() {
    effect(() => {
      const current = this.dir();
      if (typeof document !== 'undefined') {
        document.documentElement.setAttribute('dir', current);
      }
    });
  }

  setDir(dir: UiDir): void {
    this.dir.set(dir);
  }

  toggle(): void {
    this.dir.update((d) => (d === 'ltr' ? 'rtl' : 'ltr'));
  }
}

@Directive({
  selector: '[uiDir]',
  host: {
    '[attr.dir]': 'resolvedDir()',
  },
})
export class UiDirection {
  private readonly dirService = inject(UiDirectionService);
  readonly uiDir = input<UiDir | ''>('');

  protected readonly resolvedDir = computed<UiDir>(() => {
    const explicit = this.uiDir();
    return explicit === 'ltr' || explicit === 'rtl' ? explicit : this.dirService.dir();
  });
}
