import { Directive, computed, input } from '@angular/core';
import { cn } from '../../utils/cn';

@Directive({ selector: 'h1[uiH1]', host: { '[class]': 'c()' } })
export class UiH1 {
  readonly userClass = input<string>('', { alias: 'class' });
  protected readonly c = computed(() => cn('scroll-m-20 text-4xl font-extrabold tracking-tight lg:text-5xl', this.userClass()));
}

@Directive({ selector: 'h2[uiH2]', host: { '[class]': 'c()' } })
export class UiH2 {
  readonly userClass = input<string>('', { alias: 'class' });
  protected readonly c = computed(() => cn('scroll-m-20 border-b pb-2 text-3xl font-semibold tracking-tight first:mt-0', this.userClass()));
}

@Directive({ selector: 'p[uiP]', host: { '[class]': 'c()' } })
export class UiP {
  readonly userClass = input<string>('', { alias: 'class' });
  protected readonly c = computed(() => cn('leading-7 [&:not(:first-child)]:mt-6', this.userClass()));
}

@Directive({ selector: 'blockquote[uiBlockquote]', host: { '[class]': 'c()' } })
export class UiBlockquote {
  readonly userClass = input<string>('', { alias: 'class' });
  protected readonly c = computed(() => cn('mt-6 border-l-2 pl-6 italic', this.userClass()));
}
