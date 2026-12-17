import { Component, computed, input, output, signal } from '@angular/core';
import { cn } from '../../utils/cn';

export interface UiQuestion {
  id: string;
  prompt: string;
  description?: string;
  type: 'single' | 'multiple' | 'text' | 'rating';
  options?: string[];
  required?: boolean;
  maxRating?: number;
}

export type UiQuestionnaireAnswers = Record<string, string | string[] | number>;

@Component({
  selector: 'ui-questionnaire',
  template: `
    <div [class]="containerClass()">
      @if (questions().length > 0) {
        <div class="mb-4 flex items-center justify-between text-xs text-muted-foreground">
          <span>Question {{ step() + 1 }} of {{ questions().length }}</span>
          <span>{{ progressPercent() }}%</span>
        </div>
        <div class="mb-5 h-1.5 w-full overflow-hidden rounded-full bg-primary/20">
          <div class="h-full bg-primary transition-all" [style.width.%]="progressPercent()"></div>
        </div>

        @if (currentQuestion(); as q) {
          <div class="space-y-4">
            <div>
              <h3 class="text-base font-semibold leading-snug">{{ q.prompt }}</h3>
              @if (q.description) {
                <p class="mt-1 text-sm text-muted-foreground">{{ q.description }}</p>
              }
            </div>

            @if (q.type === 'single' && q.options) {
              <div class="grid gap-2">
                @for (opt of q.options; track opt) {
                  <button
                    type="button"
                    class="flex w-full items-center justify-between rounded-md border px-3 py-2.5 text-left text-sm transition-colors cursor-pointer"
                    [class.border-primary]="answers()[q.id] === opt"
                    [class.bg-primary/5]="answers()[q.id] === opt"
                    (click)="setAnswer(q.id, opt)"
                  >
                    <span>{{ opt }}</span>
                    @if (answers()[q.id] === opt) {
                      <span class="text-xs font-semibold text-primary">✓</span>
                    }
                  </button>
                }
              </div>
            }

            @if (q.type === 'multiple' && q.options) {
              <div class="grid gap-2">
                @for (opt of q.options; track opt) {
                  <button
                    type="button"
                    class="flex w-full items-center justify-between rounded-md border px-3 py-2.5 text-left text-sm transition-colors cursor-pointer"
                    [class.border-primary]="isMultiSelected(q.id, opt)"
                    [class.bg-primary/5]="isMultiSelected(q.id, opt)"
                    (click)="toggleMulti(q.id, opt)"
                  >
                    <span>{{ opt }}</span>
                    @if (isMultiSelected(q.id, opt)) {
                      <span class="text-xs font-semibold text-primary">✓</span>
                    }
                  </button>
                }
              </div>
            }

            @if (q.type === 'text') {
              <textarea
                rows="3"
                class="flex w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                [value]="textAnswer(q.id)"
                (input)="setAnswer(q.id, $any($event.target).value)"
                placeholder="Type your answer..."
              ></textarea>
            }

            @if (q.type === 'rating') {
              <div class="flex items-center gap-2">
                @for (n of ratingScale(q.maxRating ?? 5); track n) {
                  <button
                    type="button"
                    class="flex size-10 items-center justify-center rounded-md border text-sm font-medium transition-colors cursor-pointer"
                    [class.bg-primary]="answers()[q.id] === n"
                    [class.text-primary-foreground]="answers()[q.id] === n"
                    (click)="setAnswer(q.id, n)"
                  >
                    {{ n }}
                  </button>
                }
              </div>
            }
          </div>

          <div class="mt-6 flex items-center justify-between">
            <button
              type="button"
              class="inline-flex h-9 items-center justify-center rounded-md border border-input bg-background px-4 text-sm font-medium hover:bg-accent disabled:opacity-50 cursor-pointer"
              [disabled]="step() === 0"
              (click)="prev()"
            >
              Back
            </button>

            @if (step() < questions().length - 1) {
              <button
                type="button"
                class="inline-flex h-9 items-center justify-center rounded-md bg-primary px-4 text-sm font-medium text-primary-foreground hover:bg-primary/90 disabled:opacity-50 cursor-pointer"
                [disabled]="!canProceed()"
                (click)="next()"
              >
                Next
              </button>
            } @else {
              <button
                type="button"
                class="inline-flex h-9 items-center justify-center rounded-md bg-primary px-4 text-sm font-medium text-primary-foreground hover:bg-primary/90 disabled:opacity-50 cursor-pointer"
                [disabled]="!canProceed()"
                (click)="submit()"
              >
                {{ submitLabel() }}
              </button>
            }
          </div>
        }
      }
    </div>
  `,
})
export class UiQuestionnaire {
  readonly questions = input.required<UiQuestion[]>();
  readonly submitLabel = input<string>('Submit');
  readonly userClass = input<string>('', { alias: 'class' });

  readonly submitted = output<UiQuestionnaireAnswers>();

  protected readonly step = signal(0);
  protected readonly answers = signal<UiQuestionnaireAnswers>({});

  protected readonly currentQuestion = computed(() => this.questions()[this.step()] ?? null);
  protected readonly progressPercent = computed(() => {
    const total = this.questions().length;
    return total ? Math.round(((this.step() + 1) / total) * 100) : 0;
  });

  protected readonly canProceed = computed(() => {
    const q = this.currentQuestion();
    if (!q || !q.required) return true;
    const val = this.answers()[q.id];
    if (Array.isArray(val)) return val.length > 0;
    return val !== undefined && val !== '';
  });

  protected readonly containerClass = computed(() =>
    cn('w-full rounded-xl border bg-card p-6 text-card-foreground shadow-sm', this.userClass())
  );

  protected ratingScale(max: number): number[] {
    return Array.from({ length: max }, (_, i) => i + 1);
  }

  protected textAnswer(id: string): string {
    const val = this.answers()[id];
    return typeof val === 'string' ? val : '';
  }

  protected isMultiSelected(id: string, opt: string): boolean {
    const val = this.answers()[id];
    return Array.isArray(val) && val.includes(opt);
  }

  protected setAnswer(id: string, value: string | number): void {
    this.answers.update((curr) => ({ ...curr, [id]: value }));
  }

  protected toggleMulti(id: string, opt: string): void {
    this.answers.update((curr) => {
      const existing = Array.isArray(curr[id]) ? (curr[id] as string[]) : [];
      const next = existing.includes(opt)
        ? existing.filter((x) => x !== opt)
        : [...existing, opt];
      return { ...curr, [id]: next };
    });
  }

  protected prev(): void {
    this.step.update((s) => Math.max(0, s - 1));
  }

  protected next(): void {
    this.step.update((s) => Math.min(this.questions().length - 1, s + 1));
  }

  protected submit(): void {
    this.submitted.emit(this.answers());
  }
}
