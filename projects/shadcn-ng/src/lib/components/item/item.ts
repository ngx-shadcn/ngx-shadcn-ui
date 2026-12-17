import { Directive, computed, input } from '@angular/core';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '../../utils/cn';

export const itemVariants = cva(
  'group/item flex flex-wrap items-center rounded-md border border-transparent text-sm transition-colors outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px]',
  {
    variants: {
      variant: {
        default: 'bg-transparent',
        outline: 'border-border',
        muted: 'bg-muted/50',
      },
      size: {
        default: 'gap-4 p-4',
        sm: 'gap-2.5 px-4 py-3',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
    },
  }
);

export type ItemVariants = VariantProps<typeof itemVariants>;

@Directive({ selector: '[uiItemGroup]', host: { role: 'list', '[class]': 'c()' } })
export class UiItemGroup {
  readonly userClass = input<string>('', { alias: 'class' });
  protected readonly c = computed(() => cn('group/item-group flex flex-col', this.userClass()));
}

@Directive({ selector: '[uiItemSeparator]', host: { role: 'separator', '[class]': 'c()' } })
export class UiItemSeparator {
  readonly userClass = input<string>('', { alias: 'class' });
  protected readonly c = computed(() => cn('my-0 h-px w-full bg-border', this.userClass()));
}

@Directive({ selector: '[uiItem]', host: { role: 'listitem', '[class]': 'c()' } })
export class UiItem {
  readonly variant = input<ItemVariants['variant']>('default');
  readonly size = input<ItemVariants['size']>('default');
  readonly userClass = input<string>('', { alias: 'class' });
  protected readonly c = computed(() =>
    cn(itemVariants({ variant: this.variant(), size: this.size() }), this.userClass())
  );
}

@Directive({ selector: '[uiItemMedia]', host: { '[class]': 'c()' } })
export class UiItemMedia {
  readonly variant = input<'default' | 'icon' | 'image'>('default');
  readonly userClass = input<string>('', { alias: 'class' });
  protected readonly c = computed(() =>
    cn(
      'flex shrink-0 items-center justify-center gap-2',
      this.variant() === 'icon' && 'size-8 rounded-sm border bg-muted [&_svg]:size-4',
      this.variant() === 'image' && 'size-10 overflow-hidden rounded-sm [&_img]:size-full [&_img]:object-cover',
      this.userClass()
    )
  );
}

@Directive({ selector: '[uiItemContent]', host: { '[class]': 'c()' } })
export class UiItemContent {
  readonly userClass = input<string>('', { alias: 'class' });
  protected readonly c = computed(() => cn('flex flex-1 flex-col gap-1', this.userClass()));
}

@Directive({ selector: '[uiItemTitle]', host: { '[class]': 'c()' } })
export class UiItemTitle {
  readonly userClass = input<string>('', { alias: 'class' });
  protected readonly c = computed(() =>
    cn('flex w-fit items-center gap-2 text-sm font-medium leading-snug', this.userClass())
  );
}

@Directive({ selector: '[uiItemDescription]', host: { '[class]': 'c()' } })
export class UiItemDescription {
  readonly userClass = input<string>('', { alias: 'class' });
  protected readonly c = computed(() =>
    cn('line-clamp-2 text-sm font-normal leading-normal text-muted-foreground', this.userClass())
  );
}

@Directive({ selector: '[uiItemActions]', host: { '[class]': 'c()' } })
export class UiItemActions {
  readonly userClass = input<string>('', { alias: 'class' });
  protected readonly c = computed(() => cn('flex items-center gap-2', this.userClass()));
}

@Directive({ selector: '[uiItemHeader]', host: { '[class]': 'c()' } })
export class UiItemHeader {
  readonly userClass = input<string>('', { alias: 'class' });
  protected readonly c = computed(() =>
    cn('flex basis-full items-center justify-between gap-2', this.userClass())
  );
}

@Directive({ selector: '[uiItemFooter]', host: { '[class]': 'c()' } })
export class UiItemFooter {
  readonly userClass = input<string>('', { alias: 'class' });
  protected readonly c = computed(() =>
    cn('flex basis-full items-center justify-between gap-2', this.userClass())
  );
}
