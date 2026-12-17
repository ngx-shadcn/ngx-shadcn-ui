import { Directive, computed, input } from '@angular/core';
import { cn } from '../../utils/cn';

@Directive({
  selector: '[uiCard]',
  host: { '[class]': 'computedClass()' },
})
export class UiCard {
  readonly userClass = input<string>('', { alias: 'class' });
  protected readonly computedClass = computed(() =>
    cn('rounded-xl border bg-card text-card-foreground shadow', this.userClass())
  );
}

@Directive({
  selector: '[uiCardHeader]',
  host: { '[class]': 'computedClass()' },
})
export class UiCardHeader {
  readonly userClass = input<string>('', { alias: 'class' });
  protected readonly computedClass = computed(() =>
    cn('flex flex-col space-y-1.5 p-6', this.userClass())
  );
}

@Directive({
  selector: '[uiCardTitle]',
  host: { '[class]': 'computedClass()' },
})
export class UiCardTitle {
  readonly userClass = input<string>('', { alias: 'class' });
  protected readonly computedClass = computed(() =>
    cn('font-semibold leading-none tracking-tight', this.userClass())
  );
}

@Directive({
  selector: '[uiCardDescription]',
  host: { '[class]': 'computedClass()' },
})
export class UiCardDescription {
  readonly userClass = input<string>('', { alias: 'class' });
  protected readonly computedClass = computed(() =>
    cn('text-sm text-muted-foreground', this.userClass())
  );
}

@Directive({
  selector: '[uiCardContent]',
  host: { '[class]': 'computedClass()' },
})
export class UiCardContent {
  readonly userClass = input<string>('', { alias: 'class' });
  protected readonly computedClass = computed(() => cn('p-6 pt-0', this.userClass()));
}

@Directive({
  selector: '[uiCardFooter]',
  host: { '[class]': 'computedClass()' },
})
export class UiCardFooter {
  readonly userClass = input<string>('', { alias: 'class' });
  protected readonly computedClass = computed(() =>
    cn('flex items-center p-6 pt-0', this.userClass())
  );
}
