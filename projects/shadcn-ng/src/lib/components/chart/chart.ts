import { Component, computed, input, signal } from '@angular/core';
import { cn } from '../../utils/cn';

export interface UiChartDatum {
  label: string;
  value: number;
  color?: string;
}

const DEFAULT_COLORS = [
  'var(--chart-1, hsl(221.2 83.2% 53.3%))',
  'var(--chart-2, hsl(160 60% 45%))',
  'var(--chart-3, hsl(30 80% 55%))',
  'var(--chart-4, hsl(280 65% 60%))',
  'var(--chart-5, hsl(340 75% 55%))',
];

@Component({
  selector: 'ui-chart',
  template: `
    <div [class]="containerClass()">
      @if (title()) {
        <div class="mb-3 flex items-center justify-between">
          <h4 class="text-sm font-semibold">{{ title() }}</h4>
          @if (hovered(); as item) {
            <span class="rounded bg-popover px-2 py-0.5 text-xs font-medium text-popover-foreground border shadow-sm">
              {{ item.label }}: {{ item.value }}
            </span>
          }
        </div>
      }

      @if (type() === 'bar') {
        <svg viewBox="0 0 400 200" class="w-full h-52 overflow-visible" role="img" [attr.aria-label]="title() || 'Bar chart'">
          @for (bar of bars(); track bar.label) {
            <g
              class="cursor-pointer transition-opacity hover:opacity-85"
              (mouseenter)="hovered.set(bar.raw)"
              (mouseleave)="hovered.set(null)"
            >
              <rect
                [attr.x]="bar.x"
                [attr.y]="bar.y"
                [attr.width]="bar.width"
                [attr.height]="bar.height"
                rx="4"
                [attr.fill]="bar.color"
              />
              <text
                [attr.x]="bar.x + bar.width / 2"
                y="194"
                text-anchor="middle"
                class="fill-muted-foreground text-[10px]"
              >
                {{ bar.label }}
              </text>
            </g>
          }
        </svg>
      }

      @if (type() === 'line' || type() === 'area') {
        <svg viewBox="0 0 400 200" class="w-full h-52 overflow-visible" role="img" [attr.aria-label]="title() || 'Line chart'">
          @if (type() === 'area' && areaPath()) {
            <path [attr.d]="areaPath()" [attr.fill]="primaryColor()" fill-opacity="0.18" />
          }
          @if (linePath()) {
            <path
              [attr.d]="linePath()"
              fill="none"
              [attr.stroke]="primaryColor()"
              stroke-width="2.5"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
          }
          @for (pt of linePoints(); track pt.label) {
            <g
              class="cursor-pointer"
              (mouseenter)="hovered.set(pt.raw)"
              (mouseleave)="hovered.set(null)"
            >
              <circle [attr.cx]="pt.x" [attr.cy]="pt.y" r="4" [attr.fill]="primaryColor()" />
              <text [attr.x]="pt.x" y="194" text-anchor="middle" class="fill-muted-foreground text-[10px]">
                {{ pt.label }}
              </text>
            </g>
          }
        </svg>
      }

      @if (type() === 'donut') {
        <div class="flex items-center justify-center gap-6">
          <svg viewBox="0 0 160 160" class="size-40 -rotate-90" role="img" [attr.aria-label]="title() || 'Donut chart'">
            @for (seg of donutSegments(); track seg.label) {
              <circle
                cx="80"
                cy="80"
                r="60"
                fill="none"
                stroke-width="20"
                [attr.stroke]="seg.color"
                [attr.stroke-dasharray]="seg.dashArray"
                [attr.stroke-dashoffset]="seg.dashOffset"
                class="cursor-pointer transition-opacity hover:opacity-80"
                (mouseenter)="hovered.set(seg.raw)"
                (mouseleave)="hovered.set(null)"
              />
            }
          </svg>
          @if (showLegend()) {
            <div class="flex flex-col gap-1.5 text-xs">
              @for (seg of donutSegments(); track seg.label) {
                <div class="flex items-center gap-2">
                  <span class="size-2.5 rounded-full" [style.background]="seg.color"></span>
                  <span class="text-muted-foreground">{{ seg.label }}</span>
                  <span class="font-medium">{{ seg.value }}</span>
                </div>
              }
            </div>
          }
        </div>
      }
    </div>
  `,
})
export class UiChart {
  readonly data = input.required<UiChartDatum[]>();
  readonly type = input<'bar' | 'line' | 'area' | 'donut'>('bar');
  readonly title = input<string>('');
  readonly showLegend = input<boolean>(true);
  readonly userClass = input<string>('', { alias: 'class' });

  protected readonly hovered = signal<UiChartDatum | null>(null);
  protected readonly primaryColor = computed(() => this.data()[0]?.color ?? DEFAULT_COLORS[0]);

  protected readonly containerClass = computed(() =>
    cn('w-full rounded-xl border bg-card p-4 text-card-foreground shadow-sm', this.userClass())
  );

  protected readonly bars = computed(() => {
    const items = this.data();
    const max = Math.max(1, ...items.map((d) => d.value));
    const slot = 380 / Math.max(1, items.length);
    const width = Math.max(12, slot * 0.6);
    return items.map((d, i) => {
      const h = (d.value / max) * 155;
      return {
        label: d.label,
        x: 10 + i * slot + (slot - width) / 2,
        y: 175 - h,
        width,
        height: h,
        color: d.color ?? DEFAULT_COLORS[i % DEFAULT_COLORS.length],
        raw: d,
      };
    });
  });

  protected readonly linePoints = computed(() => {
    const items = this.data();
    const max = Math.max(1, ...items.map((d) => d.value));
    const step = items.length > 1 ? 360 / (items.length - 1) : 0;
    return items.map((d, i) => ({
      label: d.label,
      x: 20 + i * step,
      y: 175 - (d.value / max) * 150,
      raw: d,
    }));
  });

  protected readonly linePath = computed(() => {
    const pts = this.linePoints();
    if (!pts.length) return '';
    return pts.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x} ${p.y}`).join(' ');
  });

  protected readonly areaPath = computed(() => {
    const pts = this.linePoints();
    if (!pts.length) return '';
    const line = this.linePath();
    return `${line} L ${pts[pts.length - 1].x} 175 L ${pts[0].x} 175 Z`;
  });

  protected readonly donutSegments = computed(() => {
    const items = this.data();
    const total = Math.max(1, items.reduce((sum, d) => sum + Math.max(0, d.value), 0));
    const circumference = 2 * Math.PI * 60;
    let offset = 0;
    return items.map((d, i) => {
      const len = (Math.max(0, d.value) / total) * circumference;
      const seg = {
        label: d.label,
        value: d.value,
        color: d.color ?? DEFAULT_COLORS[i % DEFAULT_COLORS.length],
        dashArray: `${len} ${circumference - len}`,
        dashOffset: -offset,
        raw: d,
      };
      offset += len;
      return seg;
    });
  });
}
