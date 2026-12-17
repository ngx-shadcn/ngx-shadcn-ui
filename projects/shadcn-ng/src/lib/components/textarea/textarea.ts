import { Directive, ElementRef, computed, inject, input } from '@angular/core';
import { cn } from '../../utils/cn';

@Directive({
  selector: 'textarea[uiTextarea]',
  host: {
    '[class]': 'computedClass()',
    '(input)': 'onInput()',
  },
})
export class UiTextarea {
  private readonly el = inject<ElementRef<HTMLTextAreaElement>>(ElementRef);

  readonly autosize = input<boolean>(false);
  readonly resize = input<'none' | 'vertical' | 'horizontal' | 'both'>('vertical');
  readonly userClass = input<string>('', { alias: 'class' });

  protected readonly computedClass = computed(() =>
    cn(
      'flex min-h-[60px] w-full rounded-md border border-input bg-transparent px-3 py-2 text-base shadow-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-destructive/20 md:text-sm',
      this.resize() === 'none' && 'resize-none',
      this.resize() === 'vertical' && 'resize-y',
      this.resize() === 'horizontal' && 'resize-x',
      this.resize() === 'both' && 'resize',
      this.userClass()
    )
  );

  protected onInput(): void {
    if (!this.autosize()) return;
    const node = this.el.nativeElement;
    node.style.height = 'auto';
    node.style.height = `${node.scrollHeight}px`;
  }
}
