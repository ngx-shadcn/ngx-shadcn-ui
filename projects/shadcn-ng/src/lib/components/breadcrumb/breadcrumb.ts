import { Directive, computed, input } from '@angular/core';
import { cn } from '../../utils/cn';

@Directive({ selector: 'nav[uiBreadcrumb]', host: { 'aria-label': 'breadcrumb', '[class]': 'c()' } })
export class UiBreadcrumb {
  readonly userClass = input<string>('', { alias: 'class' });
  protected readonly c = computed(() => cn('flex flex-wrap items-center gap-1.5 break-words text-sm text-muted-foreground sm:gap-2.5', this.userClass()));
}

@Directive({ selector: 'ol[uiBreadcrumbList]', host: { '[class]': 'c()' } })
export class UiBreadcrumbList {
  readonly userClass = input<string>('', { alias: 'class' });
  protected readonly c = computed(() => cn('flex flex-wrap items-center gap-1.5 sm:gap-2.5', this.userClass()));
}

@Directive({ selector: 'li[uiBreadcrumbItem]', host: { '[class]': 'c()' } })
export class UiBreadcrumbItem {
  readonly userClass = input<string>('', { alias: 'class' });
  protected readonly c = computed(() => cn('inline-flex items-center gap-1.5', this.userClass()));
}

@Directive({ selector: 'a[uiBreadcrumbLink]', host: { '[class]': 'c()' } })
export class UiBreadcrumbLink {
  readonly userClass = input<string>('', { alias: 'class' });
  protected readonly c = computed(() => cn('transition-colors hover:text-foreground', this.userClass()));
}
