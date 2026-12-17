import { Component, input, model } from '@angular/core';

export interface UiTabItem {
  id: string;
  label: string;
}

@Component({
  selector: 'ui-tabs',
  template: `
    <div class="inline-flex h-9 items-center justify-center rounded-lg bg-muted p-1 text-muted-foreground">
      @for (tab of tabs(); track tab.id) {
        <button
          type="button"
          role="tab"
          [attr.aria-selected]="activeTab() === tab.id"
          class="inline-flex items-center justify-center whitespace-nowrap rounded-md px-3 py-1 text-sm font-medium transition-all cursor-pointer"
          [class.bg-background]="activeTab() === tab.id"
          [class.text-foreground]="activeTab() === tab.id"
          [class.shadow]="activeTab() === tab.id"
          (click)="activeTab.set(tab.id)"
        >
          {{ tab.label }}
        </button>
      }
    </div>
    <div class="mt-2">
      <ng-content />
    </div>
  `,
})
export class UiTabs {
  readonly tabs = input.required<UiTabItem[]>();
  readonly activeTab = model.required<string>();
}
