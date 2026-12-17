import { Component, computed, input, output } from '@angular/core';
import { cn } from '../../utils/cn';

@Component({
  selector: 'ui-attachment',
  template: `
    <div [class]="containerClass()">
      @if (previewUrl()) {
        <img
          [src]="previewUrl()"
          [alt]="name()"
          class="size-10 shrink-0 rounded-md object-cover border"
        />
      } @else {
        <div class="flex size-10 shrink-0 items-center justify-center rounded-md border bg-muted text-[10px] font-semibold uppercase text-muted-foreground">
          {{ extension() }}
        </div>
      }

      <div class="min-w-0 flex-1">
        <div class="truncate text-sm font-medium leading-tight">{{ name() }}</div>
        <div class="flex items-center gap-2 text-xs text-muted-foreground">
          @if (formattedSize()) {
            <span>{{ formattedSize() }}</span>
          }
          @if (status()) {
            <span class="capitalize">· {{ status() }}</span>
          }
        </div>
        @if (progress() !== null && progress()! >= 0 && progress()! < 100) {
          <div class="mt-1.5 h-1 w-full overflow-hidden rounded-full bg-primary/20">
            <div class="h-full bg-primary transition-all" [style.width.%]="progress()"></div>
          </div>
        }
      </div>

      <div class="flex shrink-0 items-center gap-1">
        @if (downloadable()) {
          <button
            type="button"
            aria-label="Download attachment"
            class="inline-flex size-7 items-center justify-center rounded-md text-muted-foreground hover:bg-accent hover:text-accent-foreground cursor-pointer"
            (click)="download.emit()"
          >
            ↓
          </button>
        }
        @if (removable()) {
          <button
            type="button"
            aria-label="Remove attachment"
            class="inline-flex size-7 items-center justify-center rounded-md text-muted-foreground hover:bg-destructive/10 hover:text-destructive cursor-pointer"
            (click)="remove.emit()"
          >
            ✕
          </button>
        }
      </div>
    </div>
  `,
})
export class UiAttachment {
  readonly name = input.required<string>();
  readonly sizeBytes = input<number | null>(null);
  readonly previewUrl = input<string>('');
  readonly status = input<string>('');
  readonly progress = input<number | null>(null);
  readonly removable = input<boolean>(false);
  readonly downloadable = input<boolean>(false);
  readonly userClass = input<string>('', { alias: 'class' });

  readonly remove = output<void>();
  readonly download = output<void>();

  protected readonly extension = computed(() => {
    const parts = this.name().split('.');
    return parts.length > 1 ? parts[parts.length - 1].slice(0, 4) : 'FILE';
  });

  protected readonly formattedSize = computed(() => {
    const bytes = this.sizeBytes();
    if (bytes === null || bytes < 0) return '';
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  });

  protected readonly containerClass = computed(() =>
    cn(
      'flex items-center gap-3 rounded-lg border bg-card p-2.5 text-card-foreground shadow-sm',
      this.userClass()
    )
  );
}
