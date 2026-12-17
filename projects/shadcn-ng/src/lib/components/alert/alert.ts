import { Directive, computed, input } from '@angular/core';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '../../utils/cn';

export const alertVariants = cva(
  'relative w-full rounded-lg border px-4 py-3 text-sm [&>svg+div]:translate-y-[-3px] [&>svg]:absolute [&>svg]:left-4 [&>svg]:top-4 [&>svg]:text-foreground [&>svg~*]:pl-7',
  {
    variants: {
      variant: {
        default: 'bg-background text-foreground',
        destructive:
          'border-destructive/50 text-destructive dark:border-destructive [&>svg]:text-destructive',
      },
    },
    defaultVariants: {
      variant: 'default',
    },
  }
);

export type AlertVariants = VariantProps<typeof alertVariants>;

@Directive({
  selector: '[uiAlert]',
  host: {
    role: 'alert',
    '[class]': 'computedClass()',
  },
})
export class UiAlert {
  readonly variant = input<AlertVariants['variant']>('default');
  readonly userClass = input<string>('', { alias: 'class' });
  protected readonly computedClass = computed(() =>
    cn(alertVariants({ variant: this.variant() }), this.userClass())
  );
}

@Directive({
  selector: '[uiAlertTitle]',
  host: { '[class]': 'computedClass()' },
})
export class UiAlertTitle {
  readonly userClass = input<string>('', { alias: 'class' });
  protected readonly computedClass = computed(() =>
    cn('mb-1 font-medium leading-none tracking-tight', this.userClass())
  );
}

@Directive({
  selector: '[uiAlertDescription]',
  host: { '[class]': 'computedClass()' },
})
export class UiAlertDescription {
  readonly userClass = input<string>('', { alias: 'class' });
  protected readonly computedClass = computed(() =>
    cn('text-sm [&_p]:leading-relaxed', this.userClass())
  );
}
