import * as i0 from '@angular/core';
import { input, signal, Component, model, computed, Directive, output, forwardRef, inject, ElementRef, effect, Injectable, viewChildren, viewChild } from '@angular/core';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { cva } from 'class-variance-authority';
import { NG_VALUE_ACCESSOR } from '@angular/forms';

class UiAccordionItem {
    title = input.required(...(ngDevMode ? [{ debugName: "title" }] : /* istanbul ignore next */ []));
    defaultOpen = input(false, ...(ngDevMode ? [{ debugName: "defaultOpen" }] : /* istanbul ignore next */ []));
    isOpen = signal(false, ...(ngDevMode ? [{ debugName: "isOpen" }] : /* istanbul ignore next */ []));
    ngOnInit() {
        if (this.defaultOpen())
            this.isOpen.set(true);
    }
    toggle() {
        this.isOpen.update((v) => !v);
    }
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: UiAccordionItem, deps: [], target: i0.ɵɵFactoryTarget.Component });
    static ɵcmp = i0.ɵɵngDeclareComponent({ minVersion: "17.0.0", version: "21.2.27", type: UiAccordionItem, isStandalone: true, selector: "ui-accordion-item", inputs: { title: { classPropertyName: "title", publicName: "title", isSignal: true, isRequired: true, transformFunction: null }, defaultOpen: { classPropertyName: "defaultOpen", publicName: "defaultOpen", isSignal: true, isRequired: false, transformFunction: null } }, ngImport: i0, template: `
    <div class="border-b">
      <button
        type="button"
        class="flex w-full flex-1 items-center justify-between py-4 text-sm font-medium transition-all hover:underline text-left cursor-pointer"
        [attr.aria-expanded]="isOpen()"
        (click)="toggle()"
      >
        {{ title() }}
        <span class="transition-transform duration-200" [class.rotate-180]="isOpen()">▾</span>
      </button>
      @if (isOpen()) {
        <div class="pb-4 pt-0 text-sm text-muted-foreground">
          <ng-content />
        </div>
      }
    </div>
  `, isInline: true });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: UiAccordionItem, decorators: [{
            type: Component,
            args: [{
                    selector: 'ui-accordion-item',
                    template: `
    <div class="border-b">
      <button
        type="button"
        class="flex w-full flex-1 items-center justify-between py-4 text-sm font-medium transition-all hover:underline text-left cursor-pointer"
        [attr.aria-expanded]="isOpen()"
        (click)="toggle()"
      >
        {{ title() }}
        <span class="transition-transform duration-200" [class.rotate-180]="isOpen()">▾</span>
      </button>
      @if (isOpen()) {
        <div class="pb-4 pt-0 text-sm text-muted-foreground">
          <ng-content />
        </div>
      }
    </div>
  `,
                }]
        }], propDecorators: { title: [{ type: i0.Input, args: [{ isSignal: true, alias: "title", required: true }] }], defaultOpen: [{ type: i0.Input, args: [{ isSignal: true, alias: "defaultOpen", required: false }] }] } });

function cn(...inputs) {
    return twMerge(clsx(inputs));
}

class UiAlertDialog {
    open = model(false, ...(ngDevMode ? [{ debugName: "open" }] : /* istanbul ignore next */ []));
    userClass = input('', { ...(ngDevMode ? { debugName: "userClass" } : /* istanbul ignore next */ {}), alias: 'class' });
    contentClass = computed(() => cn('relative z-50 grid w-full max-w-lg gap-4 border bg-background p-6 shadow-lg sm:rounded-lg', this.userClass()), ...(ngDevMode ? [{ debugName: "contentClass" }] : /* istanbul ignore next */ []));
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: UiAlertDialog, deps: [], target: i0.ɵɵFactoryTarget.Component });
    static ɵcmp = i0.ɵɵngDeclareComponent({ minVersion: "17.0.0", version: "21.2.27", type: UiAlertDialog, isStandalone: true, selector: "ui-alert-dialog", inputs: { open: { classPropertyName: "open", publicName: "open", isSignal: true, isRequired: false, transformFunction: null }, userClass: { classPropertyName: "userClass", publicName: "class", isSignal: true, isRequired: false, transformFunction: null } }, outputs: { open: "openChange" }, ngImport: i0, template: `
    @if (open()) {
      <div class="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4">
        <div role="alertdialog" aria-modal="true" [class]="contentClass()">
          <ng-content />
        </div>
      </div>
    }
  `, isInline: true });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: UiAlertDialog, decorators: [{
            type: Component,
            args: [{
                    selector: 'ui-alert-dialog',
                    template: `
    @if (open()) {
      <div class="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4">
        <div role="alertdialog" aria-modal="true" [class]="contentClass()">
          <ng-content />
        </div>
      </div>
    }
  `,
                }]
        }], propDecorators: { open: [{ type: i0.Input, args: [{ isSignal: true, alias: "open", required: false }] }, { type: i0.Output, args: ["openChange"] }], userClass: [{ type: i0.Input, args: [{ isSignal: true, alias: "class", required: false }] }] } });

const alertVariants = cva('relative w-full rounded-lg border px-4 py-3 text-sm [&>svg+div]:translate-y-[-3px] [&>svg]:absolute [&>svg]:left-4 [&>svg]:top-4 [&>svg]:text-foreground [&>svg~*]:pl-7', {
    variants: {
        variant: {
            default: 'bg-background text-foreground',
            destructive: 'border-destructive/50 text-destructive dark:border-destructive [&>svg]:text-destructive',
        },
    },
    defaultVariants: {
        variant: 'default',
    },
});
class UiAlert {
    variant = input('default', ...(ngDevMode ? [{ debugName: "variant" }] : /* istanbul ignore next */ []));
    userClass = input('', { ...(ngDevMode ? { debugName: "userClass" } : /* istanbul ignore next */ {}), alias: 'class' });
    computedClass = computed(() => cn(alertVariants({ variant: this.variant() }), this.userClass()), ...(ngDevMode ? [{ debugName: "computedClass" }] : /* istanbul ignore next */ []));
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: UiAlert, deps: [], target: i0.ɵɵFactoryTarget.Directive });
    static ɵdir = i0.ɵɵngDeclareDirective({ minVersion: "17.1.0", version: "21.2.27", type: UiAlert, isStandalone: true, selector: "[uiAlert]", inputs: { variant: { classPropertyName: "variant", publicName: "variant", isSignal: true, isRequired: false, transformFunction: null }, userClass: { classPropertyName: "userClass", publicName: "class", isSignal: true, isRequired: false, transformFunction: null } }, host: { attributes: { "role": "alert" }, properties: { "class": "computedClass()" } }, ngImport: i0 });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: UiAlert, decorators: [{
            type: Directive,
            args: [{
                    selector: '[uiAlert]',
                    host: {
                        role: 'alert',
                        '[class]': 'computedClass()',
                    },
                }]
        }], propDecorators: { variant: [{ type: i0.Input, args: [{ isSignal: true, alias: "variant", required: false }] }], userClass: [{ type: i0.Input, args: [{ isSignal: true, alias: "class", required: false }] }] } });
class UiAlertTitle {
    userClass = input('', { ...(ngDevMode ? { debugName: "userClass" } : /* istanbul ignore next */ {}), alias: 'class' });
    computedClass = computed(() => cn('mb-1 font-medium leading-none tracking-tight', this.userClass()), ...(ngDevMode ? [{ debugName: "computedClass" }] : /* istanbul ignore next */ []));
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: UiAlertTitle, deps: [], target: i0.ɵɵFactoryTarget.Directive });
    static ɵdir = i0.ɵɵngDeclareDirective({ minVersion: "17.1.0", version: "21.2.27", type: UiAlertTitle, isStandalone: true, selector: "[uiAlertTitle]", inputs: { userClass: { classPropertyName: "userClass", publicName: "class", isSignal: true, isRequired: false, transformFunction: null } }, host: { properties: { "class": "computedClass()" } }, ngImport: i0 });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: UiAlertTitle, decorators: [{
            type: Directive,
            args: [{
                    selector: '[uiAlertTitle]',
                    host: { '[class]': 'computedClass()' },
                }]
        }], propDecorators: { userClass: [{ type: i0.Input, args: [{ isSignal: true, alias: "class", required: false }] }] } });
class UiAlertDescription {
    userClass = input('', { ...(ngDevMode ? { debugName: "userClass" } : /* istanbul ignore next */ {}), alias: 'class' });
    computedClass = computed(() => cn('text-sm [&_p]:leading-relaxed', this.userClass()), ...(ngDevMode ? [{ debugName: "computedClass" }] : /* istanbul ignore next */ []));
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: UiAlertDescription, deps: [], target: i0.ɵɵFactoryTarget.Directive });
    static ɵdir = i0.ɵɵngDeclareDirective({ minVersion: "17.1.0", version: "21.2.27", type: UiAlertDescription, isStandalone: true, selector: "[uiAlertDescription]", inputs: { userClass: { classPropertyName: "userClass", publicName: "class", isSignal: true, isRequired: false, transformFunction: null } }, host: { properties: { "class": "computedClass()" } }, ngImport: i0 });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: UiAlertDescription, decorators: [{
            type: Directive,
            args: [{
                    selector: '[uiAlertDescription]',
                    host: { '[class]': 'computedClass()' },
                }]
        }], propDecorators: { userClass: [{ type: i0.Input, args: [{ isSignal: true, alias: "class", required: false }] }] } });

class UiAspectRatio {
    ratio = input('16 / 9', ...(ngDevMode ? [{ debugName: "ratio" }] : /* istanbul ignore next */ []));
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: UiAspectRatio, deps: [], target: i0.ɵɵFactoryTarget.Component });
    static ɵcmp = i0.ɵɵngDeclareComponent({ minVersion: "17.1.0", version: "21.2.27", type: UiAspectRatio, isStandalone: true, selector: "ui-aspect-ratio", inputs: { ratio: { classPropertyName: "ratio", publicName: "ratio", isSignal: true, isRequired: false, transformFunction: null } }, ngImport: i0, template: `
    <div class="relative w-full overflow-hidden" [style.aspect-ratio]="ratio()">
      <ng-content />
    </div>
  `, isInline: true });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: UiAspectRatio, decorators: [{
            type: Component,
            args: [{
                    selector: 'ui-aspect-ratio',
                    template: `
    <div class="relative w-full overflow-hidden" [style.aspect-ratio]="ratio()">
      <ng-content />
    </div>
  `,
                }]
        }], propDecorators: { ratio: [{ type: i0.Input, args: [{ isSignal: true, alias: "ratio", required: false }] }] } });

class UiAttachment {
    name = input.required(...(ngDevMode ? [{ debugName: "name" }] : /* istanbul ignore next */ []));
    sizeBytes = input(null, ...(ngDevMode ? [{ debugName: "sizeBytes" }] : /* istanbul ignore next */ []));
    previewUrl = input('', ...(ngDevMode ? [{ debugName: "previewUrl" }] : /* istanbul ignore next */ []));
    status = input('', ...(ngDevMode ? [{ debugName: "status" }] : /* istanbul ignore next */ []));
    progress = input(null, ...(ngDevMode ? [{ debugName: "progress" }] : /* istanbul ignore next */ []));
    removable = input(false, ...(ngDevMode ? [{ debugName: "removable" }] : /* istanbul ignore next */ []));
    downloadable = input(false, ...(ngDevMode ? [{ debugName: "downloadable" }] : /* istanbul ignore next */ []));
    userClass = input('', { ...(ngDevMode ? { debugName: "userClass" } : /* istanbul ignore next */ {}), alias: 'class' });
    remove = output();
    download = output();
    extension = computed(() => {
        const parts = this.name().split('.');
        return parts.length > 1 ? parts[parts.length - 1].slice(0, 4) : 'FILE';
    }, ...(ngDevMode ? [{ debugName: "extension" }] : /* istanbul ignore next */ []));
    formattedSize = computed(() => {
        const bytes = this.sizeBytes();
        if (bytes === null || bytes < 0)
            return '';
        if (bytes < 1024)
            return `${bytes} B`;
        if (bytes < 1024 * 1024)
            return `${(bytes / 1024).toFixed(1)} KB`;
        return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
    }, ...(ngDevMode ? [{ debugName: "formattedSize" }] : /* istanbul ignore next */ []));
    containerClass = computed(() => cn('flex items-center gap-3 rounded-lg border bg-card p-2.5 text-card-foreground shadow-sm', this.userClass()), ...(ngDevMode ? [{ debugName: "containerClass" }] : /* istanbul ignore next */ []));
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: UiAttachment, deps: [], target: i0.ɵɵFactoryTarget.Component });
    static ɵcmp = i0.ɵɵngDeclareComponent({ minVersion: "17.0.0", version: "21.2.27", type: UiAttachment, isStandalone: true, selector: "ui-attachment", inputs: { name: { classPropertyName: "name", publicName: "name", isSignal: true, isRequired: true, transformFunction: null }, sizeBytes: { classPropertyName: "sizeBytes", publicName: "sizeBytes", isSignal: true, isRequired: false, transformFunction: null }, previewUrl: { classPropertyName: "previewUrl", publicName: "previewUrl", isSignal: true, isRequired: false, transformFunction: null }, status: { classPropertyName: "status", publicName: "status", isSignal: true, isRequired: false, transformFunction: null }, progress: { classPropertyName: "progress", publicName: "progress", isSignal: true, isRequired: false, transformFunction: null }, removable: { classPropertyName: "removable", publicName: "removable", isSignal: true, isRequired: false, transformFunction: null }, downloadable: { classPropertyName: "downloadable", publicName: "downloadable", isSignal: true, isRequired: false, transformFunction: null }, userClass: { classPropertyName: "userClass", publicName: "class", isSignal: true, isRequired: false, transformFunction: null } }, outputs: { remove: "remove", download: "download" }, ngImport: i0, template: `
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
  `, isInline: true });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: UiAttachment, decorators: [{
            type: Component,
            args: [{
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
                }]
        }], propDecorators: { name: [{ type: i0.Input, args: [{ isSignal: true, alias: "name", required: true }] }], sizeBytes: [{ type: i0.Input, args: [{ isSignal: true, alias: "sizeBytes", required: false }] }], previewUrl: [{ type: i0.Input, args: [{ isSignal: true, alias: "previewUrl", required: false }] }], status: [{ type: i0.Input, args: [{ isSignal: true, alias: "status", required: false }] }], progress: [{ type: i0.Input, args: [{ isSignal: true, alias: "progress", required: false }] }], removable: [{ type: i0.Input, args: [{ isSignal: true, alias: "removable", required: false }] }], downloadable: [{ type: i0.Input, args: [{ isSignal: true, alias: "downloadable", required: false }] }], userClass: [{ type: i0.Input, args: [{ isSignal: true, alias: "class", required: false }] }], remove: [{ type: i0.Output, args: ["remove"] }], download: [{ type: i0.Output, args: ["download"] }] } });

class UiAvatar {
    src = input('', ...(ngDevMode ? [{ debugName: "src" }] : /* istanbul ignore next */ []));
    alt = input('Avatar', ...(ngDevMode ? [{ debugName: "alt" }] : /* istanbul ignore next */ []));
    fallback = input('?', ...(ngDevMode ? [{ debugName: "fallback" }] : /* istanbul ignore next */ []));
    userClass = input('', { ...(ngDevMode ? { debugName: "userClass" } : /* istanbul ignore next */ {}), alias: 'class' });
    failed = signal(false, ...(ngDevMode ? [{ debugName: "failed" }] : /* istanbul ignore next */ []));
    computedClass = computed(() => cn('relative flex h-10 w-10 shrink-0 overflow-hidden rounded-full', this.userClass()), ...(ngDevMode ? [{ debugName: "computedClass" }] : /* istanbul ignore next */ []));
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: UiAvatar, deps: [], target: i0.ɵɵFactoryTarget.Component });
    static ɵcmp = i0.ɵɵngDeclareComponent({ minVersion: "17.0.0", version: "21.2.27", type: UiAvatar, isStandalone: true, selector: "ui-avatar", inputs: { src: { classPropertyName: "src", publicName: "src", isSignal: true, isRequired: false, transformFunction: null }, alt: { classPropertyName: "alt", publicName: "alt", isSignal: true, isRequired: false, transformFunction: null }, fallback: { classPropertyName: "fallback", publicName: "fallback", isSignal: true, isRequired: false, transformFunction: null }, userClass: { classPropertyName: "userClass", publicName: "class", isSignal: true, isRequired: false, transformFunction: null } }, host: { properties: { "class": "computedClass()" } }, ngImport: i0, template: `
    @if (src() && !failed()) {
      <img
        [src]="src()"
        [alt]="alt()"
        class="aspect-square h-full w-full object-cover"
        (error)="failed.set(true)"
      />
    } @else {
      <span class="flex h-full w-full items-center justify-center rounded-full bg-muted text-sm font-medium">
        {{ fallback() }}
      </span>
    }
  `, isInline: true });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: UiAvatar, decorators: [{
            type: Component,
            args: [{
                    selector: 'ui-avatar',
                    template: `
    @if (src() && !failed()) {
      <img
        [src]="src()"
        [alt]="alt()"
        class="aspect-square h-full w-full object-cover"
        (error)="failed.set(true)"
      />
    } @else {
      <span class="flex h-full w-full items-center justify-center rounded-full bg-muted text-sm font-medium">
        {{ fallback() }}
      </span>
    }
  `,
                    host: { '[class]': 'computedClass()' },
                }]
        }], propDecorators: { src: [{ type: i0.Input, args: [{ isSignal: true, alias: "src", required: false }] }], alt: [{ type: i0.Input, args: [{ isSignal: true, alias: "alt", required: false }] }], fallback: [{ type: i0.Input, args: [{ isSignal: true, alias: "fallback", required: false }] }], userClass: [{ type: i0.Input, args: [{ isSignal: true, alias: "class", required: false }] }] } });

const badgeVariants = cva('inline-flex items-center rounded-md border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2', {
    variants: {
        variant: {
            default: 'border-transparent bg-primary text-primary-foreground shadow hover:bg-primary/80',
            secondary: 'border-transparent bg-secondary text-secondary-foreground hover:bg-secondary/80',
            destructive: 'border-transparent bg-destructive text-destructive-foreground shadow hover:bg-destructive/80',
            outline: 'text-foreground',
        },
    },
    defaultVariants: {
        variant: 'default',
    },
});
class UiBadge {
    variant = input('default', ...(ngDevMode ? [{ debugName: "variant" }] : /* istanbul ignore next */ []));
    userClass = input('', { ...(ngDevMode ? { debugName: "userClass" } : /* istanbul ignore next */ {}), alias: 'class' });
    computedClass = computed(() => cn(badgeVariants({ variant: this.variant() }), this.userClass()), ...(ngDevMode ? [{ debugName: "computedClass" }] : /* istanbul ignore next */ []));
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: UiBadge, deps: [], target: i0.ɵɵFactoryTarget.Directive });
    static ɵdir = i0.ɵɵngDeclareDirective({ minVersion: "17.1.0", version: "21.2.27", type: UiBadge, isStandalone: true, selector: "[uiBadge]", inputs: { variant: { classPropertyName: "variant", publicName: "variant", isSignal: true, isRequired: false, transformFunction: null }, userClass: { classPropertyName: "userClass", publicName: "class", isSignal: true, isRequired: false, transformFunction: null } }, host: { properties: { "class": "computedClass()" } }, ngImport: i0 });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: UiBadge, decorators: [{
            type: Directive,
            args: [{
                    selector: '[uiBadge]',
                    host: {
                        '[class]': 'computedClass()',
                    },
                }]
        }], propDecorators: { variant: [{ type: i0.Input, args: [{ isSignal: true, alias: "variant", required: false }] }], userClass: [{ type: i0.Input, args: [{ isSignal: true, alias: "class", required: false }] }] } });

class UiBreadcrumb {
    userClass = input('', { ...(ngDevMode ? { debugName: "userClass" } : /* istanbul ignore next */ {}), alias: 'class' });
    c = computed(() => cn('flex flex-wrap items-center gap-1.5 break-words text-sm text-muted-foreground sm:gap-2.5', this.userClass()), ...(ngDevMode ? [{ debugName: "c" }] : /* istanbul ignore next */ []));
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: UiBreadcrumb, deps: [], target: i0.ɵɵFactoryTarget.Directive });
    static ɵdir = i0.ɵɵngDeclareDirective({ minVersion: "17.1.0", version: "21.2.27", type: UiBreadcrumb, isStandalone: true, selector: "nav[uiBreadcrumb]", inputs: { userClass: { classPropertyName: "userClass", publicName: "class", isSignal: true, isRequired: false, transformFunction: null } }, host: { attributes: { "aria-label": "breadcrumb" }, properties: { "class": "c()" } }, ngImport: i0 });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: UiBreadcrumb, decorators: [{
            type: Directive,
            args: [{ selector: 'nav[uiBreadcrumb]', host: { 'aria-label': 'breadcrumb', '[class]': 'c()' } }]
        }], propDecorators: { userClass: [{ type: i0.Input, args: [{ isSignal: true, alias: "class", required: false }] }] } });
class UiBreadcrumbList {
    userClass = input('', { ...(ngDevMode ? { debugName: "userClass" } : /* istanbul ignore next */ {}), alias: 'class' });
    c = computed(() => cn('flex flex-wrap items-center gap-1.5 sm:gap-2.5', this.userClass()), ...(ngDevMode ? [{ debugName: "c" }] : /* istanbul ignore next */ []));
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: UiBreadcrumbList, deps: [], target: i0.ɵɵFactoryTarget.Directive });
    static ɵdir = i0.ɵɵngDeclareDirective({ minVersion: "17.1.0", version: "21.2.27", type: UiBreadcrumbList, isStandalone: true, selector: "ol[uiBreadcrumbList]", inputs: { userClass: { classPropertyName: "userClass", publicName: "class", isSignal: true, isRequired: false, transformFunction: null } }, host: { properties: { "class": "c()" } }, ngImport: i0 });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: UiBreadcrumbList, decorators: [{
            type: Directive,
            args: [{ selector: 'ol[uiBreadcrumbList]', host: { '[class]': 'c()' } }]
        }], propDecorators: { userClass: [{ type: i0.Input, args: [{ isSignal: true, alias: "class", required: false }] }] } });
class UiBreadcrumbItem {
    userClass = input('', { ...(ngDevMode ? { debugName: "userClass" } : /* istanbul ignore next */ {}), alias: 'class' });
    c = computed(() => cn('inline-flex items-center gap-1.5', this.userClass()), ...(ngDevMode ? [{ debugName: "c" }] : /* istanbul ignore next */ []));
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: UiBreadcrumbItem, deps: [], target: i0.ɵɵFactoryTarget.Directive });
    static ɵdir = i0.ɵɵngDeclareDirective({ minVersion: "17.1.0", version: "21.2.27", type: UiBreadcrumbItem, isStandalone: true, selector: "li[uiBreadcrumbItem]", inputs: { userClass: { classPropertyName: "userClass", publicName: "class", isSignal: true, isRequired: false, transformFunction: null } }, host: { properties: { "class": "c()" } }, ngImport: i0 });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: UiBreadcrumbItem, decorators: [{
            type: Directive,
            args: [{ selector: 'li[uiBreadcrumbItem]', host: { '[class]': 'c()' } }]
        }], propDecorators: { userClass: [{ type: i0.Input, args: [{ isSignal: true, alias: "class", required: false }] }] } });
class UiBreadcrumbLink {
    userClass = input('', { ...(ngDevMode ? { debugName: "userClass" } : /* istanbul ignore next */ {}), alias: 'class' });
    c = computed(() => cn('transition-colors hover:text-foreground', this.userClass()), ...(ngDevMode ? [{ debugName: "c" }] : /* istanbul ignore next */ []));
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: UiBreadcrumbLink, deps: [], target: i0.ɵɵFactoryTarget.Directive });
    static ɵdir = i0.ɵɵngDeclareDirective({ minVersion: "17.1.0", version: "21.2.27", type: UiBreadcrumbLink, isStandalone: true, selector: "a[uiBreadcrumbLink]", inputs: { userClass: { classPropertyName: "userClass", publicName: "class", isSignal: true, isRequired: false, transformFunction: null } }, host: { properties: { "class": "c()" } }, ngImport: i0 });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: UiBreadcrumbLink, decorators: [{
            type: Directive,
            args: [{ selector: 'a[uiBreadcrumbLink]', host: { '[class]': 'c()' } }]
        }], propDecorators: { userClass: [{ type: i0.Input, args: [{ isSignal: true, alias: "class", required: false }] }] } });

class UiBubble {
    variant = input('default', ...(ngDevMode ? [{ debugName: "variant" }] : /* istanbul ignore next */ []));
    userClass = input('', { ...(ngDevMode ? { debugName: "userClass" } : /* istanbul ignore next */ {}), alias: 'class' });
    computedClass = computed(() => cn('inline-block rounded-2xl px-4 py-2 text-sm', this.variant() === 'default' ? 'bg-primary text-primary-foreground' : 'bg-muted text-foreground', this.userClass()), ...(ngDevMode ? [{ debugName: "computedClass" }] : /* istanbul ignore next */ []));
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: UiBubble, deps: [], target: i0.ɵɵFactoryTarget.Directive });
    static ɵdir = i0.ɵɵngDeclareDirective({ minVersion: "17.1.0", version: "21.2.27", type: UiBubble, isStandalone: true, selector: "[uiBubble]", inputs: { variant: { classPropertyName: "variant", publicName: "variant", isSignal: true, isRequired: false, transformFunction: null }, userClass: { classPropertyName: "userClass", publicName: "class", isSignal: true, isRequired: false, transformFunction: null } }, host: { properties: { "class": "computedClass()" } }, ngImport: i0 });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: UiBubble, decorators: [{
            type: Directive,
            args: [{
                    selector: '[uiBubble]',
                    host: { '[class]': 'computedClass()' },
                }]
        }], propDecorators: { variant: [{ type: i0.Input, args: [{ isSignal: true, alias: "variant", required: false }] }], userClass: [{ type: i0.Input, args: [{ isSignal: true, alias: "class", required: false }] }] } });

class UiButtonGroup {
    orientation = input('horizontal', ...(ngDevMode ? [{ debugName: "orientation" }] : /* istanbul ignore next */ []));
    userClass = input('', { ...(ngDevMode ? { debugName: "userClass" } : /* istanbul ignore next */ {}), alias: 'class' });
    c = computed(() => cn('inline-flex w-fit items-stretch [&>*:not(:first-child):not(:last-child)]:rounded-none', this.orientation() === 'horizontal'
        ? 'flex-row [&>*:first-child]:rounded-r-none [&>*:last-child]:rounded-l-none [&>*:not(:first-child)]:-ml-px'
        : 'flex-col [&>*:first-child]:rounded-b-none [&>*:last-child]:rounded-t-none [&>*:not(:first-child)]:-mt-px', this.userClass()), ...(ngDevMode ? [{ debugName: "c" }] : /* istanbul ignore next */ []));
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: UiButtonGroup, deps: [], target: i0.ɵɵFactoryTarget.Directive });
    static ɵdir = i0.ɵɵngDeclareDirective({ minVersion: "17.1.0", version: "21.2.27", type: UiButtonGroup, isStandalone: true, selector: "[uiButtonGroup]", inputs: { orientation: { classPropertyName: "orientation", publicName: "orientation", isSignal: true, isRequired: false, transformFunction: null }, userClass: { classPropertyName: "userClass", publicName: "class", isSignal: true, isRequired: false, transformFunction: null } }, host: { attributes: { "role": "group" }, properties: { "class": "c()" } }, ngImport: i0 });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: UiButtonGroup, decorators: [{
            type: Directive,
            args: [{ selector: '[uiButtonGroup]', host: { role: 'group', '[class]': 'c()' } }]
        }], propDecorators: { orientation: [{ type: i0.Input, args: [{ isSignal: true, alias: "orientation", required: false }] }], userClass: [{ type: i0.Input, args: [{ isSignal: true, alias: "class", required: false }] }] } });

const buttonVariants = cva('inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 cursor-pointer [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0', {
    variants: {
        variant: {
            default: 'bg-primary text-primary-foreground shadow hover:bg-primary/90',
            destructive: 'bg-destructive text-destructive-foreground shadow-sm hover:bg-destructive/90',
            outline: 'border border-input bg-background shadow-sm hover:bg-accent hover:text-accent-foreground',
            secondary: 'bg-secondary text-secondary-foreground shadow-sm hover:bg-secondary/80',
            ghost: 'hover:bg-accent hover:text-accent-foreground',
            link: 'text-primary underline-offset-4 hover:underline',
        },
        size: {
            default: 'h-9 px-4 py-2',
            sm: 'h-8 rounded-md px-3 text-xs',
            lg: 'h-10 rounded-md px-8',
            icon: 'h-9 w-9',
        },
    },
    defaultVariants: {
        variant: 'default',
        size: 'default',
    },
});
class UiButton {
    variant = input('default', ...(ngDevMode ? [{ debugName: "variant" }] : /* istanbul ignore next */ []));
    size = input('default', ...(ngDevMode ? [{ debugName: "size" }] : /* istanbul ignore next */ []));
    userClass = input('', { ...(ngDevMode ? { debugName: "userClass" } : /* istanbul ignore next */ {}), alias: 'class' });
    computedClass = computed(() => cn(buttonVariants({ variant: this.variant(), size: this.size() }), this.userClass()), ...(ngDevMode ? [{ debugName: "computedClass" }] : /* istanbul ignore next */ []));
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: UiButton, deps: [], target: i0.ɵɵFactoryTarget.Directive });
    static ɵdir = i0.ɵɵngDeclareDirective({ minVersion: "17.1.0", version: "21.2.27", type: UiButton, isStandalone: true, selector: "button[uiButton], a[uiButton]", inputs: { variant: { classPropertyName: "variant", publicName: "variant", isSignal: true, isRequired: false, transformFunction: null }, size: { classPropertyName: "size", publicName: "size", isSignal: true, isRequired: false, transformFunction: null }, userClass: { classPropertyName: "userClass", publicName: "class", isSignal: true, isRequired: false, transformFunction: null } }, host: { properties: { "class": "computedClass()" } }, ngImport: i0 });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: UiButton, decorators: [{
            type: Directive,
            args: [{
                    selector: 'button[uiButton], a[uiButton]',
                    host: {
                        '[class]': 'computedClass()',
                    },
                }]
        }], propDecorators: { variant: [{ type: i0.Input, args: [{ isSignal: true, alias: "variant", required: false }] }], size: [{ type: i0.Input, args: [{ isSignal: true, alias: "size", required: false }] }], userClass: [{ type: i0.Input, args: [{ isSignal: true, alias: "class", required: false }] }] } });

class UiCalendar {
    monthLabel = input('December 2026', ...(ngDevMode ? [{ debugName: "monthLabel" }] : /* istanbul ignore next */ []));
    totalDays = input(31, ...(ngDevMode ? [{ debugName: "totalDays" }] : /* istanbul ignore next */ []));
    selectedDay = model(17, ...(ngDevMode ? [{ debugName: "selectedDay" }] : /* istanbul ignore next */ []));
    userClass = input('', { ...(ngDevMode ? { debugName: "userClass" } : /* istanbul ignore next */ {}), alias: 'class' });
    days = computed(() => Array.from({ length: this.totalDays() }, (_, i) => i + 1), ...(ngDevMode ? [{ debugName: "days" }] : /* istanbul ignore next */ []));
    containerClass = computed(() => cn('rounded-md border p-3 w-fit bg-background', this.userClass()), ...(ngDevMode ? [{ debugName: "containerClass" }] : /* istanbul ignore next */ []));
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: UiCalendar, deps: [], target: i0.ɵɵFactoryTarget.Component });
    static ɵcmp = i0.ɵɵngDeclareComponent({ minVersion: "17.0.0", version: "21.2.27", type: UiCalendar, isStandalone: true, selector: "ui-calendar", inputs: { monthLabel: { classPropertyName: "monthLabel", publicName: "monthLabel", isSignal: true, isRequired: false, transformFunction: null }, totalDays: { classPropertyName: "totalDays", publicName: "totalDays", isSignal: true, isRequired: false, transformFunction: null }, selectedDay: { classPropertyName: "selectedDay", publicName: "selectedDay", isSignal: true, isRequired: false, transformFunction: null }, userClass: { classPropertyName: "userClass", publicName: "class", isSignal: true, isRequired: false, transformFunction: null } }, outputs: { selectedDay: "selectedDayChange" }, ngImport: i0, template: `
    <div [class]="containerClass()">
      <div class="text-sm font-medium text-center mb-2">{{ monthLabel() }}</div>
      <div class="grid grid-cols-7 gap-1 text-center text-xs text-muted-foreground mb-1">
        <span>Su</span><span>Mo</span><span>Tu</span><span>We</span><span>Th</span><span>Fr</span><span>Sa</span>
      </div>
      <div class="grid grid-cols-7 gap-1">
        @for (day of days(); track day) {
          <button
            type="button"
            class="h-8 w-8 rounded-md text-xs transition-colors hover:bg-accent hover:text-accent-foreground cursor-pointer"
            [class.bg-primary]="selectedDay() === day"
            [class.text-primary-foreground]="selectedDay() === day"
            (click)="selectedDay.set(day)"
          >
            {{ day }}
          </button>
        }
      </div>
    </div>
  `, isInline: true });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: UiCalendar, decorators: [{
            type: Component,
            args: [{
                    selector: 'ui-calendar',
                    template: `
    <div [class]="containerClass()">
      <div class="text-sm font-medium text-center mb-2">{{ monthLabel() }}</div>
      <div class="grid grid-cols-7 gap-1 text-center text-xs text-muted-foreground mb-1">
        <span>Su</span><span>Mo</span><span>Tu</span><span>We</span><span>Th</span><span>Fr</span><span>Sa</span>
      </div>
      <div class="grid grid-cols-7 gap-1">
        @for (day of days(); track day) {
          <button
            type="button"
            class="h-8 w-8 rounded-md text-xs transition-colors hover:bg-accent hover:text-accent-foreground cursor-pointer"
            [class.bg-primary]="selectedDay() === day"
            [class.text-primary-foreground]="selectedDay() === day"
            (click)="selectedDay.set(day)"
          >
            {{ day }}
          </button>
        }
      </div>
    </div>
  `,
                }]
        }], propDecorators: { monthLabel: [{ type: i0.Input, args: [{ isSignal: true, alias: "monthLabel", required: false }] }], totalDays: [{ type: i0.Input, args: [{ isSignal: true, alias: "totalDays", required: false }] }], selectedDay: [{ type: i0.Input, args: [{ isSignal: true, alias: "selectedDay", required: false }] }, { type: i0.Output, args: ["selectedDayChange"] }], userClass: [{ type: i0.Input, args: [{ isSignal: true, alias: "class", required: false }] }] } });

class UiCard {
    userClass = input('', { ...(ngDevMode ? { debugName: "userClass" } : /* istanbul ignore next */ {}), alias: 'class' });
    computedClass = computed(() => cn('rounded-xl border bg-card text-card-foreground shadow', this.userClass()), ...(ngDevMode ? [{ debugName: "computedClass" }] : /* istanbul ignore next */ []));
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: UiCard, deps: [], target: i0.ɵɵFactoryTarget.Directive });
    static ɵdir = i0.ɵɵngDeclareDirective({ minVersion: "17.1.0", version: "21.2.27", type: UiCard, isStandalone: true, selector: "[uiCard]", inputs: { userClass: { classPropertyName: "userClass", publicName: "class", isSignal: true, isRequired: false, transformFunction: null } }, host: { properties: { "class": "computedClass()" } }, ngImport: i0 });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: UiCard, decorators: [{
            type: Directive,
            args: [{
                    selector: '[uiCard]',
                    host: { '[class]': 'computedClass()' },
                }]
        }], propDecorators: { userClass: [{ type: i0.Input, args: [{ isSignal: true, alias: "class", required: false }] }] } });
class UiCardHeader {
    userClass = input('', { ...(ngDevMode ? { debugName: "userClass" } : /* istanbul ignore next */ {}), alias: 'class' });
    computedClass = computed(() => cn('flex flex-col space-y-1.5 p-6', this.userClass()), ...(ngDevMode ? [{ debugName: "computedClass" }] : /* istanbul ignore next */ []));
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: UiCardHeader, deps: [], target: i0.ɵɵFactoryTarget.Directive });
    static ɵdir = i0.ɵɵngDeclareDirective({ minVersion: "17.1.0", version: "21.2.27", type: UiCardHeader, isStandalone: true, selector: "[uiCardHeader]", inputs: { userClass: { classPropertyName: "userClass", publicName: "class", isSignal: true, isRequired: false, transformFunction: null } }, host: { properties: { "class": "computedClass()" } }, ngImport: i0 });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: UiCardHeader, decorators: [{
            type: Directive,
            args: [{
                    selector: '[uiCardHeader]',
                    host: { '[class]': 'computedClass()' },
                }]
        }], propDecorators: { userClass: [{ type: i0.Input, args: [{ isSignal: true, alias: "class", required: false }] }] } });
class UiCardTitle {
    userClass = input('', { ...(ngDevMode ? { debugName: "userClass" } : /* istanbul ignore next */ {}), alias: 'class' });
    computedClass = computed(() => cn('font-semibold leading-none tracking-tight', this.userClass()), ...(ngDevMode ? [{ debugName: "computedClass" }] : /* istanbul ignore next */ []));
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: UiCardTitle, deps: [], target: i0.ɵɵFactoryTarget.Directive });
    static ɵdir = i0.ɵɵngDeclareDirective({ minVersion: "17.1.0", version: "21.2.27", type: UiCardTitle, isStandalone: true, selector: "[uiCardTitle]", inputs: { userClass: { classPropertyName: "userClass", publicName: "class", isSignal: true, isRequired: false, transformFunction: null } }, host: { properties: { "class": "computedClass()" } }, ngImport: i0 });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: UiCardTitle, decorators: [{
            type: Directive,
            args: [{
                    selector: '[uiCardTitle]',
                    host: { '[class]': 'computedClass()' },
                }]
        }], propDecorators: { userClass: [{ type: i0.Input, args: [{ isSignal: true, alias: "class", required: false }] }] } });
class UiCardDescription {
    userClass = input('', { ...(ngDevMode ? { debugName: "userClass" } : /* istanbul ignore next */ {}), alias: 'class' });
    computedClass = computed(() => cn('text-sm text-muted-foreground', this.userClass()), ...(ngDevMode ? [{ debugName: "computedClass" }] : /* istanbul ignore next */ []));
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: UiCardDescription, deps: [], target: i0.ɵɵFactoryTarget.Directive });
    static ɵdir = i0.ɵɵngDeclareDirective({ minVersion: "17.1.0", version: "21.2.27", type: UiCardDescription, isStandalone: true, selector: "[uiCardDescription]", inputs: { userClass: { classPropertyName: "userClass", publicName: "class", isSignal: true, isRequired: false, transformFunction: null } }, host: { properties: { "class": "computedClass()" } }, ngImport: i0 });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: UiCardDescription, decorators: [{
            type: Directive,
            args: [{
                    selector: '[uiCardDescription]',
                    host: { '[class]': 'computedClass()' },
                }]
        }], propDecorators: { userClass: [{ type: i0.Input, args: [{ isSignal: true, alias: "class", required: false }] }] } });
class UiCardContent {
    userClass = input('', { ...(ngDevMode ? { debugName: "userClass" } : /* istanbul ignore next */ {}), alias: 'class' });
    computedClass = computed(() => cn('p-6 pt-0', this.userClass()), ...(ngDevMode ? [{ debugName: "computedClass" }] : /* istanbul ignore next */ []));
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: UiCardContent, deps: [], target: i0.ɵɵFactoryTarget.Directive });
    static ɵdir = i0.ɵɵngDeclareDirective({ minVersion: "17.1.0", version: "21.2.27", type: UiCardContent, isStandalone: true, selector: "[uiCardContent]", inputs: { userClass: { classPropertyName: "userClass", publicName: "class", isSignal: true, isRequired: false, transformFunction: null } }, host: { properties: { "class": "computedClass()" } }, ngImport: i0 });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: UiCardContent, decorators: [{
            type: Directive,
            args: [{
                    selector: '[uiCardContent]',
                    host: { '[class]': 'computedClass()' },
                }]
        }], propDecorators: { userClass: [{ type: i0.Input, args: [{ isSignal: true, alias: "class", required: false }] }] } });
class UiCardFooter {
    userClass = input('', { ...(ngDevMode ? { debugName: "userClass" } : /* istanbul ignore next */ {}), alias: 'class' });
    computedClass = computed(() => cn('flex items-center p-6 pt-0', this.userClass()), ...(ngDevMode ? [{ debugName: "computedClass" }] : /* istanbul ignore next */ []));
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: UiCardFooter, deps: [], target: i0.ɵɵFactoryTarget.Directive });
    static ɵdir = i0.ɵɵngDeclareDirective({ minVersion: "17.1.0", version: "21.2.27", type: UiCardFooter, isStandalone: true, selector: "[uiCardFooter]", inputs: { userClass: { classPropertyName: "userClass", publicName: "class", isSignal: true, isRequired: false, transformFunction: null } }, host: { properties: { "class": "computedClass()" } }, ngImport: i0 });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: UiCardFooter, decorators: [{
            type: Directive,
            args: [{
                    selector: '[uiCardFooter]',
                    host: { '[class]': 'computedClass()' },
                }]
        }], propDecorators: { userClass: [{ type: i0.Input, args: [{ isSignal: true, alias: "class", required: false }] }] } });

class UiCarousel {
    total = input(3, ...(ngDevMode ? [{ debugName: "total" }] : /* istanbul ignore next */ []));
    currentIndex = signal(0, ...(ngDevMode ? [{ debugName: "currentIndex" }] : /* istanbul ignore next */ []));
    prev() {
        this.currentIndex.update((i) => (i > 0 ? i - 1 : this.total() - 1));
    }
    next() {
        this.currentIndex.update((i) => (i + 1) % this.total());
    }
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: UiCarousel, deps: [], target: i0.ɵɵFactoryTarget.Component });
    static ɵcmp = i0.ɵɵngDeclareComponent({ minVersion: "17.1.0", version: "21.2.27", type: UiCarousel, isStandalone: true, selector: "ui-carousel", inputs: { total: { classPropertyName: "total", publicName: "total", isSignal: true, isRequired: false, transformFunction: null } }, ngImport: i0, template: `
    <div class="relative flex items-center gap-2">
      <button type="button" class="h-8 w-8 rounded-full border bg-background flex items-center justify-center hover:bg-accent cursor-pointer" (click)="prev()" aria-label="Previous slide">‹</button>
      <div class="flex-1 overflow-hidden">
        <ng-content />
      </div>
      <button type="button" class="h-8 w-8 rounded-full border bg-background flex items-center justify-center hover:bg-accent cursor-pointer" (click)="next()" aria-label="Next slide">›</button>
    </div>
  `, isInline: true });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: UiCarousel, decorators: [{
            type: Component,
            args: [{
                    selector: 'ui-carousel',
                    template: `
    <div class="relative flex items-center gap-2">
      <button type="button" class="h-8 w-8 rounded-full border bg-background flex items-center justify-center hover:bg-accent cursor-pointer" (click)="prev()" aria-label="Previous slide">‹</button>
      <div class="flex-1 overflow-hidden">
        <ng-content />
      </div>
      <button type="button" class="h-8 w-8 rounded-full border bg-background flex items-center justify-center hover:bg-accent cursor-pointer" (click)="next()" aria-label="Next slide">›</button>
    </div>
  `,
                }]
        }], propDecorators: { total: [{ type: i0.Input, args: [{ isSignal: true, alias: "total", required: false }] }] } });

const DEFAULT_COLORS = [
    'var(--chart-1, hsl(221.2 83.2% 53.3%))',
    'var(--chart-2, hsl(160 60% 45%))',
    'var(--chart-3, hsl(30 80% 55%))',
    'var(--chart-4, hsl(280 65% 60%))',
    'var(--chart-5, hsl(340 75% 55%))',
];
class UiChart {
    data = input.required(...(ngDevMode ? [{ debugName: "data" }] : /* istanbul ignore next */ []));
    type = input('bar', ...(ngDevMode ? [{ debugName: "type" }] : /* istanbul ignore next */ []));
    title = input('', ...(ngDevMode ? [{ debugName: "title" }] : /* istanbul ignore next */ []));
    showLegend = input(true, ...(ngDevMode ? [{ debugName: "showLegend" }] : /* istanbul ignore next */ []));
    userClass = input('', { ...(ngDevMode ? { debugName: "userClass" } : /* istanbul ignore next */ {}), alias: 'class' });
    hovered = signal(null, ...(ngDevMode ? [{ debugName: "hovered" }] : /* istanbul ignore next */ []));
    primaryColor = computed(() => this.data()[0]?.color ?? DEFAULT_COLORS[0], ...(ngDevMode ? [{ debugName: "primaryColor" }] : /* istanbul ignore next */ []));
    containerClass = computed(() => cn('w-full rounded-xl border bg-card p-4 text-card-foreground shadow-sm', this.userClass()), ...(ngDevMode ? [{ debugName: "containerClass" }] : /* istanbul ignore next */ []));
    bars = computed(() => {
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
    }, ...(ngDevMode ? [{ debugName: "bars" }] : /* istanbul ignore next */ []));
    linePoints = computed(() => {
        const items = this.data();
        const max = Math.max(1, ...items.map((d) => d.value));
        const step = items.length > 1 ? 360 / (items.length - 1) : 0;
        return items.map((d, i) => ({
            label: d.label,
            x: 20 + i * step,
            y: 175 - (d.value / max) * 150,
            raw: d,
        }));
    }, ...(ngDevMode ? [{ debugName: "linePoints" }] : /* istanbul ignore next */ []));
    linePath = computed(() => {
        const pts = this.linePoints();
        if (!pts.length)
            return '';
        return pts.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x} ${p.y}`).join(' ');
    }, ...(ngDevMode ? [{ debugName: "linePath" }] : /* istanbul ignore next */ []));
    areaPath = computed(() => {
        const pts = this.linePoints();
        if (!pts.length)
            return '';
        const line = this.linePath();
        return `${line} L ${pts[pts.length - 1].x} 175 L ${pts[0].x} 175 Z`;
    }, ...(ngDevMode ? [{ debugName: "areaPath" }] : /* istanbul ignore next */ []));
    donutSegments = computed(() => {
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
    }, ...(ngDevMode ? [{ debugName: "donutSegments" }] : /* istanbul ignore next */ []));
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: UiChart, deps: [], target: i0.ɵɵFactoryTarget.Component });
    static ɵcmp = i0.ɵɵngDeclareComponent({ minVersion: "17.0.0", version: "21.2.27", type: UiChart, isStandalone: true, selector: "ui-chart", inputs: { data: { classPropertyName: "data", publicName: "data", isSignal: true, isRequired: true, transformFunction: null }, type: { classPropertyName: "type", publicName: "type", isSignal: true, isRequired: false, transformFunction: null }, title: { classPropertyName: "title", publicName: "title", isSignal: true, isRequired: false, transformFunction: null }, showLegend: { classPropertyName: "showLegend", publicName: "showLegend", isSignal: true, isRequired: false, transformFunction: null }, userClass: { classPropertyName: "userClass", publicName: "class", isSignal: true, isRequired: false, transformFunction: null } }, ngImport: i0, template: `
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
  `, isInline: true });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: UiChart, decorators: [{
            type: Component,
            args: [{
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
                }]
        }], propDecorators: { data: [{ type: i0.Input, args: [{ isSignal: true, alias: "data", required: true }] }], type: [{ type: i0.Input, args: [{ isSignal: true, alias: "type", required: false }] }], title: [{ type: i0.Input, args: [{ isSignal: true, alias: "title", required: false }] }], showLegend: [{ type: i0.Input, args: [{ isSignal: true, alias: "showLegend", required: false }] }], userClass: [{ type: i0.Input, args: [{ isSignal: true, alias: "class", required: false }] }] } });

class UiCheckbox {
    checked = model(false, ...(ngDevMode ? [{ debugName: "checked" }] : /* istanbul ignore next */ []));
    disabled = input(false, ...(ngDevMode ? [{ debugName: "disabled" }] : /* istanbul ignore next */ []));
    userClass = input('', { ...(ngDevMode ? { debugName: "userClass" } : /* istanbul ignore next */ {}), alias: 'class' });
    formDisabled = signal(false, ...(ngDevMode ? [{ debugName: "formDisabled" }] : /* istanbul ignore next */ []));
    isDisabled = computed(() => this.disabled() || this.formDisabled(), ...(ngDevMode ? [{ debugName: "isDisabled" }] : /* istanbul ignore next */ []));
    onChange = () => { };
    onTouched = () => { };
    computedClass = computed(() => cn('peer h-4 w-4 shrink-0 rounded-sm border border-primary shadow flex items-center justify-center focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50 cursor-pointer', this.checked() ? 'bg-primary text-primary-foreground' : 'bg-transparent', this.userClass()), ...(ngDevMode ? [{ debugName: "computedClass" }] : /* istanbul ignore next */ []));
    toggle() {
        if (this.isDisabled())
            return;
        const next = !this.checked();
        this.checked.set(next);
        this.onChange(next);
        this.onTouched();
    }
    writeValue(val) {
        this.checked.set(Boolean(val));
    }
    registerOnChange(fn) {
        this.onChange = fn;
    }
    registerOnTouched(fn) {
        this.onTouched = fn;
    }
    setDisabledState(isDisabled) {
        this.formDisabled.set(isDisabled);
    }
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: UiCheckbox, deps: [], target: i0.ɵɵFactoryTarget.Component });
    static ɵcmp = i0.ɵɵngDeclareComponent({ minVersion: "17.0.0", version: "21.2.27", type: UiCheckbox, isStandalone: true, selector: "ui-checkbox", inputs: { checked: { classPropertyName: "checked", publicName: "checked", isSignal: true, isRequired: false, transformFunction: null }, disabled: { classPropertyName: "disabled", publicName: "disabled", isSignal: true, isRequired: false, transformFunction: null }, userClass: { classPropertyName: "userClass", publicName: "class", isSignal: true, isRequired: false, transformFunction: null } }, outputs: { checked: "checkedChange" }, providers: [
            {
                provide: NG_VALUE_ACCESSOR,
                useExisting: forwardRef(() => UiCheckbox),
                multi: true,
            },
        ], ngImport: i0, template: `
    <button
      type="button"
      role="checkbox"
      [attr.aria-checked]="checked()"
      [disabled]="isDisabled()"
      [class]="computedClass()"
      (click)="toggle()"
      (blur)="onTouched()"
    >
      @if (checked()) {
        <svg class="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3">
          <polyline points="20 6 9 17 4 12"></polyline>
        </svg>
      }
    </button>
  `, isInline: true });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: UiCheckbox, decorators: [{
            type: Component,
            args: [{
                    selector: 'ui-checkbox',
                    providers: [
                        {
                            provide: NG_VALUE_ACCESSOR,
                            useExisting: forwardRef(() => UiCheckbox),
                            multi: true,
                        },
                    ],
                    template: `
    <button
      type="button"
      role="checkbox"
      [attr.aria-checked]="checked()"
      [disabled]="isDisabled()"
      [class]="computedClass()"
      (click)="toggle()"
      (blur)="onTouched()"
    >
      @if (checked()) {
        <svg class="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3">
          <polyline points="20 6 9 17 4 12"></polyline>
        </svg>
      }
    </button>
  `,
                }]
        }], propDecorators: { checked: [{ type: i0.Input, args: [{ isSignal: true, alias: "checked", required: false }] }, { type: i0.Output, args: ["checkedChange"] }], disabled: [{ type: i0.Input, args: [{ isSignal: true, alias: "disabled", required: false }] }], userClass: [{ type: i0.Input, args: [{ isSignal: true, alias: "class", required: false }] }] } });

class UiCodeBlock {
    code = input.required(...(ngDevMode ? [{ debugName: "code" }] : /* istanbul ignore next */ []));
    title = input('', ...(ngDevMode ? [{ debugName: "title" }] : /* istanbul ignore next */ []));
    userClass = input('', { ...(ngDevMode ? { debugName: "userClass" } : /* istanbul ignore next */ {}), alias: 'class' });
    copied = signal(false, ...(ngDevMode ? [{ debugName: "copied" }] : /* istanbul ignore next */ []));
    wrapperClass = computed(() => cn('overflow-hidden rounded-lg border bg-card text-card-foreground', this.userClass()), ...(ngDevMode ? [{ debugName: "wrapperClass" }] : /* istanbul ignore next */ []));
    copy() {
        navigator.clipboard?.writeText(this.code());
        this.copied.set(true);
        setTimeout(() => this.copied.set(false), 1500);
    }
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: UiCodeBlock, deps: [], target: i0.ɵɵFactoryTarget.Component });
    static ɵcmp = i0.ɵɵngDeclareComponent({ minVersion: "17.0.0", version: "21.2.27", type: UiCodeBlock, isStandalone: true, selector: "ui-code-block", inputs: { code: { classPropertyName: "code", publicName: "code", isSignal: true, isRequired: true, transformFunction: null }, title: { classPropertyName: "title", publicName: "title", isSignal: true, isRequired: false, transformFunction: null }, userClass: { classPropertyName: "userClass", publicName: "class", isSignal: true, isRequired: false, transformFunction: null } }, ngImport: i0, template: `
    <div [class]="wrapperClass()">
      @if (title()) {
        <div class="flex items-center justify-between border-b bg-muted/50 px-3 py-1.5 text-xs text-muted-foreground">
          <span>{{ title() }}</span>
          <button type="button" class="hover:text-foreground cursor-pointer" (click)="copy()">
            {{ copied() ? 'Copied' : 'Copy' }}
          </button>
        </div>
      }
      <pre class="overflow-x-auto p-3 text-xs leading-relaxed"><code>{{ code() }}</code></pre>
    </div>
  `, isInline: true });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: UiCodeBlock, decorators: [{
            type: Component,
            args: [{
                    selector: 'ui-code-block',
                    template: `
    <div [class]="wrapperClass()">
      @if (title()) {
        <div class="flex items-center justify-between border-b bg-muted/50 px-3 py-1.5 text-xs text-muted-foreground">
          <span>{{ title() }}</span>
          <button type="button" class="hover:text-foreground cursor-pointer" (click)="copy()">
            {{ copied() ? 'Copied' : 'Copy' }}
          </button>
        </div>
      }
      <pre class="overflow-x-auto p-3 text-xs leading-relaxed"><code>{{ code() }}</code></pre>
    </div>
  `,
                }]
        }], propDecorators: { code: [{ type: i0.Input, args: [{ isSignal: true, alias: "code", required: true }] }], title: [{ type: i0.Input, args: [{ isSignal: true, alias: "title", required: false }] }], userClass: [{ type: i0.Input, args: [{ isSignal: true, alias: "class", required: false }] }] } });

class UiCollapsible {
    open = model(false, ...(ngDevMode ? [{ debugName: "open" }] : /* istanbul ignore next */ []));
    disabled = input(false, ...(ngDevMode ? [{ debugName: "disabled" }] : /* istanbul ignore next */ []));
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: UiCollapsible, deps: [], target: i0.ɵɵFactoryTarget.Component });
    static ɵcmp = i0.ɵɵngDeclareComponent({ minVersion: "17.0.0", version: "21.2.27", type: UiCollapsible, isStandalone: true, selector: "ui-collapsible", inputs: { open: { classPropertyName: "open", publicName: "open", isSignal: true, isRequired: false, transformFunction: null }, disabled: { classPropertyName: "disabled", publicName: "disabled", isSignal: true, isRequired: false, transformFunction: null } }, outputs: { open: "openChange" }, ngImport: i0, template: `
    <div class="space-y-2">
      <div (click)="open.update(v => !v)" class="cursor-pointer">
        <ng-content select="[collapsibleTrigger]" />
      </div>
      @if (open()) {
        <div>
          <ng-content />
        </div>
      }
    </div>
  `, isInline: true });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: UiCollapsible, decorators: [{
            type: Component,
            args: [{
                    selector: 'ui-collapsible',
                    template: `
    <div class="space-y-2">
      <div (click)="open.update(v => !v)" class="cursor-pointer">
        <ng-content select="[collapsibleTrigger]" />
      </div>
      @if (open()) {
        <div>
          <ng-content />
        </div>
      }
    </div>
  `,
                }]
        }], propDecorators: { open: [{ type: i0.Input, args: [{ isSignal: true, alias: "open", required: false }] }, { type: i0.Output, args: ["openChange"] }], disabled: [{ type: i0.Input, args: [{ isSignal: true, alias: "disabled", required: false }] }] } });

class UiCombobox {
    el = inject((ElementRef));
    options = input.required(...(ngDevMode ? [{ debugName: "options" }] : /* istanbul ignore next */ []));
    value = model('', ...(ngDevMode ? [{ debugName: "value" }] : /* istanbul ignore next */ []));
    placeholder = input('Search...', ...(ngDevMode ? [{ debugName: "placeholder" }] : /* istanbul ignore next */ []));
    emptyText = input('No results found.', ...(ngDevMode ? [{ debugName: "emptyText" }] : /* istanbul ignore next */ []));
    disabled = input(false, ...(ngDevMode ? [{ debugName: "disabled" }] : /* istanbul ignore next */ []));
    userClass = input('', { ...(ngDevMode ? { debugName: "userClass" } : /* istanbul ignore next */ {}), alias: 'class' });
    formDisabled = signal(false, ...(ngDevMode ? [{ debugName: "formDisabled" }] : /* istanbul ignore next */ []));
    isDisabled = computed(() => this.disabled() || this.formDisabled(), ...(ngDevMode ? [{ debugName: "isDisabled" }] : /* istanbul ignore next */ []));
    open = signal(false, ...(ngDevMode ? [{ debugName: "open" }] : /* istanbul ignore next */ []));
    query = signal('', ...(ngDevMode ? [{ debugName: "query" }] : /* istanbul ignore next */ []));
    onChange = () => { };
    onTouched = () => { };
    filtered = computed(() => {
        const q = this.query().toLowerCase();
        return this.options().filter((o) => o.label.toLowerCase().includes(q));
    }, ...(ngDevMode ? [{ debugName: "filtered" }] : /* istanbul ignore next */ []));
    listClass = computed(() => cn('ui-animate-zoom absolute z-50 mt-1 max-h-60 w-full overflow-auto rounded-md border bg-popover p-1 text-popover-foreground shadow-md', this.userClass()), ...(ngDevMode ? [{ debugName: "listClass" }] : /* istanbul ignore next */ []));
    onSearch(e) {
        this.query.set(e.target.value);
        this.open.set(true);
    }
    select(opt) {
        this.value.set(opt.value);
        this.query.set(opt.label);
        this.open.set(false);
        this.onChange(opt.value);
        this.onTouched();
    }
    onDocumentClick(event) {
        if (this.open() && !this.el.nativeElement.contains(event.target)) {
            this.open.set(false);
        }
    }
    writeValue(val) {
        const next = val ?? '';
        this.value.set(next);
        const matched = this.options().find((o) => o.value === next);
        this.query.set(matched ? matched.label : next);
    }
    registerOnChange(fn) {
        this.onChange = fn;
    }
    registerOnTouched(fn) {
        this.onTouched = fn;
    }
    setDisabledState(isDisabled) {
        this.formDisabled.set(isDisabled);
    }
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: UiCombobox, deps: [], target: i0.ɵɵFactoryTarget.Component });
    static ɵcmp = i0.ɵɵngDeclareComponent({ minVersion: "17.0.0", version: "21.2.27", type: UiCombobox, isStandalone: true, selector: "ui-combobox", inputs: { options: { classPropertyName: "options", publicName: "options", isSignal: true, isRequired: true, transformFunction: null }, value: { classPropertyName: "value", publicName: "value", isSignal: true, isRequired: false, transformFunction: null }, placeholder: { classPropertyName: "placeholder", publicName: "placeholder", isSignal: true, isRequired: false, transformFunction: null }, emptyText: { classPropertyName: "emptyText", publicName: "emptyText", isSignal: true, isRequired: false, transformFunction: null }, disabled: { classPropertyName: "disabled", publicName: "disabled", isSignal: true, isRequired: false, transformFunction: null }, userClass: { classPropertyName: "userClass", publicName: "class", isSignal: true, isRequired: false, transformFunction: null } }, outputs: { value: "valueChange" }, host: { listeners: { "document:click": "onDocumentClick($event)", "document:keydown.escape": "open.set(false)" } }, providers: [
            {
                provide: NG_VALUE_ACCESSOR,
                useExisting: forwardRef(() => UiCombobox),
                multi: true,
            },
        ], ngImport: i0, template: `
    <div class="relative w-full max-w-xs">
      <input
        type="text"
        role="combobox"
        [attr.aria-expanded]="open()"
        [disabled]="isDisabled()"
        class="flex h-9 w-full rounded-md border border-input bg-background px-3 py-1 text-sm shadow-sm focus:outline-none focus:ring-1 focus:ring-ring disabled:cursor-not-allowed disabled:opacity-50"
        [placeholder]="placeholder()"
        [value]="query()"
        (focus)="open.set(true)"
        (input)="onSearch($event)"
        (blur)="onTouched()"
      />
      @if (open()) {
        <ul role="listbox" [class]="listClass()">
          @for (opt of filtered(); track opt.value) {
            <li
              role="option"
              [attr.aria-selected]="value() === opt.value"
              class="cursor-pointer rounded-sm px-2 py-1.5 text-sm hover:bg-accent hover:text-accent-foreground"
              [class.font-medium]="value() === opt.value"
              (click)="select(opt)"
            >
              {{ opt.label }}
            </li>
          } @empty {
            <li class="px-2 py-1.5 text-sm text-muted-foreground">{{ emptyText() }}</li>
          }
        </ul>
      }
    </div>
  `, isInline: true });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: UiCombobox, decorators: [{
            type: Component,
            args: [{
                    selector: 'ui-combobox',
                    providers: [
                        {
                            provide: NG_VALUE_ACCESSOR,
                            useExisting: forwardRef(() => UiCombobox),
                            multi: true,
                        },
                    ],
                    host: {
                        '(document:click)': 'onDocumentClick($event)',
                        '(document:keydown.escape)': 'open.set(false)',
                    },
                    template: `
    <div class="relative w-full max-w-xs">
      <input
        type="text"
        role="combobox"
        [attr.aria-expanded]="open()"
        [disabled]="isDisabled()"
        class="flex h-9 w-full rounded-md border border-input bg-background px-3 py-1 text-sm shadow-sm focus:outline-none focus:ring-1 focus:ring-ring disabled:cursor-not-allowed disabled:opacity-50"
        [placeholder]="placeholder()"
        [value]="query()"
        (focus)="open.set(true)"
        (input)="onSearch($event)"
        (blur)="onTouched()"
      />
      @if (open()) {
        <ul role="listbox" [class]="listClass()">
          @for (opt of filtered(); track opt.value) {
            <li
              role="option"
              [attr.aria-selected]="value() === opt.value"
              class="cursor-pointer rounded-sm px-2 py-1.5 text-sm hover:bg-accent hover:text-accent-foreground"
              [class.font-medium]="value() === opt.value"
              (click)="select(opt)"
            >
              {{ opt.label }}
            </li>
          } @empty {
            <li class="px-2 py-1.5 text-sm text-muted-foreground">{{ emptyText() }}</li>
          }
        </ul>
      }
    </div>
  `,
                }]
        }], propDecorators: { options: [{ type: i0.Input, args: [{ isSignal: true, alias: "options", required: true }] }], value: [{ type: i0.Input, args: [{ isSignal: true, alias: "value", required: false }] }, { type: i0.Output, args: ["valueChange"] }], placeholder: [{ type: i0.Input, args: [{ isSignal: true, alias: "placeholder", required: false }] }], emptyText: [{ type: i0.Input, args: [{ isSignal: true, alias: "emptyText", required: false }] }], disabled: [{ type: i0.Input, args: [{ isSignal: true, alias: "disabled", required: false }] }], userClass: [{ type: i0.Input, args: [{ isSignal: true, alias: "class", required: false }] }] } });

class UiCommand {
    placeholder = input('Type a command or search...', ...(ngDevMode ? [{ debugName: "placeholder" }] : /* istanbul ignore next */ []));
    search = model('', ...(ngDevMode ? [{ debugName: "search" }] : /* istanbul ignore next */ []));
    userClass = input('', { ...(ngDevMode ? { debugName: "userClass" } : /* istanbul ignore next */ {}), alias: 'class' });
    wrapperClass = computed(() => cn('flex h-full w-full flex-col overflow-hidden rounded-md border bg-popover text-popover-foreground shadow-md', this.userClass()), ...(ngDevMode ? [{ debugName: "wrapperClass" }] : /* istanbul ignore next */ []));
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: UiCommand, deps: [], target: i0.ɵɵFactoryTarget.Component });
    static ɵcmp = i0.ɵɵngDeclareComponent({ minVersion: "17.1.0", version: "21.2.27", type: UiCommand, isStandalone: true, selector: "ui-command", inputs: { placeholder: { classPropertyName: "placeholder", publicName: "placeholder", isSignal: true, isRequired: false, transformFunction: null }, search: { classPropertyName: "search", publicName: "search", isSignal: true, isRequired: false, transformFunction: null }, userClass: { classPropertyName: "userClass", publicName: "class", isSignal: true, isRequired: false, transformFunction: null } }, outputs: { search: "searchChange" }, ngImport: i0, template: `
    <div [class]="wrapperClass()">
      <input
        type="text"
        class="flex h-10 w-full rounded-t-md border-b bg-transparent px-3 py-2 text-sm outline-none placeholder:text-muted-foreground"
        [placeholder]="placeholder()"
        [value]="search()"
        (input)="search.set($any($event.target).value)"
      />
      <div class="max-h-[300px] overflow-y-auto p-1">
        <ng-content />
      </div>
    </div>
  `, isInline: true });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: UiCommand, decorators: [{
            type: Component,
            args: [{
                    selector: 'ui-command',
                    template: `
    <div [class]="wrapperClass()">
      <input
        type="text"
        class="flex h-10 w-full rounded-t-md border-b bg-transparent px-3 py-2 text-sm outline-none placeholder:text-muted-foreground"
        [placeholder]="placeholder()"
        [value]="search()"
        (input)="search.set($any($event.target).value)"
      />
      <div class="max-h-[300px] overflow-y-auto p-1">
        <ng-content />
      </div>
    </div>
  `,
                }]
        }], propDecorators: { placeholder: [{ type: i0.Input, args: [{ isSignal: true, alias: "placeholder", required: false }] }], search: [{ type: i0.Input, args: [{ isSignal: true, alias: "search", required: false }] }, { type: i0.Output, args: ["searchChange"] }], userClass: [{ type: i0.Input, args: [{ isSignal: true, alias: "class", required: false }] }] } });

class UiContextMenu {
    el = inject((ElementRef));
    open = signal(false, ...(ngDevMode ? [{ debugName: "open" }] : /* istanbul ignore next */ []));
    x = signal(0, ...(ngDevMode ? [{ debugName: "x" }] : /* istanbul ignore next */ []));
    y = signal(0, ...(ngDevMode ? [{ debugName: "y" }] : /* istanbul ignore next */ []));
    onRightClick(e) {
        e.preventDefault();
        this.x.set(e.clientX);
        this.y.set(e.clientY);
        this.open.set(true);
    }
    onDocumentClick(event) {
        if (this.open() && !this.el.nativeElement.contains(event.target)) {
            this.open.set(false);
        }
    }
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: UiContextMenu, deps: [], target: i0.ɵɵFactoryTarget.Component });
    static ɵcmp = i0.ɵɵngDeclareComponent({ minVersion: "17.0.0", version: "21.2.27", type: UiContextMenu, isStandalone: true, selector: "ui-context-menu", host: { listeners: { "document:click": "onDocumentClick($event)", "document:keydown.escape": "open.set(false)" } }, ngImport: i0, template: `
    <div class="relative inline-block" (contextmenu)="onRightClick($event)">
      <ng-content select="[contextTrigger]" />
      @if (open()) {
        <div
          role="menu"
          class="ui-animate-zoom fixed z-50 min-w-[8rem] rounded-md border bg-popover p-1 text-popover-foreground shadow-md"
          [style.left.px]="x()"
          [style.top.px]="y()"
          (click)="open.set(false)"
        >
          <ng-content />
        </div>
      }
    </div>
  `, isInline: true });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: UiContextMenu, decorators: [{
            type: Component,
            args: [{
                    selector: 'ui-context-menu',
                    host: {
                        '(document:click)': 'onDocumentClick($event)',
                        '(document:keydown.escape)': 'open.set(false)',
                    },
                    template: `
    <div class="relative inline-block" (contextmenu)="onRightClick($event)">
      <ng-content select="[contextTrigger]" />
      @if (open()) {
        <div
          role="menu"
          class="ui-animate-zoom fixed z-50 min-w-[8rem] rounded-md border bg-popover p-1 text-popover-foreground shadow-md"
          [style.left.px]="x()"
          [style.top.px]="y()"
          (click)="open.set(false)"
        >
          <ng-content />
        </div>
      }
    </div>
  `,
                }]
        }] });

class UiDataTable {
    data = input.required(...(ngDevMode ? [{ debugName: "data" }] : /* istanbul ignore next */ []));
    columns = input.required(...(ngDevMode ? [{ debugName: "columns" }] : /* istanbul ignore next */ []));
    searchable = input(true, ...(ngDevMode ? [{ debugName: "searchable" }] : /* istanbul ignore next */ []));
    searchPlaceholder = input('Filter rows...', ...(ngDevMode ? [{ debugName: "searchPlaceholder" }] : /* istanbul ignore next */ []));
    selectable = input(false, ...(ngDevMode ? [{ debugName: "selectable" }] : /* istanbul ignore next */ []));
    pageSize = input(10, ...(ngDevMode ? [{ debugName: "pageSize" }] : /* istanbul ignore next */ []));
    emptyText = input('No results.', ...(ngDevMode ? [{ debugName: "emptyText" }] : /* istanbul ignore next */ []));
    userClass = input('', { ...(ngDevMode ? { debugName: "userClass" } : /* istanbul ignore next */ {}), alias: 'class' });
    rowClick = output();
    selectionChange = output();
    searchQuery = signal('', ...(ngDevMode ? [{ debugName: "searchQuery" }] : /* istanbul ignore next */ []));
    sortKey = signal(null, ...(ngDevMode ? [{ debugName: "sortKey" }] : /* istanbul ignore next */ []));
    sortDir = signal('asc', ...(ngDevMode ? [{ debugName: "sortDir" }] : /* istanbul ignore next */ []));
    page = signal(1, ...(ngDevMode ? [{ debugName: "page" }] : /* istanbul ignore next */ []));
    selectedIndices = signal(new Set(), ...(ngDevMode ? [{ debugName: "selectedIndices" }] : /* istanbul ignore next */ []));
    wrapperClass = computed(() => cn('w-full', this.userClass()), ...(ngDevMode ? [{ debugName: "wrapperClass" }] : /* istanbul ignore next */ []));
    filteredRows = computed(() => {
        const q = this.searchQuery().trim().toLowerCase();
        let rows = this.data();
        if (q) {
            rows = rows.filter((row) => this.columns().some((col) => this.formatCell(row, col).toLowerCase().includes(q)));
        }
        const key = this.sortKey();
        if (key) {
            const dir = this.sortDir() === 'asc' ? 1 : -1;
            rows = [...rows].sort((a, b) => {
                const av = a[key];
                const bv = b[key];
                if (av === bv)
                    return 0;
                if (av == null)
                    return -1 * dir;
                if (bv == null)
                    return 1 * dir;
                return String(av).localeCompare(String(bv), undefined, { numeric: true }) * dir;
            });
        }
        return rows;
    }, ...(ngDevMode ? [{ debugName: "filteredRows" }] : /* istanbul ignore next */ []));
    totalPages = computed(() => {
        const size = this.pageSize();
        if (size <= 0)
            return 1;
        return Math.max(1, Math.ceil(this.filteredRows().length / size));
    }, ...(ngDevMode ? [{ debugName: "totalPages" }] : /* istanbul ignore next */ []));
    pagedRows = computed(() => {
        const size = this.pageSize();
        const rows = this.filteredRows();
        if (size <= 0)
            return rows;
        const current = Math.min(this.page(), this.totalPages());
        const start = (current - 1) * size;
        return rows.slice(start, start + size);
    }, ...(ngDevMode ? [{ debugName: "pagedRows" }] : /* istanbul ignore next */ []));
    allPageSelected = computed(() => {
        const rows = this.pagedRows();
        const sel = this.selectedIndices();
        return rows.length > 0 && rows.every((r) => sel.has(r));
    }, ...(ngDevMode ? [{ debugName: "allPageSelected" }] : /* istanbul ignore next */ []));
    formatCell(row, col) {
        if (col.cell)
            return col.cell(row);
        const val = row[col.key];
        return val == null ? '' : String(val);
    }
    onSearch(event) {
        this.searchQuery.set(event.target.value);
        this.page.set(1);
    }
    toggleSort(key) {
        if (this.sortKey() === key) {
            if (this.sortDir() === 'asc') {
                this.sortDir.set('desc');
            }
            else {
                this.sortKey.set(null);
            }
        }
        else {
            this.sortKey.set(key);
            this.sortDir.set('asc');
        }
    }
    isSelected(row) {
        return this.selectedIndices().has(row);
    }
    toggleRow(row) {
        this.selectedIndices.update((curr) => {
            const next = new Set(curr);
            if (next.has(row))
                next.delete(row);
            else
                next.add(row);
            return next;
        });
        this.selectionChange.emit(Array.from(this.selectedIndices()));
    }
    toggleAllPage() {
        const rows = this.pagedRows();
        const shouldSelect = !this.allPageSelected();
        this.selectedIndices.update((curr) => {
            const next = new Set(curr);
            for (const r of rows) {
                if (shouldSelect)
                    next.add(r);
                else
                    next.delete(r);
            }
            return next;
        });
        this.selectionChange.emit(Array.from(this.selectedIndices()));
    }
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: UiDataTable, deps: [], target: i0.ɵɵFactoryTarget.Component });
    static ɵcmp = i0.ɵɵngDeclareComponent({ minVersion: "17.0.0", version: "21.2.27", type: UiDataTable, isStandalone: true, selector: "ui-data-table", inputs: { data: { classPropertyName: "data", publicName: "data", isSignal: true, isRequired: true, transformFunction: null }, columns: { classPropertyName: "columns", publicName: "columns", isSignal: true, isRequired: true, transformFunction: null }, searchable: { classPropertyName: "searchable", publicName: "searchable", isSignal: true, isRequired: false, transformFunction: null }, searchPlaceholder: { classPropertyName: "searchPlaceholder", publicName: "searchPlaceholder", isSignal: true, isRequired: false, transformFunction: null }, selectable: { classPropertyName: "selectable", publicName: "selectable", isSignal: true, isRequired: false, transformFunction: null }, pageSize: { classPropertyName: "pageSize", publicName: "pageSize", isSignal: true, isRequired: false, transformFunction: null }, emptyText: { classPropertyName: "emptyText", publicName: "emptyText", isSignal: true, isRequired: false, transformFunction: null }, userClass: { classPropertyName: "userClass", publicName: "class", isSignal: true, isRequired: false, transformFunction: null } }, outputs: { rowClick: "rowClick", selectionChange: "selectionChange" }, ngImport: i0, template: `
    <div [class]="wrapperClass()">
      @if (searchable()) {
        <div class="flex items-center justify-between gap-3 py-3">
          <input
            type="search"
            class="flex h-9 w-full max-w-sm rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
            [placeholder]="searchPlaceholder()"
            [value]="searchQuery()"
            (input)="onSearch($event)"
          />
          @if (selectable() && selectedIndices().size > 0) {
            <span class="text-xs text-muted-foreground">
              {{ selectedIndices().size }} of {{ filteredRows().length }} selected
            </span>
          }
        </div>
      }

      <div class="rounded-md border overflow-x-auto">
        <table class="w-full caption-bottom text-sm">
          <thead class="[&_tr]:border-b">
            <tr class="border-b transition-colors">
              @if (selectable()) {
                <th class="h-10 w-10 px-3 text-left align-middle">
                  <input
                    type="checkbox"
                    class="h-4 w-4 accent-primary cursor-pointer"
                    [checked]="allPageSelected()"
                    (change)="toggleAllPage()"
                    aria-label="Select all rows"
                  />
                </th>
              }
              @for (col of columns(); track col.key) {
                <th
                  class="h-10 px-3 align-middle font-medium text-muted-foreground"
                  [class.text-left]="(col.align ?? 'left') === 'left'"
                  [class.text-center]="col.align === 'center'"
                  [class.text-right]="col.align === 'right'"
                >
                  @if (col.sortable) {
                    <button
                      type="button"
                      class="inline-flex items-center gap-1 hover:text-foreground cursor-pointer"
                      (click)="toggleSort(col.key)"
                    >
                      <span>{{ col.header }}</span>
                      @if (sortKey() === col.key) {
                        <span class="text-xs">{{ sortDir() === 'asc' ? '↑' : '↓' }}</span>
                      }
                    </button>
                  } @else {
                    {{ col.header }}
                  }
                </th>
              }
            </tr>
          </thead>

          <tbody class="[&_tr:last-child]:border-0">
            @for (row of pagedRows(); track $index) {
              <tr
                class="border-b transition-colors hover:bg-muted/50"
                [class.bg-muted/40]="isSelected(row)"
                (click)="rowClick.emit(row)"
              >
                @if (selectable()) {
                  <td class="px-3 py-2.5 align-middle" (click)="$event.stopPropagation()">
                    <input
                      type="checkbox"
                      class="h-4 w-4 accent-primary cursor-pointer"
                      [checked]="isSelected(row)"
                      (change)="toggleRow(row)"
                      aria-label="Select row"
                    />
                  </td>
                }
                @for (col of columns(); track col.key) {
                  <td
                    class="px-3 py-2.5 align-middle"
                    [class.text-left]="(col.align ?? 'left') === 'left'"
                    [class.text-center]="col.align === 'center'"
                    [class.text-right]="col.align === 'right'"
                  >
                    {{ formatCell(row, col) }}
                  </td>
                }
              </tr>
            } @empty {
              <tr>
                <td
                  [attr.colspan]="columns().length + (selectable() ? 1 : 0)"
                  class="h-24 text-center text-sm text-muted-foreground"
                >
                  {{ emptyText() }}
                </td>
              </tr>
            }
          </tbody>
        </table>
      </div>

      @if (pageSize() > 0 && totalPages() > 1) {
        <div class="flex items-center justify-between py-3 text-xs text-muted-foreground">
          <span>Page {{ page() }} of {{ totalPages() }} ({{ filteredRows().length }} rows)</span>
          <div class="flex items-center gap-2">
            <button
              type="button"
              class="inline-flex h-8 items-center rounded-md border border-input bg-background px-3 text-xs font-medium hover:bg-accent disabled:opacity-50 cursor-pointer"
              [disabled]="page() <= 1"
              (click)="page.set(page() - 1)"
            >
              Previous
            </button>
            <button
              type="button"
              class="inline-flex h-8 items-center rounded-md border border-input bg-background px-3 text-xs font-medium hover:bg-accent disabled:opacity-50 cursor-pointer"
              [disabled]="page() >= totalPages()"
              (click)="page.set(page() + 1)"
            >
              Next
            </button>
          </div>
        </div>
      }
    </div>
  `, isInline: true });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: UiDataTable, decorators: [{
            type: Component,
            args: [{
                    selector: 'ui-data-table',
                    template: `
    <div [class]="wrapperClass()">
      @if (searchable()) {
        <div class="flex items-center justify-between gap-3 py-3">
          <input
            type="search"
            class="flex h-9 w-full max-w-sm rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
            [placeholder]="searchPlaceholder()"
            [value]="searchQuery()"
            (input)="onSearch($event)"
          />
          @if (selectable() && selectedIndices().size > 0) {
            <span class="text-xs text-muted-foreground">
              {{ selectedIndices().size }} of {{ filteredRows().length }} selected
            </span>
          }
        </div>
      }

      <div class="rounded-md border overflow-x-auto">
        <table class="w-full caption-bottom text-sm">
          <thead class="[&_tr]:border-b">
            <tr class="border-b transition-colors">
              @if (selectable()) {
                <th class="h-10 w-10 px-3 text-left align-middle">
                  <input
                    type="checkbox"
                    class="h-4 w-4 accent-primary cursor-pointer"
                    [checked]="allPageSelected()"
                    (change)="toggleAllPage()"
                    aria-label="Select all rows"
                  />
                </th>
              }
              @for (col of columns(); track col.key) {
                <th
                  class="h-10 px-3 align-middle font-medium text-muted-foreground"
                  [class.text-left]="(col.align ?? 'left') === 'left'"
                  [class.text-center]="col.align === 'center'"
                  [class.text-right]="col.align === 'right'"
                >
                  @if (col.sortable) {
                    <button
                      type="button"
                      class="inline-flex items-center gap-1 hover:text-foreground cursor-pointer"
                      (click)="toggleSort(col.key)"
                    >
                      <span>{{ col.header }}</span>
                      @if (sortKey() === col.key) {
                        <span class="text-xs">{{ sortDir() === 'asc' ? '↑' : '↓' }}</span>
                      }
                    </button>
                  } @else {
                    {{ col.header }}
                  }
                </th>
              }
            </tr>
          </thead>

          <tbody class="[&_tr:last-child]:border-0">
            @for (row of pagedRows(); track $index) {
              <tr
                class="border-b transition-colors hover:bg-muted/50"
                [class.bg-muted/40]="isSelected(row)"
                (click)="rowClick.emit(row)"
              >
                @if (selectable()) {
                  <td class="px-3 py-2.5 align-middle" (click)="$event.stopPropagation()">
                    <input
                      type="checkbox"
                      class="h-4 w-4 accent-primary cursor-pointer"
                      [checked]="isSelected(row)"
                      (change)="toggleRow(row)"
                      aria-label="Select row"
                    />
                  </td>
                }
                @for (col of columns(); track col.key) {
                  <td
                    class="px-3 py-2.5 align-middle"
                    [class.text-left]="(col.align ?? 'left') === 'left'"
                    [class.text-center]="col.align === 'center'"
                    [class.text-right]="col.align === 'right'"
                  >
                    {{ formatCell(row, col) }}
                  </td>
                }
              </tr>
            } @empty {
              <tr>
                <td
                  [attr.colspan]="columns().length + (selectable() ? 1 : 0)"
                  class="h-24 text-center text-sm text-muted-foreground"
                >
                  {{ emptyText() }}
                </td>
              </tr>
            }
          </tbody>
        </table>
      </div>

      @if (pageSize() > 0 && totalPages() > 1) {
        <div class="flex items-center justify-between py-3 text-xs text-muted-foreground">
          <span>Page {{ page() }} of {{ totalPages() }} ({{ filteredRows().length }} rows)</span>
          <div class="flex items-center gap-2">
            <button
              type="button"
              class="inline-flex h-8 items-center rounded-md border border-input bg-background px-3 text-xs font-medium hover:bg-accent disabled:opacity-50 cursor-pointer"
              [disabled]="page() <= 1"
              (click)="page.set(page() - 1)"
            >
              Previous
            </button>
            <button
              type="button"
              class="inline-flex h-8 items-center rounded-md border border-input bg-background px-3 text-xs font-medium hover:bg-accent disabled:opacity-50 cursor-pointer"
              [disabled]="page() >= totalPages()"
              (click)="page.set(page() + 1)"
            >
              Next
            </button>
          </div>
        </div>
      }
    </div>
  `,
                }]
        }], propDecorators: { data: [{ type: i0.Input, args: [{ isSignal: true, alias: "data", required: true }] }], columns: [{ type: i0.Input, args: [{ isSignal: true, alias: "columns", required: true }] }], searchable: [{ type: i0.Input, args: [{ isSignal: true, alias: "searchable", required: false }] }], searchPlaceholder: [{ type: i0.Input, args: [{ isSignal: true, alias: "searchPlaceholder", required: false }] }], selectable: [{ type: i0.Input, args: [{ isSignal: true, alias: "selectable", required: false }] }], pageSize: [{ type: i0.Input, args: [{ isSignal: true, alias: "pageSize", required: false }] }], emptyText: [{ type: i0.Input, args: [{ isSignal: true, alias: "emptyText", required: false }] }], userClass: [{ type: i0.Input, args: [{ isSignal: true, alias: "class", required: false }] }], rowClick: [{ type: i0.Output, args: ["rowClick"] }], selectionChange: [{ type: i0.Output, args: ["selectionChange"] }] } });

class UiDatePicker {
    value = model('', ...(ngDevMode ? [{ debugName: "value" }] : /* istanbul ignore next */ []));
    label = input('Pick a date', ...(ngDevMode ? [{ debugName: "label" }] : /* istanbul ignore next */ []));
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: UiDatePicker, deps: [], target: i0.ɵɵFactoryTarget.Component });
    static ɵcmp = i0.ɵɵngDeclareComponent({ minVersion: "17.1.0", version: "21.2.27", type: UiDatePicker, isStandalone: true, selector: "ui-date-picker", inputs: { value: { classPropertyName: "value", publicName: "value", isSignal: true, isRequired: false, transformFunction: null }, label: { classPropertyName: "label", publicName: "label", isSignal: true, isRequired: false, transformFunction: null } }, outputs: { value: "valueChange" }, ngImport: i0, template: `
    <input
      type="date"
      class="flex h-9 w-full max-w-[220px] rounded-md border border-input bg-background px-3 py-1 text-sm shadow-sm focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
      [attr.aria-label]="label()"
      [value]="value()"
      (change)="value.set($any($event.target).value)"
    />
  `, isInline: true });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: UiDatePicker, decorators: [{
            type: Component,
            args: [{
                    selector: 'ui-date-picker',
                    template: `
    <input
      type="date"
      class="flex h-9 w-full max-w-[220px] rounded-md border border-input bg-background px-3 py-1 text-sm shadow-sm focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
      [attr.aria-label]="label()"
      [value]="value()"
      (change)="value.set($any($event.target).value)"
    />
  `,
                }]
        }], propDecorators: { value: [{ type: i0.Input, args: [{ isSignal: true, alias: "value", required: false }] }, { type: i0.Output, args: ["valueChange"] }], label: [{ type: i0.Input, args: [{ isSignal: true, alias: "label", required: false }] }] } });

class UiDialog {
    open = model(false, ...(ngDevMode ? [{ debugName: "open" }] : /* istanbul ignore next */ []));
    closeOnBackdrop = input(true, ...(ngDevMode ? [{ debugName: "closeOnBackdrop" }] : /* istanbul ignore next */ []));
    closeOnEscape = input(true, ...(ngDevMode ? [{ debugName: "closeOnEscape" }] : /* istanbul ignore next */ []));
    showCloseButton = input(true, ...(ngDevMode ? [{ debugName: "showCloseButton" }] : /* istanbul ignore next */ []));
    userClass = input('', { ...(ngDevMode ? { debugName: "userClass" } : /* istanbul ignore next */ {}), alias: 'class' });
    contentClass = computed(() => cn('ui-animate-zoom relative z-50 grid w-full max-w-lg gap-4 border bg-background p-6 shadow-lg sm:rounded-lg', this.userClass()), ...(ngDevMode ? [{ debugName: "contentClass" }] : /* istanbul ignore next */ []));
    onEscape() {
        if (this.open() && this.closeOnEscape()) {
            this.close();
        }
    }
    onBackdropClick() {
        if (this.closeOnBackdrop())
            this.close();
    }
    close() {
        this.open.set(false);
    }
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: UiDialog, deps: [], target: i0.ɵɵFactoryTarget.Component });
    static ɵcmp = i0.ɵɵngDeclareComponent({ minVersion: "17.0.0", version: "21.2.27", type: UiDialog, isStandalone: true, selector: "ui-dialog", inputs: { open: { classPropertyName: "open", publicName: "open", isSignal: true, isRequired: false, transformFunction: null }, closeOnBackdrop: { classPropertyName: "closeOnBackdrop", publicName: "closeOnBackdrop", isSignal: true, isRequired: false, transformFunction: null }, closeOnEscape: { classPropertyName: "closeOnEscape", publicName: "closeOnEscape", isSignal: true, isRequired: false, transformFunction: null }, showCloseButton: { classPropertyName: "showCloseButton", publicName: "showCloseButton", isSignal: true, isRequired: false, transformFunction: null }, userClass: { classPropertyName: "userClass", publicName: "class", isSignal: true, isRequired: false, transformFunction: null } }, outputs: { open: "openChange" }, host: { listeners: { "document:keydown.escape": "onEscape()" } }, ngImport: i0, template: `
    @if (open()) {
      <div
        class="ui-animate-fade fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4"
        (click)="onBackdropClick()"
      >
        <div
          role="dialog"
          aria-modal="true"
          [class]="contentClass()"
          (click)="$event.stopPropagation()"
        >
          @if (showCloseButton()) {
            <button
              type="button"
              aria-label="Close"
              class="absolute end-4 top-4 rounded-sm opacity-70 transition-opacity hover:opacity-100 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring cursor-pointer"
              (click)="close()"
            >
              ✕
            </button>
          }
          <ng-content />
        </div>
      </div>
    }
  `, isInline: true });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: UiDialog, decorators: [{
            type: Component,
            args: [{
                    selector: 'ui-dialog',
                    host: {
                        '(document:keydown.escape)': 'onEscape()',
                    },
                    template: `
    @if (open()) {
      <div
        class="ui-animate-fade fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4"
        (click)="onBackdropClick()"
      >
        <div
          role="dialog"
          aria-modal="true"
          [class]="contentClass()"
          (click)="$event.stopPropagation()"
        >
          @if (showCloseButton()) {
            <button
              type="button"
              aria-label="Close"
              class="absolute end-4 top-4 rounded-sm opacity-70 transition-opacity hover:opacity-100 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring cursor-pointer"
              (click)="close()"
            >
              ✕
            </button>
          }
          <ng-content />
        </div>
      </div>
    }
  `,
                }]
        }], propDecorators: { open: [{ type: i0.Input, args: [{ isSignal: true, alias: "open", required: false }] }, { type: i0.Output, args: ["openChange"] }], closeOnBackdrop: [{ type: i0.Input, args: [{ isSignal: true, alias: "closeOnBackdrop", required: false }] }], closeOnEscape: [{ type: i0.Input, args: [{ isSignal: true, alias: "closeOnEscape", required: false }] }], showCloseButton: [{ type: i0.Input, args: [{ isSignal: true, alias: "showCloseButton", required: false }] }], userClass: [{ type: i0.Input, args: [{ isSignal: true, alias: "class", required: false }] }] } });

class UiDirectionService {
    dir = signal('ltr', ...(ngDevMode ? [{ debugName: "dir" }] : /* istanbul ignore next */ []));
    isRtl = computed(() => this.dir() === 'rtl', ...(ngDevMode ? [{ debugName: "isRtl" }] : /* istanbul ignore next */ []));
    constructor() {
        effect(() => {
            const current = this.dir();
            if (typeof document !== 'undefined') {
                document.documentElement.setAttribute('dir', current);
            }
        });
    }
    setDir(dir) {
        this.dir.set(dir);
    }
    toggle() {
        this.dir.update((d) => (d === 'ltr' ? 'rtl' : 'ltr'));
    }
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: UiDirectionService, deps: [], target: i0.ɵɵFactoryTarget.Injectable });
    static ɵprov = i0.ɵɵngDeclareInjectable({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: UiDirectionService, providedIn: 'root' });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: UiDirectionService, decorators: [{
            type: Injectable,
            args: [{ providedIn: 'root' }]
        }], ctorParameters: () => [] });
class UiDirection {
    dirService = inject(UiDirectionService);
    uiDir = input('', ...(ngDevMode ? [{ debugName: "uiDir" }] : /* istanbul ignore next */ []));
    resolvedDir = computed(() => {
        const explicit = this.uiDir();
        return explicit === 'ltr' || explicit === 'rtl' ? explicit : this.dirService.dir();
    }, ...(ngDevMode ? [{ debugName: "resolvedDir" }] : /* istanbul ignore next */ []));
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: UiDirection, deps: [], target: i0.ɵɵFactoryTarget.Directive });
    static ɵdir = i0.ɵɵngDeclareDirective({ minVersion: "17.1.0", version: "21.2.27", type: UiDirection, isStandalone: true, selector: "[uiDir]", inputs: { uiDir: { classPropertyName: "uiDir", publicName: "uiDir", isSignal: true, isRequired: false, transformFunction: null } }, host: { properties: { "attr.dir": "resolvedDir()" } }, ngImport: i0 });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: UiDirection, decorators: [{
            type: Directive,
            args: [{
                    selector: '[uiDir]',
                    host: {
                        '[attr.dir]': 'resolvedDir()',
                    },
                }]
        }], propDecorators: { uiDir: [{ type: i0.Input, args: [{ isSignal: true, alias: "uiDir", required: false }] }] } });

class UiDrawer {
    open = model(false, ...(ngDevMode ? [{ debugName: "open" }] : /* istanbul ignore next */ []));
    userClass = input('', { ...(ngDevMode ? { debugName: "userClass" } : /* istanbul ignore next */ {}), alias: 'class' });
    panelClass = computed(() => cn('fixed inset-x-0 bottom-0 z-50 mt-24 flex flex-col rounded-t-xl border bg-background p-6 shadow-lg', this.userClass()), ...(ngDevMode ? [{ debugName: "panelClass" }] : /* istanbul ignore next */ []));
    onEscape() {
        if (this.open())
            this.open.set(false);
    }
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: UiDrawer, deps: [], target: i0.ɵɵFactoryTarget.Component });
    static ɵcmp = i0.ɵɵngDeclareComponent({ minVersion: "17.0.0", version: "21.2.27", type: UiDrawer, isStandalone: true, selector: "ui-drawer", inputs: { open: { classPropertyName: "open", publicName: "open", isSignal: true, isRequired: false, transformFunction: null }, userClass: { classPropertyName: "userClass", publicName: "class", isSignal: true, isRequired: false, transformFunction: null } }, outputs: { open: "openChange" }, host: { listeners: { "document:keydown.escape": "onEscape()" } }, ngImport: i0, template: `
    @if (open()) {
      <div class="ui-animate-fade fixed inset-0 z-50 bg-black/80" (click)="open.set(false)">
        <div role="dialog" aria-modal="true" [class]="panelClass()" (click)="$event.stopPropagation()">
          <div class="mx-auto mb-4 h-1.5 w-12 rounded-full bg-muted"></div>
          <ng-content />
        </div>
      </div>
    }
  `, isInline: true });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: UiDrawer, decorators: [{
            type: Component,
            args: [{
                    selector: 'ui-drawer',
                    host: {
                        '(document:keydown.escape)': 'onEscape()',
                    },
                    template: `
    @if (open()) {
      <div class="ui-animate-fade fixed inset-0 z-50 bg-black/80" (click)="open.set(false)">
        <div role="dialog" aria-modal="true" [class]="panelClass()" (click)="$event.stopPropagation()">
          <div class="mx-auto mb-4 h-1.5 w-12 rounded-full bg-muted"></div>
          <ng-content />
        </div>
      </div>
    }
  `,
                }]
        }], propDecorators: { open: [{ type: i0.Input, args: [{ isSignal: true, alias: "open", required: false }] }, { type: i0.Output, args: ["openChange"] }], userClass: [{ type: i0.Input, args: [{ isSignal: true, alias: "class", required: false }] }] } });

class UiDropdownMenu {
    el = inject((ElementRef));
    open = model(false, ...(ngDevMode ? [{ debugName: "open" }] : /* istanbul ignore next */ []));
    align = input('end', ...(ngDevMode ? [{ debugName: "align" }] : /* istanbul ignore next */ []));
    userClass = input('', { ...(ngDevMode ? { debugName: "userClass" } : /* istanbul ignore next */ {}), alias: 'class' });
    menuClass = computed(() => cn('ui-animate-zoom absolute z-50 mt-2 min-w-[10rem] overflow-hidden rounded-md border bg-popover p-1 text-popover-foreground shadow-md', this.align() === 'start' ? 'start-0' : 'end-0', this.userClass()), ...(ngDevMode ? [{ debugName: "menuClass" }] : /* istanbul ignore next */ []));
    onDocumentClick(event) {
        if (this.open() && !this.el.nativeElement.contains(event.target)) {
            this.open.set(false);
        }
    }
    onEscape() {
        if (this.open())
            this.open.set(false);
    }
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: UiDropdownMenu, deps: [], target: i0.ɵɵFactoryTarget.Component });
    static ɵcmp = i0.ɵɵngDeclareComponent({ minVersion: "17.0.0", version: "21.2.27", type: UiDropdownMenu, isStandalone: true, selector: "ui-dropdown-menu", inputs: { open: { classPropertyName: "open", publicName: "open", isSignal: true, isRequired: false, transformFunction: null }, align: { classPropertyName: "align", publicName: "align", isSignal: true, isRequired: false, transformFunction: null }, userClass: { classPropertyName: "userClass", publicName: "class", isSignal: true, isRequired: false, transformFunction: null } }, outputs: { open: "openChange" }, host: { listeners: { "document:click": "onDocumentClick($event)", "document:keydown.escape": "onEscape()" } }, ngImport: i0, template: `
    <div class="relative inline-block text-left">
      <div (click)="open.update(v => !v)">
        <ng-content select="[dropdownTrigger]" />
      </div>
      @if (open()) {
        <div role="menu" [class]="menuClass()" (click)="open.set(false)">
          <ng-content />
        </div>
      }
    </div>
  `, isInline: true });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: UiDropdownMenu, decorators: [{
            type: Component,
            args: [{
                    selector: 'ui-dropdown-menu',
                    host: {
                        '(document:click)': 'onDocumentClick($event)',
                        '(document:keydown.escape)': 'onEscape()',
                    },
                    template: `
    <div class="relative inline-block text-left">
      <div (click)="open.update(v => !v)">
        <ng-content select="[dropdownTrigger]" />
      </div>
      @if (open()) {
        <div role="menu" [class]="menuClass()" (click)="open.set(false)">
          <ng-content />
        </div>
      }
    </div>
  `,
                }]
        }], propDecorators: { open: [{ type: i0.Input, args: [{ isSignal: true, alias: "open", required: false }] }, { type: i0.Output, args: ["openChange"] }], align: [{ type: i0.Input, args: [{ isSignal: true, alias: "align", required: false }] }], userClass: [{ type: i0.Input, args: [{ isSignal: true, alias: "class", required: false }] }] } });

class UiEmpty {
    title = input.required(...(ngDevMode ? [{ debugName: "title" }] : /* istanbul ignore next */ []));
    description = input('', ...(ngDevMode ? [{ debugName: "description" }] : /* istanbul ignore next */ []));
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: UiEmpty, deps: [], target: i0.ɵɵFactoryTarget.Component });
    static ɵcmp = i0.ɵɵngDeclareComponent({ minVersion: "17.0.0", version: "21.2.27", type: UiEmpty, isStandalone: true, selector: "ui-empty", inputs: { title: { classPropertyName: "title", publicName: "title", isSignal: true, isRequired: true, transformFunction: null }, description: { classPropertyName: "description", publicName: "description", isSignal: true, isRequired: false, transformFunction: null } }, ngImport: i0, template: `
    <div class="flex min-h-[200px] flex-col items-center justify-center rounded-lg border border-dashed p-8 text-center">
      <h3 class="text-lg font-semibold">{{ title() }}</h3>
      @if (description()) {
        <p class="mt-1 text-sm text-muted-foreground max-w-sm">{{ description() }}</p>
      }
      <div class="mt-4"><ng-content /></div>
    </div>
  `, isInline: true });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: UiEmpty, decorators: [{
            type: Component,
            args: [{
                    selector: 'ui-empty',
                    template: `
    <div class="flex min-h-[200px] flex-col items-center justify-center rounded-lg border border-dashed p-8 text-center">
      <h3 class="text-lg font-semibold">{{ title() }}</h3>
      @if (description()) {
        <p class="mt-1 text-sm text-muted-foreground max-w-sm">{{ description() }}</p>
      }
      <div class="mt-4"><ng-content /></div>
    </div>
  `,
                }]
        }], propDecorators: { title: [{ type: i0.Input, args: [{ isSignal: true, alias: "title", required: true }] }], description: [{ type: i0.Input, args: [{ isSignal: true, alias: "description", required: false }] }] } });

class UiField {
    userClass = input('', { ...(ngDevMode ? { debugName: "userClass" } : /* istanbul ignore next */ {}), alias: 'class' });
    c = computed(() => cn('flex flex-col gap-1.5', this.userClass()), ...(ngDevMode ? [{ debugName: "c" }] : /* istanbul ignore next */ []));
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: UiField, deps: [], target: i0.ɵɵFactoryTarget.Directive });
    static ɵdir = i0.ɵɵngDeclareDirective({ minVersion: "17.1.0", version: "21.2.27", type: UiField, isStandalone: true, selector: "[uiField]", inputs: { userClass: { classPropertyName: "userClass", publicName: "class", isSignal: true, isRequired: false, transformFunction: null } }, host: { properties: { "class": "c()" } }, ngImport: i0 });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: UiField, decorators: [{
            type: Directive,
            args: [{ selector: '[uiField]', host: { '[class]': 'c()' } }]
        }], propDecorators: { userClass: [{ type: i0.Input, args: [{ isSignal: true, alias: "class", required: false }] }] } });
class UiFieldDescription {
    userClass = input('', { ...(ngDevMode ? { debugName: "userClass" } : /* istanbul ignore next */ {}), alias: 'class' });
    c = computed(() => cn('text-xs text-muted-foreground', this.userClass()), ...(ngDevMode ? [{ debugName: "c" }] : /* istanbul ignore next */ []));
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: UiFieldDescription, deps: [], target: i0.ɵɵFactoryTarget.Directive });
    static ɵdir = i0.ɵɵngDeclareDirective({ minVersion: "17.1.0", version: "21.2.27", type: UiFieldDescription, isStandalone: true, selector: "[uiFieldDescription]", inputs: { userClass: { classPropertyName: "userClass", publicName: "class", isSignal: true, isRequired: false, transformFunction: null } }, host: { properties: { "class": "c()" } }, ngImport: i0 });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: UiFieldDescription, decorators: [{
            type: Directive,
            args: [{ selector: '[uiFieldDescription]', host: { '[class]': 'c()' } }]
        }], propDecorators: { userClass: [{ type: i0.Input, args: [{ isSignal: true, alias: "class", required: false }] }] } });
class UiFieldError {
    userClass = input('', { ...(ngDevMode ? { debugName: "userClass" } : /* istanbul ignore next */ {}), alias: 'class' });
    c = computed(() => cn('text-xs font-medium text-destructive', this.userClass()), ...(ngDevMode ? [{ debugName: "c" }] : /* istanbul ignore next */ []));
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: UiFieldError, deps: [], target: i0.ɵɵFactoryTarget.Directive });
    static ɵdir = i0.ɵɵngDeclareDirective({ minVersion: "17.1.0", version: "21.2.27", type: UiFieldError, isStandalone: true, selector: "[uiFieldError]", inputs: { userClass: { classPropertyName: "userClass", publicName: "class", isSignal: true, isRequired: false, transformFunction: null } }, host: { attributes: { "role": "alert" }, properties: { "class": "c()" } }, ngImport: i0 });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: UiFieldError, decorators: [{
            type: Directive,
            args: [{ selector: '[uiFieldError]', host: { role: 'alert', '[class]': 'c()' } }]
        }], propDecorators: { userClass: [{ type: i0.Input, args: [{ isSignal: true, alias: "class", required: false }] }] } });

class UiHoverCard {
    userClass = input('', { ...(ngDevMode ? { debugName: "userClass" } : /* istanbul ignore next */ {}), alias: 'class' });
    open = signal(false, ...(ngDevMode ? [{ debugName: "open" }] : /* istanbul ignore next */ []));
    cardClass = computed(() => cn('absolute left-0 z-50 mt-2 w-64 rounded-md border bg-popover p-4 text-popover-foreground shadow-md outline-none', this.userClass()), ...(ngDevMode ? [{ debugName: "cardClass" }] : /* istanbul ignore next */ []));
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: UiHoverCard, deps: [], target: i0.ɵɵFactoryTarget.Component });
    static ɵcmp = i0.ɵɵngDeclareComponent({ minVersion: "17.0.0", version: "21.2.27", type: UiHoverCard, isStandalone: true, selector: "ui-hover-card", inputs: { userClass: { classPropertyName: "userClass", publicName: "class", isSignal: true, isRequired: false, transformFunction: null } }, ngImport: i0, template: `
    <span class="relative inline-block" (mouseenter)="open.set(true)" (mouseleave)="open.set(false)">
      <ng-content select="[hoverTrigger]" />
      @if (open()) {
        <div [class]="cardClass()">
          <ng-content />
        </div>
      }
    </span>
  `, isInline: true });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: UiHoverCard, decorators: [{
            type: Component,
            args: [{
                    selector: 'ui-hover-card',
                    template: `
    <span class="relative inline-block" (mouseenter)="open.set(true)" (mouseleave)="open.set(false)">
      <ng-content select="[hoverTrigger]" />
      @if (open()) {
        <div [class]="cardClass()">
          <ng-content />
        </div>
      }
    </span>
  `,
                }]
        }], propDecorators: { userClass: [{ type: i0.Input, args: [{ isSignal: true, alias: "class", required: false }] }] } });

class UiInputGroup {
    userClass = input('', { ...(ngDevMode ? { debugName: "userClass" } : /* istanbul ignore next */ {}), alias: 'class' });
    c = computed(() => cn('flex w-full items-center rounded-md border border-input bg-background shadow-sm overflow-hidden', this.userClass()), ...(ngDevMode ? [{ debugName: "c" }] : /* istanbul ignore next */ []));
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: UiInputGroup, deps: [], target: i0.ɵɵFactoryTarget.Directive });
    static ɵdir = i0.ɵɵngDeclareDirective({ minVersion: "17.1.0", version: "21.2.27", type: UiInputGroup, isStandalone: true, selector: "[uiInputGroup]", inputs: { userClass: { classPropertyName: "userClass", publicName: "class", isSignal: true, isRequired: false, transformFunction: null } }, host: { properties: { "class": "c()" } }, ngImport: i0 });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: UiInputGroup, decorators: [{
            type: Directive,
            args: [{ selector: '[uiInputGroup]', host: { '[class]': 'c()' } }]
        }], propDecorators: { userClass: [{ type: i0.Input, args: [{ isSignal: true, alias: "class", required: false }] }] } });

class UiInputOtp {
    length = input(6, ...(ngDevMode ? [{ debugName: "length" }] : /* istanbul ignore next */ []));
    value = model('', ...(ngDevMode ? [{ debugName: "value" }] : /* istanbul ignore next */ []));
    disabled = input(false, ...(ngDevMode ? [{ debugName: "disabled" }] : /* istanbul ignore next */ []));
    userClass = input('', { ...(ngDevMode ? { debugName: "userClass" } : /* istanbul ignore next */ {}), alias: 'class' });
    inputs = viewChildren('otpInput', ...(ngDevMode ? [{ debugName: "inputs" }] : /* istanbul ignore next */ []));
    formDisabled = signal(false, ...(ngDevMode ? [{ debugName: "formDisabled" }] : /* istanbul ignore next */ []));
    isDisabled = computed(() => this.disabled() || this.formDisabled(), ...(ngDevMode ? [{ debugName: "isDisabled" }] : /* istanbul ignore next */ []));
    onChange = () => { };
    onTouched = () => { };
    indices = computed(() => Array.from({ length: this.length() }, (_, i) => i), ...(ngDevMode ? [{ debugName: "indices" }] : /* istanbul ignore next */ []));
    containerClass = computed(() => cn('flex items-center gap-2', this.userClass()), ...(ngDevMode ? [{ debugName: "containerClass" }] : /* istanbul ignore next */ []));
    charAt(index) {
        const ch = this.value()[index];
        return ch && ch !== ' ' ? ch : '';
    }
    onDigit(index, e) {
        const val = e.target.value.slice(-1);
        const chars = this.value().padEnd(this.length(), ' ').split('');
        chars[index] = val || ' ';
        const next = chars.join('').trimEnd();
        this.value.set(next);
        this.onChange(next);
        if (val && index + 1 < this.length()) {
            this.inputs()[index + 1]?.nativeElement.focus();
        }
    }
    onKeyDown(index, e) {
        if (e.key === 'Backspace' && !this.charAt(index) && index > 0) {
            this.inputs()[index - 1]?.nativeElement.focus();
        }
    }
    onPaste(e) {
        const text = e.clipboardData?.getData('text')?.trim() ?? '';
        if (!text)
            return;
        e.preventDefault();
        const next = text.slice(0, this.length());
        this.value.set(next);
        this.onChange(next);
        const focusIdx = Math.min(next.length, this.length() - 1);
        this.inputs()[focusIdx]?.nativeElement.focus();
    }
    writeValue(val) {
        this.value.set((val ?? '').slice(0, this.length()));
    }
    registerOnChange(fn) {
        this.onChange = fn;
    }
    registerOnTouched(fn) {
        this.onTouched = fn;
    }
    setDisabledState(isDisabled) {
        this.formDisabled.set(isDisabled);
    }
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: UiInputOtp, deps: [], target: i0.ɵɵFactoryTarget.Component });
    static ɵcmp = i0.ɵɵngDeclareComponent({ minVersion: "17.0.0", version: "21.2.27", type: UiInputOtp, isStandalone: true, selector: "ui-input-otp", inputs: { length: { classPropertyName: "length", publicName: "length", isSignal: true, isRequired: false, transformFunction: null }, value: { classPropertyName: "value", publicName: "value", isSignal: true, isRequired: false, transformFunction: null }, disabled: { classPropertyName: "disabled", publicName: "disabled", isSignal: true, isRequired: false, transformFunction: null }, userClass: { classPropertyName: "userClass", publicName: "class", isSignal: true, isRequired: false, transformFunction: null } }, outputs: { value: "valueChange" }, providers: [
            {
                provide: NG_VALUE_ACCESSOR,
                useExisting: forwardRef(() => UiInputOtp),
                multi: true,
            },
        ], viewQueries: [{ propertyName: "inputs", predicate: ["otpInput"], descendants: true, isSignal: true }], ngImport: i0, template: `
    <div [class]="containerClass()">
      @for (idx of indices(); track idx) {
        <input
          #otpInput
          type="text"
          maxlength="1"
          inputmode="numeric"
          autocomplete="one-time-code"
          [disabled]="isDisabled()"
          class="h-10 w-10 rounded-md border border-input bg-background text-center text-sm font-medium shadow-sm focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50"
          [value]="charAt(idx)"
          (input)="onDigit(idx, $event)"
          (keydown)="onKeyDown(idx, $event)"
          (paste)="onPaste($event)"
          (blur)="onTouched()"
        />
      }
    </div>
  `, isInline: true });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: UiInputOtp, decorators: [{
            type: Component,
            args: [{
                    selector: 'ui-input-otp',
                    providers: [
                        {
                            provide: NG_VALUE_ACCESSOR,
                            useExisting: forwardRef(() => UiInputOtp),
                            multi: true,
                        },
                    ],
                    template: `
    <div [class]="containerClass()">
      @for (idx of indices(); track idx) {
        <input
          #otpInput
          type="text"
          maxlength="1"
          inputmode="numeric"
          autocomplete="one-time-code"
          [disabled]="isDisabled()"
          class="h-10 w-10 rounded-md border border-input bg-background text-center text-sm font-medium shadow-sm focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50"
          [value]="charAt(idx)"
          (input)="onDigit(idx, $event)"
          (keydown)="onKeyDown(idx, $event)"
          (paste)="onPaste($event)"
          (blur)="onTouched()"
        />
      }
    </div>
  `,
                }]
        }], propDecorators: { length: [{ type: i0.Input, args: [{ isSignal: true, alias: "length", required: false }] }], value: [{ type: i0.Input, args: [{ isSignal: true, alias: "value", required: false }] }, { type: i0.Output, args: ["valueChange"] }], disabled: [{ type: i0.Input, args: [{ isSignal: true, alias: "disabled", required: false }] }], userClass: [{ type: i0.Input, args: [{ isSignal: true, alias: "class", required: false }] }], inputs: [{ type: i0.ViewChildren, args: ['otpInput', { isSignal: true }] }] } });

class UiInput {
    userClass = input('', { ...(ngDevMode ? { debugName: "userClass" } : /* istanbul ignore next */ {}), alias: 'class' });
    computedClass = computed(() => cn('flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-base shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-destructive/20 md:text-sm', this.userClass()), ...(ngDevMode ? [{ debugName: "computedClass" }] : /* istanbul ignore next */ []));
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: UiInput, deps: [], target: i0.ɵɵFactoryTarget.Directive });
    static ɵdir = i0.ɵɵngDeclareDirective({ minVersion: "17.1.0", version: "21.2.27", type: UiInput, isStandalone: true, selector: "input[uiInput]", inputs: { userClass: { classPropertyName: "userClass", publicName: "class", isSignal: true, isRequired: false, transformFunction: null } }, host: { properties: { "class": "computedClass()" } }, ngImport: i0 });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: UiInput, decorators: [{
            type: Directive,
            args: [{
                    selector: 'input[uiInput]',
                    host: {
                        '[class]': 'computedClass()',
                    },
                }]
        }], propDecorators: { userClass: [{ type: i0.Input, args: [{ isSignal: true, alias: "class", required: false }] }] } });

const itemVariants = cva('group/item flex flex-wrap items-center rounded-md border border-transparent text-sm transition-colors outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px]', {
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
});
class UiItemGroup {
    userClass = input('', { ...(ngDevMode ? { debugName: "userClass" } : /* istanbul ignore next */ {}), alias: 'class' });
    c = computed(() => cn('group/item-group flex flex-col', this.userClass()), ...(ngDevMode ? [{ debugName: "c" }] : /* istanbul ignore next */ []));
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: UiItemGroup, deps: [], target: i0.ɵɵFactoryTarget.Directive });
    static ɵdir = i0.ɵɵngDeclareDirective({ minVersion: "17.1.0", version: "21.2.27", type: UiItemGroup, isStandalone: true, selector: "[uiItemGroup]", inputs: { userClass: { classPropertyName: "userClass", publicName: "class", isSignal: true, isRequired: false, transformFunction: null } }, host: { attributes: { "role": "list" }, properties: { "class": "c()" } }, ngImport: i0 });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: UiItemGroup, decorators: [{
            type: Directive,
            args: [{ selector: '[uiItemGroup]', host: { role: 'list', '[class]': 'c()' } }]
        }], propDecorators: { userClass: [{ type: i0.Input, args: [{ isSignal: true, alias: "class", required: false }] }] } });
class UiItemSeparator {
    userClass = input('', { ...(ngDevMode ? { debugName: "userClass" } : /* istanbul ignore next */ {}), alias: 'class' });
    c = computed(() => cn('my-0 h-px w-full bg-border', this.userClass()), ...(ngDevMode ? [{ debugName: "c" }] : /* istanbul ignore next */ []));
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: UiItemSeparator, deps: [], target: i0.ɵɵFactoryTarget.Directive });
    static ɵdir = i0.ɵɵngDeclareDirective({ minVersion: "17.1.0", version: "21.2.27", type: UiItemSeparator, isStandalone: true, selector: "[uiItemSeparator]", inputs: { userClass: { classPropertyName: "userClass", publicName: "class", isSignal: true, isRequired: false, transformFunction: null } }, host: { attributes: { "role": "separator" }, properties: { "class": "c()" } }, ngImport: i0 });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: UiItemSeparator, decorators: [{
            type: Directive,
            args: [{ selector: '[uiItemSeparator]', host: { role: 'separator', '[class]': 'c()' } }]
        }], propDecorators: { userClass: [{ type: i0.Input, args: [{ isSignal: true, alias: "class", required: false }] }] } });
class UiItem {
    variant = input('default', ...(ngDevMode ? [{ debugName: "variant" }] : /* istanbul ignore next */ []));
    size = input('default', ...(ngDevMode ? [{ debugName: "size" }] : /* istanbul ignore next */ []));
    userClass = input('', { ...(ngDevMode ? { debugName: "userClass" } : /* istanbul ignore next */ {}), alias: 'class' });
    c = computed(() => cn(itemVariants({ variant: this.variant(), size: this.size() }), this.userClass()), ...(ngDevMode ? [{ debugName: "c" }] : /* istanbul ignore next */ []));
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: UiItem, deps: [], target: i0.ɵɵFactoryTarget.Directive });
    static ɵdir = i0.ɵɵngDeclareDirective({ minVersion: "17.1.0", version: "21.2.27", type: UiItem, isStandalone: true, selector: "[uiItem]", inputs: { variant: { classPropertyName: "variant", publicName: "variant", isSignal: true, isRequired: false, transformFunction: null }, size: { classPropertyName: "size", publicName: "size", isSignal: true, isRequired: false, transformFunction: null }, userClass: { classPropertyName: "userClass", publicName: "class", isSignal: true, isRequired: false, transformFunction: null } }, host: { attributes: { "role": "listitem" }, properties: { "class": "c()" } }, ngImport: i0 });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: UiItem, decorators: [{
            type: Directive,
            args: [{ selector: '[uiItem]', host: { role: 'listitem', '[class]': 'c()' } }]
        }], propDecorators: { variant: [{ type: i0.Input, args: [{ isSignal: true, alias: "variant", required: false }] }], size: [{ type: i0.Input, args: [{ isSignal: true, alias: "size", required: false }] }], userClass: [{ type: i0.Input, args: [{ isSignal: true, alias: "class", required: false }] }] } });
class UiItemMedia {
    variant = input('default', ...(ngDevMode ? [{ debugName: "variant" }] : /* istanbul ignore next */ []));
    userClass = input('', { ...(ngDevMode ? { debugName: "userClass" } : /* istanbul ignore next */ {}), alias: 'class' });
    c = computed(() => cn('flex shrink-0 items-center justify-center gap-2', this.variant() === 'icon' && 'size-8 rounded-sm border bg-muted [&_svg]:size-4', this.variant() === 'image' && 'size-10 overflow-hidden rounded-sm [&_img]:size-full [&_img]:object-cover', this.userClass()), ...(ngDevMode ? [{ debugName: "c" }] : /* istanbul ignore next */ []));
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: UiItemMedia, deps: [], target: i0.ɵɵFactoryTarget.Directive });
    static ɵdir = i0.ɵɵngDeclareDirective({ minVersion: "17.1.0", version: "21.2.27", type: UiItemMedia, isStandalone: true, selector: "[uiItemMedia]", inputs: { variant: { classPropertyName: "variant", publicName: "variant", isSignal: true, isRequired: false, transformFunction: null }, userClass: { classPropertyName: "userClass", publicName: "class", isSignal: true, isRequired: false, transformFunction: null } }, host: { properties: { "class": "c()" } }, ngImport: i0 });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: UiItemMedia, decorators: [{
            type: Directive,
            args: [{ selector: '[uiItemMedia]', host: { '[class]': 'c()' } }]
        }], propDecorators: { variant: [{ type: i0.Input, args: [{ isSignal: true, alias: "variant", required: false }] }], userClass: [{ type: i0.Input, args: [{ isSignal: true, alias: "class", required: false }] }] } });
class UiItemContent {
    userClass = input('', { ...(ngDevMode ? { debugName: "userClass" } : /* istanbul ignore next */ {}), alias: 'class' });
    c = computed(() => cn('flex flex-1 flex-col gap-1', this.userClass()), ...(ngDevMode ? [{ debugName: "c" }] : /* istanbul ignore next */ []));
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: UiItemContent, deps: [], target: i0.ɵɵFactoryTarget.Directive });
    static ɵdir = i0.ɵɵngDeclareDirective({ minVersion: "17.1.0", version: "21.2.27", type: UiItemContent, isStandalone: true, selector: "[uiItemContent]", inputs: { userClass: { classPropertyName: "userClass", publicName: "class", isSignal: true, isRequired: false, transformFunction: null } }, host: { properties: { "class": "c()" } }, ngImport: i0 });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: UiItemContent, decorators: [{
            type: Directive,
            args: [{ selector: '[uiItemContent]', host: { '[class]': 'c()' } }]
        }], propDecorators: { userClass: [{ type: i0.Input, args: [{ isSignal: true, alias: "class", required: false }] }] } });
class UiItemTitle {
    userClass = input('', { ...(ngDevMode ? { debugName: "userClass" } : /* istanbul ignore next */ {}), alias: 'class' });
    c = computed(() => cn('flex w-fit items-center gap-2 text-sm font-medium leading-snug', this.userClass()), ...(ngDevMode ? [{ debugName: "c" }] : /* istanbul ignore next */ []));
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: UiItemTitle, deps: [], target: i0.ɵɵFactoryTarget.Directive });
    static ɵdir = i0.ɵɵngDeclareDirective({ minVersion: "17.1.0", version: "21.2.27", type: UiItemTitle, isStandalone: true, selector: "[uiItemTitle]", inputs: { userClass: { classPropertyName: "userClass", publicName: "class", isSignal: true, isRequired: false, transformFunction: null } }, host: { properties: { "class": "c()" } }, ngImport: i0 });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: UiItemTitle, decorators: [{
            type: Directive,
            args: [{ selector: '[uiItemTitle]', host: { '[class]': 'c()' } }]
        }], propDecorators: { userClass: [{ type: i0.Input, args: [{ isSignal: true, alias: "class", required: false }] }] } });
class UiItemDescription {
    userClass = input('', { ...(ngDevMode ? { debugName: "userClass" } : /* istanbul ignore next */ {}), alias: 'class' });
    c = computed(() => cn('line-clamp-2 text-sm font-normal leading-normal text-muted-foreground', this.userClass()), ...(ngDevMode ? [{ debugName: "c" }] : /* istanbul ignore next */ []));
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: UiItemDescription, deps: [], target: i0.ɵɵFactoryTarget.Directive });
    static ɵdir = i0.ɵɵngDeclareDirective({ minVersion: "17.1.0", version: "21.2.27", type: UiItemDescription, isStandalone: true, selector: "[uiItemDescription]", inputs: { userClass: { classPropertyName: "userClass", publicName: "class", isSignal: true, isRequired: false, transformFunction: null } }, host: { properties: { "class": "c()" } }, ngImport: i0 });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: UiItemDescription, decorators: [{
            type: Directive,
            args: [{ selector: '[uiItemDescription]', host: { '[class]': 'c()' } }]
        }], propDecorators: { userClass: [{ type: i0.Input, args: [{ isSignal: true, alias: "class", required: false }] }] } });
class UiItemActions {
    userClass = input('', { ...(ngDevMode ? { debugName: "userClass" } : /* istanbul ignore next */ {}), alias: 'class' });
    c = computed(() => cn('flex items-center gap-2', this.userClass()), ...(ngDevMode ? [{ debugName: "c" }] : /* istanbul ignore next */ []));
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: UiItemActions, deps: [], target: i0.ɵɵFactoryTarget.Directive });
    static ɵdir = i0.ɵɵngDeclareDirective({ minVersion: "17.1.0", version: "21.2.27", type: UiItemActions, isStandalone: true, selector: "[uiItemActions]", inputs: { userClass: { classPropertyName: "userClass", publicName: "class", isSignal: true, isRequired: false, transformFunction: null } }, host: { properties: { "class": "c()" } }, ngImport: i0 });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: UiItemActions, decorators: [{
            type: Directive,
            args: [{ selector: '[uiItemActions]', host: { '[class]': 'c()' } }]
        }], propDecorators: { userClass: [{ type: i0.Input, args: [{ isSignal: true, alias: "class", required: false }] }] } });
class UiItemHeader {
    userClass = input('', { ...(ngDevMode ? { debugName: "userClass" } : /* istanbul ignore next */ {}), alias: 'class' });
    c = computed(() => cn('flex basis-full items-center justify-between gap-2', this.userClass()), ...(ngDevMode ? [{ debugName: "c" }] : /* istanbul ignore next */ []));
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: UiItemHeader, deps: [], target: i0.ɵɵFactoryTarget.Directive });
    static ɵdir = i0.ɵɵngDeclareDirective({ minVersion: "17.1.0", version: "21.2.27", type: UiItemHeader, isStandalone: true, selector: "[uiItemHeader]", inputs: { userClass: { classPropertyName: "userClass", publicName: "class", isSignal: true, isRequired: false, transformFunction: null } }, host: { properties: { "class": "c()" } }, ngImport: i0 });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: UiItemHeader, decorators: [{
            type: Directive,
            args: [{ selector: '[uiItemHeader]', host: { '[class]': 'c()' } }]
        }], propDecorators: { userClass: [{ type: i0.Input, args: [{ isSignal: true, alias: "class", required: false }] }] } });
class UiItemFooter {
    userClass = input('', { ...(ngDevMode ? { debugName: "userClass" } : /* istanbul ignore next */ {}), alias: 'class' });
    c = computed(() => cn('flex basis-full items-center justify-between gap-2', this.userClass()), ...(ngDevMode ? [{ debugName: "c" }] : /* istanbul ignore next */ []));
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: UiItemFooter, deps: [], target: i0.ɵɵFactoryTarget.Directive });
    static ɵdir = i0.ɵɵngDeclareDirective({ minVersion: "17.1.0", version: "21.2.27", type: UiItemFooter, isStandalone: true, selector: "[uiItemFooter]", inputs: { userClass: { classPropertyName: "userClass", publicName: "class", isSignal: true, isRequired: false, transformFunction: null } }, host: { properties: { "class": "c()" } }, ngImport: i0 });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: UiItemFooter, decorators: [{
            type: Directive,
            args: [{ selector: '[uiItemFooter]', host: { '[class]': 'c()' } }]
        }], propDecorators: { userClass: [{ type: i0.Input, args: [{ isSignal: true, alias: "class", required: false }] }] } });

class UiKbd {
    userClass = input('', { ...(ngDevMode ? { debugName: "userClass" } : /* istanbul ignore next */ {}), alias: 'class' });
    c = computed(() => cn('pointer-events-none inline-flex h-5 select-none items-center gap-1 rounded border bg-muted px-1.5 font-mono text-[10px] font-medium text-muted-foreground', this.userClass()), ...(ngDevMode ? [{ debugName: "c" }] : /* istanbul ignore next */ []));
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: UiKbd, deps: [], target: i0.ɵɵFactoryTarget.Directive });
    static ɵdir = i0.ɵɵngDeclareDirective({ minVersion: "17.1.0", version: "21.2.27", type: UiKbd, isStandalone: true, selector: "kbd[uiKbd]", inputs: { userClass: { classPropertyName: "userClass", publicName: "class", isSignal: true, isRequired: false, transformFunction: null } }, host: { properties: { "class": "c()" } }, ngImport: i0 });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: UiKbd, decorators: [{
            type: Directive,
            args: [{ selector: 'kbd[uiKbd]', host: { '[class]': 'c()' } }]
        }], propDecorators: { userClass: [{ type: i0.Input, args: [{ isSignal: true, alias: "class", required: false }] }] } });

class UiLabel {
    userClass = input('', { ...(ngDevMode ? { debugName: "userClass" } : /* istanbul ignore next */ {}), alias: 'class' });
    computedClass = computed(() => cn('text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70', this.userClass()), ...(ngDevMode ? [{ debugName: "computedClass" }] : /* istanbul ignore next */ []));
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: UiLabel, deps: [], target: i0.ɵɵFactoryTarget.Directive });
    static ɵdir = i0.ɵɵngDeclareDirective({ minVersion: "17.1.0", version: "21.2.27", type: UiLabel, isStandalone: true, selector: "label[uiLabel]", inputs: { userClass: { classPropertyName: "userClass", publicName: "class", isSignal: true, isRequired: false, transformFunction: null } }, host: { properties: { "class": "computedClass()" } }, ngImport: i0 });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: UiLabel, decorators: [{
            type: Directive,
            args: [{
                    selector: 'label[uiLabel]',
                    host: { '[class]': 'computedClass()' },
                }]
        }], propDecorators: { userClass: [{ type: i0.Input, args: [{ isSignal: true, alias: "class", required: false }] }] } });

class UiMarker {
    label = input.required(...(ngDevMode ? [{ debugName: "label" }] : /* istanbul ignore next */ []));
    userClass = input('', { ...(ngDevMode ? { debugName: "userClass" } : /* istanbul ignore next */ {}), alias: 'class' });
    computedClass = computed(() => cn('flex items-center my-4', this.userClass()), ...(ngDevMode ? [{ debugName: "computedClass" }] : /* istanbul ignore next */ []));
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: UiMarker, deps: [], target: i0.ɵɵFactoryTarget.Component });
    static ɵcmp = i0.ɵɵngDeclareComponent({ minVersion: "17.1.0", version: "21.2.27", type: UiMarker, isStandalone: true, selector: "ui-marker", inputs: { label: { classPropertyName: "label", publicName: "label", isSignal: true, isRequired: true, transformFunction: null }, userClass: { classPropertyName: "userClass", publicName: "class", isSignal: true, isRequired: false, transformFunction: null } }, ngImport: i0, template: `
    <div [class]="computedClass()">
      <span class="h-px flex-1 bg-border"></span>
      <span class="px-2 text-xs text-muted-foreground">{{ label() }}</span>
      <span class="h-px flex-1 bg-border"></span>
    </div>
  `, isInline: true });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: UiMarker, decorators: [{
            type: Component,
            args: [{
                    selector: 'ui-marker',
                    template: `
    <div [class]="computedClass()">
      <span class="h-px flex-1 bg-border"></span>
      <span class="px-2 text-xs text-muted-foreground">{{ label() }}</span>
      <span class="h-px flex-1 bg-border"></span>
    </div>
  `,
                }]
        }], propDecorators: { label: [{ type: i0.Input, args: [{ isSignal: true, alias: "label", required: true }] }], userClass: [{ type: i0.Input, args: [{ isSignal: true, alias: "class", required: false }] }] } });

class UiMenubar {
    userClass = input('', { ...(ngDevMode ? { debugName: "userClass" } : /* istanbul ignore next */ {}), alias: 'class' });
    c = computed(() => cn('flex h-9 items-center space-x-1 rounded-md border bg-background p-1 shadow-sm', this.userClass()), ...(ngDevMode ? [{ debugName: "c" }] : /* istanbul ignore next */ []));
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: UiMenubar, deps: [], target: i0.ɵɵFactoryTarget.Directive });
    static ɵdir = i0.ɵɵngDeclareDirective({ minVersion: "17.1.0", version: "21.2.27", type: UiMenubar, isStandalone: true, selector: "[uiMenubar]", inputs: { userClass: { classPropertyName: "userClass", publicName: "class", isSignal: true, isRequired: false, transformFunction: null } }, host: { attributes: { "role": "menubar" }, properties: { "class": "c()" } }, ngImport: i0 });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: UiMenubar, decorators: [{
            type: Directive,
            args: [{ selector: '[uiMenubar]', host: { role: 'menubar', '[class]': 'c()' } }]
        }], propDecorators: { userClass: [{ type: i0.Input, args: [{ isSignal: true, alias: "class", required: false }] }] } });

class UiMessageScroller {
    autoScrollTrigger = input(null, ...(ngDevMode ? [{ debugName: "autoScrollTrigger" }] : /* istanbul ignore next */ []));
    fadeEdges = input(true, ...(ngDevMode ? [{ debugName: "fadeEdges" }] : /* istanbul ignore next */ []));
    threshold = input(48, ...(ngDevMode ? [{ debugName: "threshold" }] : /* istanbul ignore next */ []));
    userClass = input('', { ...(ngDevMode ? { debugName: "userClass" } : /* istanbul ignore next */ {}), alias: 'class' });
    viewport = viewChild('viewport', ...(ngDevMode ? [{ debugName: "viewport" }] : /* istanbul ignore next */ []));
    isAtBottom = signal(true, ...(ngDevMode ? [{ debugName: "isAtBottom" }] : /* istanbul ignore next */ []));
    showScrollButton = computed(() => !this.isAtBottom(), ...(ngDevMode ? [{ debugName: "showScrollButton" }] : /* istanbul ignore next */ []));
    viewportClass = computed(() => cn('flex flex-col gap-3 overflow-y-auto scroll-smooth p-4', this.fadeEdges() && 'scroll-fade', this.userClass()), ...(ngDevMode ? [{ debugName: "viewportClass" }] : /* istanbul ignore next */ []));
    constructor() {
        effect(() => {
            // Re-run whenever autoScrollTrigger changes
            this.autoScrollTrigger();
            if (this.isAtBottom()) {
                queueMicrotask(() => this.scrollToBottom(false));
            }
        });
    }
    onScroll() {
        const el = this.viewport()?.nativeElement;
        if (!el)
            return;
        const distanceFromBottom = el.scrollHeight - el.scrollTop - el.clientHeight;
        this.isAtBottom.set(distanceFromBottom <= this.threshold());
    }
    scrollToBottom(smooth = true) {
        const el = this.viewport()?.nativeElement;
        if (!el)
            return;
        el.scrollTo({ top: el.scrollHeight, behavior: smooth ? 'smooth' : 'auto' });
        this.isAtBottom.set(true);
    }
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: UiMessageScroller, deps: [], target: i0.ɵɵFactoryTarget.Component });
    static ɵcmp = i0.ɵɵngDeclareComponent({ minVersion: "17.0.0", version: "21.2.27", type: UiMessageScroller, isStandalone: true, selector: "ui-message-scroller", inputs: { autoScrollTrigger: { classPropertyName: "autoScrollTrigger", publicName: "autoScrollTrigger", isSignal: true, isRequired: false, transformFunction: null }, fadeEdges: { classPropertyName: "fadeEdges", publicName: "fadeEdges", isSignal: true, isRequired: false, transformFunction: null }, threshold: { classPropertyName: "threshold", publicName: "threshold", isSignal: true, isRequired: false, transformFunction: null }, userClass: { classPropertyName: "userClass", publicName: "class", isSignal: true, isRequired: false, transformFunction: null } }, viewQueries: [{ propertyName: "viewport", first: true, predicate: ["viewport"], descendants: true, isSignal: true }], ngImport: i0, template: `
    <div class="relative flex flex-col overflow-hidden">
      <div
        #viewport
        [class]="viewportClass()"
        (scroll)="onScroll()"
      >
        <ng-content />
      </div>

      @if (showScrollButton()) {
        <button
          type="button"
          aria-label="Scroll to latest message"
          class="absolute bottom-3 left-1/2 z-10 -translate-x-1/2 inline-flex items-center gap-1 rounded-full border bg-background/95 px-3 py-1 text-xs font-medium shadow-md backdrop-blur hover:bg-accent cursor-pointer"
          (click)="scrollToBottom(true)"
        >
          ↓ New messages
        </button>
      }
    </div>
  `, isInline: true });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: UiMessageScroller, decorators: [{
            type: Component,
            args: [{
                    selector: 'ui-message-scroller',
                    template: `
    <div class="relative flex flex-col overflow-hidden">
      <div
        #viewport
        [class]="viewportClass()"
        (scroll)="onScroll()"
      >
        <ng-content />
      </div>

      @if (showScrollButton()) {
        <button
          type="button"
          aria-label="Scroll to latest message"
          class="absolute bottom-3 left-1/2 z-10 -translate-x-1/2 inline-flex items-center gap-1 rounded-full border bg-background/95 px-3 py-1 text-xs font-medium shadow-md backdrop-blur hover:bg-accent cursor-pointer"
          (click)="scrollToBottom(true)"
        >
          ↓ New messages
        </button>
      }
    </div>
  `,
                }]
        }], ctorParameters: () => [], propDecorators: { autoScrollTrigger: [{ type: i0.Input, args: [{ isSignal: true, alias: "autoScrollTrigger", required: false }] }], fadeEdges: [{ type: i0.Input, args: [{ isSignal: true, alias: "fadeEdges", required: false }] }], threshold: [{ type: i0.Input, args: [{ isSignal: true, alias: "threshold", required: false }] }], userClass: [{ type: i0.Input, args: [{ isSignal: true, alias: "class", required: false }] }], viewport: [{ type: i0.ViewChild, args: ['viewport', { isSignal: true }] }] } });

class UiMessage {
    role = input('assistant', ...(ngDevMode ? [{ debugName: "role" }] : /* istanbul ignore next */ []));
    author = input('', ...(ngDevMode ? [{ debugName: "author" }] : /* istanbul ignore next */ []));
    userClass = input('', { ...(ngDevMode ? { debugName: "userClass" } : /* istanbul ignore next */ {}), alias: 'class' });
    computedClass = computed(() => cn('rounded-xl px-4 py-3 border', this.role() === 'user' ? 'bg-primary text-primary-foreground border-transparent ml-auto max-w-[85%]' : 'bg-card text-card-foreground max-w-[90%]', this.userClass()), ...(ngDevMode ? [{ debugName: "computedClass" }] : /* istanbul ignore next */ []));
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: UiMessage, deps: [], target: i0.ɵɵFactoryTarget.Component });
    static ɵcmp = i0.ɵɵngDeclareComponent({ minVersion: "17.0.0", version: "21.2.27", type: UiMessage, isStandalone: true, selector: "ui-message", inputs: { role: { classPropertyName: "role", publicName: "role", isSignal: true, isRequired: false, transformFunction: null }, author: { classPropertyName: "author", publicName: "author", isSignal: true, isRequired: false, transformFunction: null }, userClass: { classPropertyName: "userClass", publicName: "class", isSignal: true, isRequired: false, transformFunction: null } }, ngImport: i0, template: `
    <div [class]="computedClass()">
      @if (author()) {
        <div class="text-xs font-medium text-muted-foreground mb-1">{{ author() }}</div>
      }
      <div class="text-sm"><ng-content /></div>
    </div>
  `, isInline: true });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: UiMessage, decorators: [{
            type: Component,
            args: [{
                    selector: 'ui-message',
                    template: `
    <div [class]="computedClass()">
      @if (author()) {
        <div class="text-xs font-medium text-muted-foreground mb-1">{{ author() }}</div>
      }
      <div class="text-sm"><ng-content /></div>
    </div>
  `,
                }]
        }], propDecorators: { role: [{ type: i0.Input, args: [{ isSignal: true, alias: "role", required: false }] }], author: [{ type: i0.Input, args: [{ isSignal: true, alias: "author", required: false }] }], userClass: [{ type: i0.Input, args: [{ isSignal: true, alias: "class", required: false }] }] } });

class UiNativeSelectOption {
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: UiNativeSelectOption, deps: [], target: i0.ɵɵFactoryTarget.Directive });
    static ɵdir = i0.ɵɵngDeclareDirective({ minVersion: "14.0.0", version: "21.2.27", type: UiNativeSelectOption, isStandalone: true, selector: "option[uiNativeSelectOption]", ngImport: i0 });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: UiNativeSelectOption, decorators: [{
            type: Directive,
            args: [{
                    selector: 'option[uiNativeSelectOption]',
                }]
        }] });
class UiNativeSelectOptGroup {
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: UiNativeSelectOptGroup, deps: [], target: i0.ɵɵFactoryTarget.Directive });
    static ɵdir = i0.ɵɵngDeclareDirective({ minVersion: "14.0.0", version: "21.2.27", type: UiNativeSelectOptGroup, isStandalone: true, selector: "optgroup[uiNativeSelectOptGroup]", ngImport: i0 });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: UiNativeSelectOptGroup, decorators: [{
            type: Directive,
            args: [{
                    selector: 'optgroup[uiNativeSelectOptGroup]',
                }]
        }] });
class UiNativeSelect {
    value = model('', ...(ngDevMode ? [{ debugName: "value" }] : /* istanbul ignore next */ []));
    size = input('default', ...(ngDevMode ? [{ debugName: "size" }] : /* istanbul ignore next */ []));
    disabled = input(false, ...(ngDevMode ? [{ debugName: "disabled" }] : /* istanbul ignore next */ []));
    invalid = input(false, ...(ngDevMode ? [{ debugName: "invalid" }] : /* istanbul ignore next */ []));
    userClass = input('', { ...(ngDevMode ? { debugName: "userClass" } : /* istanbul ignore next */ {}), alias: 'class' });
    formDisabled = signal(false, ...(ngDevMode ? [{ debugName: "formDisabled" }] : /* istanbul ignore next */ []));
    isDisabled = computed(() => this.disabled() || this.formDisabled(), ...(ngDevMode ? [{ debugName: "isDisabled" }] : /* istanbul ignore next */ []));
    onChange = () => { };
    onTouched = () => { };
    selectClass = computed(() => cn('w-full appearance-none rounded-md border border-input bg-background pe-9 ps-3 text-sm shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-destructive', this.size() === 'sm' ? 'h-8 text-xs' : 'h-9', this.userClass()), ...(ngDevMode ? [{ debugName: "selectClass" }] : /* istanbul ignore next */ []));
    onSelectChange(event) {
        const next = event.target.value;
        this.value.set(next);
        this.onChange(next);
    }
    writeValue(val) {
        this.value.set(val ?? '');
    }
    registerOnChange(fn) {
        this.onChange = fn;
    }
    registerOnTouched(fn) {
        this.onTouched = fn;
    }
    setDisabledState(isDisabled) {
        this.formDisabled.set(isDisabled);
    }
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: UiNativeSelect, deps: [], target: i0.ɵɵFactoryTarget.Component });
    static ɵcmp = i0.ɵɵngDeclareComponent({ minVersion: "17.1.0", version: "21.2.27", type: UiNativeSelect, isStandalone: true, selector: "ui-native-select", inputs: { value: { classPropertyName: "value", publicName: "value", isSignal: true, isRequired: false, transformFunction: null }, size: { classPropertyName: "size", publicName: "size", isSignal: true, isRequired: false, transformFunction: null }, disabled: { classPropertyName: "disabled", publicName: "disabled", isSignal: true, isRequired: false, transformFunction: null }, invalid: { classPropertyName: "invalid", publicName: "invalid", isSignal: true, isRequired: false, transformFunction: null }, userClass: { classPropertyName: "userClass", publicName: "class", isSignal: true, isRequired: false, transformFunction: null } }, outputs: { value: "valueChange" }, providers: [
            {
                provide: NG_VALUE_ACCESSOR,
                useExisting: forwardRef(() => UiNativeSelect),
                multi: true,
            },
        ], ngImport: i0, template: `
    <div class="relative inline-flex w-full items-center">
      <select
        [class]="selectClass()"
        [disabled]="isDisabled()"
        [value]="value()"
        [attr.aria-invalid]="invalid() || null"
        (change)="onSelectChange($event)"
        (blur)="onTouched()"
      >
        <ng-content />
      </select>
      <svg
        aria-hidden="true"
        class="pointer-events-none absolute end-3 h-4 w-4 text-muted-foreground opacity-60"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="2"
        stroke-linecap="round"
        stroke-linejoin="round"
      >
        <path d="m6 9 6 6 6-6" />
      </svg>
    </div>
  `, isInline: true });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: UiNativeSelect, decorators: [{
            type: Component,
            args: [{
                    selector: 'ui-native-select',
                    providers: [
                        {
                            provide: NG_VALUE_ACCESSOR,
                            useExisting: forwardRef(() => UiNativeSelect),
                            multi: true,
                        },
                    ],
                    template: `
    <div class="relative inline-flex w-full items-center">
      <select
        [class]="selectClass()"
        [disabled]="isDisabled()"
        [value]="value()"
        [attr.aria-invalid]="invalid() || null"
        (change)="onSelectChange($event)"
        (blur)="onTouched()"
      >
        <ng-content />
      </select>
      <svg
        aria-hidden="true"
        class="pointer-events-none absolute end-3 h-4 w-4 text-muted-foreground opacity-60"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="2"
        stroke-linecap="round"
        stroke-linejoin="round"
      >
        <path d="m6 9 6 6 6-6" />
      </svg>
    </div>
  `,
                }]
        }], propDecorators: { value: [{ type: i0.Input, args: [{ isSignal: true, alias: "value", required: false }] }, { type: i0.Output, args: ["valueChange"] }], size: [{ type: i0.Input, args: [{ isSignal: true, alias: "size", required: false }] }], disabled: [{ type: i0.Input, args: [{ isSignal: true, alias: "disabled", required: false }] }], invalid: [{ type: i0.Input, args: [{ isSignal: true, alias: "invalid", required: false }] }], userClass: [{ type: i0.Input, args: [{ isSignal: true, alias: "class", required: false }] }] } });

class UiNavigationMenu {
    userClass = input('', { ...(ngDevMode ? { debugName: "userClass" } : /* istanbul ignore next */ {}), alias: 'class' });
    c = computed(() => cn('relative z-10 flex max-w-max flex-1 items-center justify-center gap-1', this.userClass()), ...(ngDevMode ? [{ debugName: "c" }] : /* istanbul ignore next */ []));
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: UiNavigationMenu, deps: [], target: i0.ɵɵFactoryTarget.Directive });
    static ɵdir = i0.ɵɵngDeclareDirective({ minVersion: "17.1.0", version: "21.2.27", type: UiNavigationMenu, isStandalone: true, selector: "nav[uiNavigationMenu]", inputs: { userClass: { classPropertyName: "userClass", publicName: "class", isSignal: true, isRequired: false, transformFunction: null } }, host: { properties: { "class": "c()" } }, ngImport: i0 });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: UiNavigationMenu, decorators: [{
            type: Directive,
            args: [{ selector: 'nav[uiNavigationMenu]', host: { '[class]': 'c()' } }]
        }], propDecorators: { userClass: [{ type: i0.Input, args: [{ isSignal: true, alias: "class", required: false }] }] } });

class UiPagination {
    page = model(1, ...(ngDevMode ? [{ debugName: "page" }] : /* istanbul ignore next */ []));
    totalPages = input(1, ...(ngDevMode ? [{ debugName: "totalPages" }] : /* istanbul ignore next */ []));
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: UiPagination, deps: [], target: i0.ɵɵFactoryTarget.Component });
    static ɵcmp = i0.ɵɵngDeclareComponent({ minVersion: "17.1.0", version: "21.2.27", type: UiPagination, isStandalone: true, selector: "ui-pagination", inputs: { page: { classPropertyName: "page", publicName: "page", isSignal: true, isRequired: false, transformFunction: null }, totalPages: { classPropertyName: "totalPages", publicName: "totalPages", isSignal: true, isRequired: false, transformFunction: null } }, outputs: { page: "pageChange" }, ngImport: i0, template: `
    <nav aria-label="pagination" class="flex items-center justify-center gap-1">
      <button type="button" class="h-9 rounded-md border px-3 text-sm hover:bg-accent disabled:opacity-50 cursor-pointer" [disabled]="page() <= 1" (click)="page.set(page() - 1)">Previous</button>
      <span class="px-3 text-sm text-muted-foreground">Page {{ page() }} of {{ totalPages() }}</span>
      <button type="button" class="h-9 rounded-md border px-3 text-sm hover:bg-accent disabled:opacity-50 cursor-pointer" [disabled]="page() >= totalPages()" (click)="page.set(page() + 1)">Next</button>
    </nav>
  `, isInline: true });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: UiPagination, decorators: [{
            type: Component,
            args: [{
                    selector: 'ui-pagination',
                    template: `
    <nav aria-label="pagination" class="flex items-center justify-center gap-1">
      <button type="button" class="h-9 rounded-md border px-3 text-sm hover:bg-accent disabled:opacity-50 cursor-pointer" [disabled]="page() <= 1" (click)="page.set(page() - 1)">Previous</button>
      <span class="px-3 text-sm text-muted-foreground">Page {{ page() }} of {{ totalPages() }}</span>
      <button type="button" class="h-9 rounded-md border px-3 text-sm hover:bg-accent disabled:opacity-50 cursor-pointer" [disabled]="page() >= totalPages()" (click)="page.set(page() + 1)">Next</button>
    </nav>
  `,
                }]
        }], propDecorators: { page: [{ type: i0.Input, args: [{ isSignal: true, alias: "page", required: false }] }, { type: i0.Output, args: ["pageChange"] }], totalPages: [{ type: i0.Input, args: [{ isSignal: true, alias: "totalPages", required: false }] }] } });

class UiPopover {
    el = inject((ElementRef));
    open = model(false, ...(ngDevMode ? [{ debugName: "open" }] : /* istanbul ignore next */ []));
    align = input('end', ...(ngDevMode ? [{ debugName: "align" }] : /* istanbul ignore next */ []));
    userClass = input('', { ...(ngDevMode ? { debugName: "userClass" } : /* istanbul ignore next */ {}), alias: 'class' });
    panelClass = computed(() => cn('ui-animate-zoom absolute z-50 mt-2 w-72 rounded-md border bg-popover p-4 text-popover-foreground shadow-md outline-none', this.align() === 'start' && 'start-0', this.align() === 'center' && 'left-1/2 -translate-x-1/2', this.align() === 'end' && 'end-0', this.userClass()), ...(ngDevMode ? [{ debugName: "panelClass" }] : /* istanbul ignore next */ []));
    onDocumentClick(event) {
        if (this.open() && !this.el.nativeElement.contains(event.target)) {
            this.open.set(false);
        }
    }
    onEscape() {
        if (this.open())
            this.open.set(false);
    }
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: UiPopover, deps: [], target: i0.ɵɵFactoryTarget.Component });
    static ɵcmp = i0.ɵɵngDeclareComponent({ minVersion: "17.0.0", version: "21.2.27", type: UiPopover, isStandalone: true, selector: "ui-popover", inputs: { open: { classPropertyName: "open", publicName: "open", isSignal: true, isRequired: false, transformFunction: null }, align: { classPropertyName: "align", publicName: "align", isSignal: true, isRequired: false, transformFunction: null }, userClass: { classPropertyName: "userClass", publicName: "class", isSignal: true, isRequired: false, transformFunction: null } }, outputs: { open: "openChange" }, host: { listeners: { "document:click": "onDocumentClick($event)", "document:keydown.escape": "onEscape()" } }, ngImport: i0, template: `
    <div class="relative inline-block">
      <div (click)="open.update(v => !v)">
        <ng-content select="[popoverTrigger]" />
      </div>
      @if (open()) {
        <div [class]="panelClass()">
          <ng-content />
        </div>
      }
    </div>
  `, isInline: true });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: UiPopover, decorators: [{
            type: Component,
            args: [{
                    selector: 'ui-popover',
                    host: {
                        '(document:click)': 'onDocumentClick($event)',
                        '(document:keydown.escape)': 'onEscape()',
                    },
                    template: `
    <div class="relative inline-block">
      <div (click)="open.update(v => !v)">
        <ng-content select="[popoverTrigger]" />
      </div>
      @if (open()) {
        <div [class]="panelClass()">
          <ng-content />
        </div>
      }
    </div>
  `,
                }]
        }], propDecorators: { open: [{ type: i0.Input, args: [{ isSignal: true, alias: "open", required: false }] }, { type: i0.Output, args: ["openChange"] }], align: [{ type: i0.Input, args: [{ isSignal: true, alias: "align", required: false }] }], userClass: [{ type: i0.Input, args: [{ isSignal: true, alias: "class", required: false }] }] } });

class UiProgress {
    value = input(0, ...(ngDevMode ? [{ debugName: "value" }] : /* istanbul ignore next */ []));
    max = input(100, ...(ngDevMode ? [{ debugName: "max" }] : /* istanbul ignore next */ []));
    userClass = input('', { ...(ngDevMode ? { debugName: "userClass" } : /* istanbul ignore next */ {}), alias: 'class' });
    percentage = computed(() => Math.min(100, Math.max(0, (this.value() / this.max()) * 100)), ...(ngDevMode ? [{ debugName: "percentage" }] : /* istanbul ignore next */ []));
    containerClass = computed(() => cn('relative h-2 w-full overflow-hidden rounded-full bg-primary/20', this.userClass()), ...(ngDevMode ? [{ debugName: "containerClass" }] : /* istanbul ignore next */ []));
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: UiProgress, deps: [], target: i0.ɵɵFactoryTarget.Component });
    static ɵcmp = i0.ɵɵngDeclareComponent({ minVersion: "17.1.0", version: "21.2.27", type: UiProgress, isStandalone: true, selector: "ui-progress", inputs: { value: { classPropertyName: "value", publicName: "value", isSignal: true, isRequired: false, transformFunction: null }, max: { classPropertyName: "max", publicName: "max", isSignal: true, isRequired: false, transformFunction: null }, userClass: { classPropertyName: "userClass", publicName: "class", isSignal: true, isRequired: false, transformFunction: null } }, ngImport: i0, template: `
    <div
      role="progressbar"
      [attr.aria-valuenow]="value()"
      aria-valuemin="0"
      [attr.aria-valuemax]="max()"
      [class]="containerClass()"
    >
      <div
        class="h-full w-full flex-1 bg-primary transition-all"
        [style.transform]="'translateX(-' + (100 - percentage()) + '%)'"
      ></div>
    </div>
  `, isInline: true });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: UiProgress, decorators: [{
            type: Component,
            args: [{
                    selector: 'ui-progress',
                    template: `
    <div
      role="progressbar"
      [attr.aria-valuenow]="value()"
      aria-valuemin="0"
      [attr.aria-valuemax]="max()"
      [class]="containerClass()"
    >
      <div
        class="h-full w-full flex-1 bg-primary transition-all"
        [style.transform]="'translateX(-' + (100 - percentage()) + '%)'"
      ></div>
    </div>
  `,
                }]
        }], propDecorators: { value: [{ type: i0.Input, args: [{ isSignal: true, alias: "value", required: false }] }], max: [{ type: i0.Input, args: [{ isSignal: true, alias: "max", required: false }] }], userClass: [{ type: i0.Input, args: [{ isSignal: true, alias: "class", required: false }] }] } });

class UiQuestionnaire {
    questions = input.required(...(ngDevMode ? [{ debugName: "questions" }] : /* istanbul ignore next */ []));
    submitLabel = input('Submit', ...(ngDevMode ? [{ debugName: "submitLabel" }] : /* istanbul ignore next */ []));
    userClass = input('', { ...(ngDevMode ? { debugName: "userClass" } : /* istanbul ignore next */ {}), alias: 'class' });
    submitted = output();
    step = signal(0, ...(ngDevMode ? [{ debugName: "step" }] : /* istanbul ignore next */ []));
    answers = signal({}, ...(ngDevMode ? [{ debugName: "answers" }] : /* istanbul ignore next */ []));
    currentQuestion = computed(() => this.questions()[this.step()] ?? null, ...(ngDevMode ? [{ debugName: "currentQuestion" }] : /* istanbul ignore next */ []));
    progressPercent = computed(() => {
        const total = this.questions().length;
        return total ? Math.round(((this.step() + 1) / total) * 100) : 0;
    }, ...(ngDevMode ? [{ debugName: "progressPercent" }] : /* istanbul ignore next */ []));
    canProceed = computed(() => {
        const q = this.currentQuestion();
        if (!q || !q.required)
            return true;
        const val = this.answers()[q.id];
        if (Array.isArray(val))
            return val.length > 0;
        return val !== undefined && val !== '';
    }, ...(ngDevMode ? [{ debugName: "canProceed" }] : /* istanbul ignore next */ []));
    containerClass = computed(() => cn('w-full rounded-xl border bg-card p-6 text-card-foreground shadow-sm', this.userClass()), ...(ngDevMode ? [{ debugName: "containerClass" }] : /* istanbul ignore next */ []));
    ratingScale(max) {
        return Array.from({ length: max }, (_, i) => i + 1);
    }
    textAnswer(id) {
        const val = this.answers()[id];
        return typeof val === 'string' ? val : '';
    }
    isMultiSelected(id, opt) {
        const val = this.answers()[id];
        return Array.isArray(val) && val.includes(opt);
    }
    setAnswer(id, value) {
        this.answers.update((curr) => ({ ...curr, [id]: value }));
    }
    toggleMulti(id, opt) {
        this.answers.update((curr) => {
            const existing = Array.isArray(curr[id]) ? curr[id] : [];
            const next = existing.includes(opt)
                ? existing.filter((x) => x !== opt)
                : [...existing, opt];
            return { ...curr, [id]: next };
        });
    }
    prev() {
        this.step.update((s) => Math.max(0, s - 1));
    }
    next() {
        this.step.update((s) => Math.min(this.questions().length - 1, s + 1));
    }
    submit() {
        this.submitted.emit(this.answers());
    }
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: UiQuestionnaire, deps: [], target: i0.ɵɵFactoryTarget.Component });
    static ɵcmp = i0.ɵɵngDeclareComponent({ minVersion: "17.0.0", version: "21.2.27", type: UiQuestionnaire, isStandalone: true, selector: "ui-questionnaire", inputs: { questions: { classPropertyName: "questions", publicName: "questions", isSignal: true, isRequired: true, transformFunction: null }, submitLabel: { classPropertyName: "submitLabel", publicName: "submitLabel", isSignal: true, isRequired: false, transformFunction: null }, userClass: { classPropertyName: "userClass", publicName: "class", isSignal: true, isRequired: false, transformFunction: null } }, outputs: { submitted: "submitted" }, ngImport: i0, template: `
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
  `, isInline: true });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: UiQuestionnaire, decorators: [{
            type: Component,
            args: [{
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
                }]
        }], propDecorators: { questions: [{ type: i0.Input, args: [{ isSignal: true, alias: "questions", required: true }] }], submitLabel: [{ type: i0.Input, args: [{ isSignal: true, alias: "submitLabel", required: false }] }], userClass: [{ type: i0.Input, args: [{ isSignal: true, alias: "class", required: false }] }], submitted: [{ type: i0.Output, args: ["submitted"] }] } });

class UiRadioGroup {
    options = input.required(...(ngDevMode ? [{ debugName: "options" }] : /* istanbul ignore next */ []));
    name = input('ui-radio', ...(ngDevMode ? [{ debugName: "name" }] : /* istanbul ignore next */ []));
    value = model('', ...(ngDevMode ? [{ debugName: "value" }] : /* istanbul ignore next */ []));
    disabled = input(false, ...(ngDevMode ? [{ debugName: "disabled" }] : /* istanbul ignore next */ []));
    userClass = input('', { ...(ngDevMode ? { debugName: "userClass" } : /* istanbul ignore next */ {}), alias: 'class' });
    formDisabled = signal(false, ...(ngDevMode ? [{ debugName: "formDisabled" }] : /* istanbul ignore next */ []));
    isDisabled = computed(() => this.disabled() || this.formDisabled(), ...(ngDevMode ? [{ debugName: "isDisabled" }] : /* istanbul ignore next */ []));
    onChange = () => { };
    onTouched = () => { };
    groupClass = computed(() => cn('grid gap-2', this.userClass()), ...(ngDevMode ? [{ debugName: "groupClass" }] : /* istanbul ignore next */ []));
    select(val) {
        this.value.set(val);
        this.onChange(val);
        this.onTouched();
    }
    writeValue(val) {
        this.value.set(val ?? '');
    }
    registerOnChange(fn) {
        this.onChange = fn;
    }
    registerOnTouched(fn) {
        this.onTouched = fn;
    }
    setDisabledState(isDisabled) {
        this.formDisabled.set(isDisabled);
    }
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: UiRadioGroup, deps: [], target: i0.ɵɵFactoryTarget.Component });
    static ɵcmp = i0.ɵɵngDeclareComponent({ minVersion: "17.0.0", version: "21.2.27", type: UiRadioGroup, isStandalone: true, selector: "ui-radio-group", inputs: { options: { classPropertyName: "options", publicName: "options", isSignal: true, isRequired: true, transformFunction: null }, name: { classPropertyName: "name", publicName: "name", isSignal: true, isRequired: false, transformFunction: null }, value: { classPropertyName: "value", publicName: "value", isSignal: true, isRequired: false, transformFunction: null }, disabled: { classPropertyName: "disabled", publicName: "disabled", isSignal: true, isRequired: false, transformFunction: null }, userClass: { classPropertyName: "userClass", publicName: "class", isSignal: true, isRequired: false, transformFunction: null } }, outputs: { value: "valueChange" }, providers: [
            {
                provide: NG_VALUE_ACCESSOR,
                useExisting: forwardRef(() => UiRadioGroup),
                multi: true,
            },
        ], ngImport: i0, template: `
    <div role="radiogroup" [class]="groupClass()">
      @for (opt of options(); track opt.value) {
        <label
          class="flex items-center gap-2 text-sm cursor-pointer"
          [class.opacity-50]="isDisabled() || opt.disabled"
          [class.cursor-not-allowed]="isDisabled() || opt.disabled"
        >
          <input
            type="radio"
            class="h-4 w-4 accent-primary"
            [name]="name()"
            [value]="opt.value"
            [disabled]="isDisabled() || !!opt.disabled"
            [checked]="value() === opt.value"
            (change)="select(opt.value)"
            (blur)="onTouched()"
          />
          <span>{{ opt.label }}</span>
        </label>
      }
    </div>
  `, isInline: true });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: UiRadioGroup, decorators: [{
            type: Component,
            args: [{
                    selector: 'ui-radio-group',
                    providers: [
                        {
                            provide: NG_VALUE_ACCESSOR,
                            useExisting: forwardRef(() => UiRadioGroup),
                            multi: true,
                        },
                    ],
                    template: `
    <div role="radiogroup" [class]="groupClass()">
      @for (opt of options(); track opt.value) {
        <label
          class="flex items-center gap-2 text-sm cursor-pointer"
          [class.opacity-50]="isDisabled() || opt.disabled"
          [class.cursor-not-allowed]="isDisabled() || opt.disabled"
        >
          <input
            type="radio"
            class="h-4 w-4 accent-primary"
            [name]="name()"
            [value]="opt.value"
            [disabled]="isDisabled() || !!opt.disabled"
            [checked]="value() === opt.value"
            (change)="select(opt.value)"
            (blur)="onTouched()"
          />
          <span>{{ opt.label }}</span>
        </label>
      }
    </div>
  `,
                }]
        }], propDecorators: { options: [{ type: i0.Input, args: [{ isSignal: true, alias: "options", required: true }] }], name: [{ type: i0.Input, args: [{ isSignal: true, alias: "name", required: false }] }], value: [{ type: i0.Input, args: [{ isSignal: true, alias: "value", required: false }] }, { type: i0.Output, args: ["valueChange"] }], disabled: [{ type: i0.Input, args: [{ isSignal: true, alias: "disabled", required: false }] }], userClass: [{ type: i0.Input, args: [{ isSignal: true, alias: "class", required: false }] }] } });

class UiResizablePanel {
    userClass = input('', { ...(ngDevMode ? { debugName: "userClass" } : /* istanbul ignore next */ {}), alias: 'class' });
    c = computed(() => cn('resize overflow-auto rounded-md border p-4', this.userClass()), ...(ngDevMode ? [{ debugName: "c" }] : /* istanbul ignore next */ []));
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: UiResizablePanel, deps: [], target: i0.ɵɵFactoryTarget.Directive });
    static ɵdir = i0.ɵɵngDeclareDirective({ minVersion: "17.1.0", version: "21.2.27", type: UiResizablePanel, isStandalone: true, selector: "[uiResizablePanel]", inputs: { userClass: { classPropertyName: "userClass", publicName: "class", isSignal: true, isRequired: false, transformFunction: null } }, host: { properties: { "class": "c()" } }, ngImport: i0 });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: UiResizablePanel, decorators: [{
            type: Directive,
            args: [{ selector: '[uiResizablePanel]', host: { '[class]': 'c()' } }]
        }], propDecorators: { userClass: [{ type: i0.Input, args: [{ isSignal: true, alias: "class", required: false }] }] } });

class UiScrollArea {
    fade = input(false, ...(ngDevMode ? [{ debugName: "fade" }] : /* istanbul ignore next */ []));
    userClass = input('', { ...(ngDevMode ? { debugName: "userClass" } : /* istanbul ignore next */ {}), alias: 'class' });
    c = computed(() => cn('relative overflow-auto', this.fade() && 'scroll-fade', this.userClass()), ...(ngDevMode ? [{ debugName: "c" }] : /* istanbul ignore next */ []));
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: UiScrollArea, deps: [], target: i0.ɵɵFactoryTarget.Directive });
    static ɵdir = i0.ɵɵngDeclareDirective({ minVersion: "17.1.0", version: "21.2.27", type: UiScrollArea, isStandalone: true, selector: "[uiScrollArea]", inputs: { fade: { classPropertyName: "fade", publicName: "fade", isSignal: true, isRequired: false, transformFunction: null }, userClass: { classPropertyName: "userClass", publicName: "class", isSignal: true, isRequired: false, transformFunction: null } }, host: { properties: { "class": "c()" } }, ngImport: i0 });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: UiScrollArea, decorators: [{
            type: Directive,
            args: [{ selector: '[uiScrollArea]', host: { '[class]': 'c()' } }]
        }], propDecorators: { fade: [{ type: i0.Input, args: [{ isSignal: true, alias: "fade", required: false }] }], userClass: [{ type: i0.Input, args: [{ isSignal: true, alias: "class", required: false }] }] } });

class UiSelect {
    options = input.required(...(ngDevMode ? [{ debugName: "options" }] : /* istanbul ignore next */ []));
    value = model('', ...(ngDevMode ? [{ debugName: "value" }] : /* istanbul ignore next */ []));
    placeholder = input('', ...(ngDevMode ? [{ debugName: "placeholder" }] : /* istanbul ignore next */ []));
    disabled = input(false, ...(ngDevMode ? [{ debugName: "disabled" }] : /* istanbul ignore next */ []));
    userClass = input('', { ...(ngDevMode ? { debugName: "userClass" } : /* istanbul ignore next */ {}), alias: 'class' });
    formDisabled = signal(false, ...(ngDevMode ? [{ debugName: "formDisabled" }] : /* istanbul ignore next */ []));
    isDisabled = computed(() => this.disabled() || this.formDisabled(), ...(ngDevMode ? [{ debugName: "isDisabled" }] : /* istanbul ignore next */ []));
    onChange = () => { };
    onTouched = () => { };
    computedClass = computed(() => cn('flex h-9 w-full items-center justify-between rounded-md border border-input bg-background px-3 py-1 text-sm shadow-sm focus:outline-none focus:ring-1 focus:ring-ring disabled:cursor-not-allowed disabled:opacity-50', this.userClass()), ...(ngDevMode ? [{ debugName: "computedClass" }] : /* istanbul ignore next */ []));
    onSelectChange(event) {
        const next = event.target.value;
        this.value.set(next);
        this.onChange(next);
    }
    writeValue(val) {
        this.value.set(val ?? '');
    }
    registerOnChange(fn) {
        this.onChange = fn;
    }
    registerOnTouched(fn) {
        this.onTouched = fn;
    }
    setDisabledState(isDisabled) {
        this.formDisabled.set(isDisabled);
    }
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: UiSelect, deps: [], target: i0.ɵɵFactoryTarget.Component });
    static ɵcmp = i0.ɵɵngDeclareComponent({ minVersion: "17.0.0", version: "21.2.27", type: UiSelect, isStandalone: true, selector: "ui-select", inputs: { options: { classPropertyName: "options", publicName: "options", isSignal: true, isRequired: true, transformFunction: null }, value: { classPropertyName: "value", publicName: "value", isSignal: true, isRequired: false, transformFunction: null }, placeholder: { classPropertyName: "placeholder", publicName: "placeholder", isSignal: true, isRequired: false, transformFunction: null }, disabled: { classPropertyName: "disabled", publicName: "disabled", isSignal: true, isRequired: false, transformFunction: null }, userClass: { classPropertyName: "userClass", publicName: "class", isSignal: true, isRequired: false, transformFunction: null } }, outputs: { value: "valueChange" }, providers: [
            {
                provide: NG_VALUE_ACCESSOR,
                useExisting: forwardRef(() => UiSelect),
                multi: true,
            },
        ], ngImport: i0, template: `
    <select
      [class]="computedClass()"
      [disabled]="isDisabled()"
      [value]="value()"
      (change)="onSelectChange($event)"
      (blur)="onTouched()"
    >
      @if (placeholder()) {
        <option value="" disabled>{{ placeholder() }}</option>
      }
      @for (opt of options(); track opt.value) {
        <option [value]="opt.value" [disabled]="!!opt.disabled">{{ opt.label }}</option>
      }
    </select>
  `, isInline: true });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: UiSelect, decorators: [{
            type: Component,
            args: [{
                    selector: 'ui-select',
                    providers: [
                        {
                            provide: NG_VALUE_ACCESSOR,
                            useExisting: forwardRef(() => UiSelect),
                            multi: true,
                        },
                    ],
                    template: `
    <select
      [class]="computedClass()"
      [disabled]="isDisabled()"
      [value]="value()"
      (change)="onSelectChange($event)"
      (blur)="onTouched()"
    >
      @if (placeholder()) {
        <option value="" disabled>{{ placeholder() }}</option>
      }
      @for (opt of options(); track opt.value) {
        <option [value]="opt.value" [disabled]="!!opt.disabled">{{ opt.label }}</option>
      }
    </select>
  `,
                }]
        }], propDecorators: { options: [{ type: i0.Input, args: [{ isSignal: true, alias: "options", required: true }] }], value: [{ type: i0.Input, args: [{ isSignal: true, alias: "value", required: false }] }, { type: i0.Output, args: ["valueChange"] }], placeholder: [{ type: i0.Input, args: [{ isSignal: true, alias: "placeholder", required: false }] }], disabled: [{ type: i0.Input, args: [{ isSignal: true, alias: "disabled", required: false }] }], userClass: [{ type: i0.Input, args: [{ isSignal: true, alias: "class", required: false }] }] } });

class UiSeparator {
    orientation = input('horizontal', ...(ngDevMode ? [{ debugName: "orientation" }] : /* istanbul ignore next */ []));
    decorative = input(true, ...(ngDevMode ? [{ debugName: "decorative" }] : /* istanbul ignore next */ []));
    userClass = input('', { ...(ngDevMode ? { debugName: "userClass" } : /* istanbul ignore next */ {}), alias: 'class' });
    computedClass = computed(() => cn('shrink-0 bg-border', this.orientation() === 'horizontal' ? 'h-[1px] w-full' : 'h-full w-[1px]', this.userClass()), ...(ngDevMode ? [{ debugName: "computedClass" }] : /* istanbul ignore next */ []));
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: UiSeparator, deps: [], target: i0.ɵɵFactoryTarget.Component });
    static ɵcmp = i0.ɵɵngDeclareComponent({ minVersion: "17.1.0", version: "21.2.27", type: UiSeparator, isStandalone: true, selector: "ui-separator", inputs: { orientation: { classPropertyName: "orientation", publicName: "orientation", isSignal: true, isRequired: false, transformFunction: null }, decorative: { classPropertyName: "decorative", publicName: "decorative", isSignal: true, isRequired: false, transformFunction: null }, userClass: { classPropertyName: "userClass", publicName: "class", isSignal: true, isRequired: false, transformFunction: null } }, host: { properties: { "attr.role": "decorative() ? \"none\" : \"separator\"", "attr.aria-orientation": "orientation()", "class": "computedClass()" } }, ngImport: i0, template: '', isInline: true });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: UiSeparator, decorators: [{
            type: Component,
            args: [{
                    selector: 'ui-separator',
                    template: '',
                    host: {
                        '[attr.role]': 'decorative() ? "none" : "separator"',
                        '[attr.aria-orientation]': 'orientation()',
                        '[class]': 'computedClass()',
                    },
                }]
        }], propDecorators: { orientation: [{ type: i0.Input, args: [{ isSignal: true, alias: "orientation", required: false }] }], decorative: [{ type: i0.Input, args: [{ isSignal: true, alias: "decorative", required: false }] }], userClass: [{ type: i0.Input, args: [{ isSignal: true, alias: "class", required: false }] }] } });

class UiSheet {
    open = model(false, ...(ngDevMode ? [{ debugName: "open" }] : /* istanbul ignore next */ []));
    side = input('right', ...(ngDevMode ? [{ debugName: "side" }] : /* istanbul ignore next */ []));
    userClass = input('', { ...(ngDevMode ? { debugName: "userClass" } : /* istanbul ignore next */ {}), alias: 'class' });
    panelClass = computed(() => cn('fixed z-50 border bg-background p-6 shadow-lg transition', this.side() === 'right' && 'inset-y-0 right-0 w-3/4 max-w-sm border-l', this.side() === 'left' && 'inset-y-0 left-0 w-3/4 max-w-sm border-r', this.side() === 'top' && 'inset-x-0 top-0 border-b', this.side() === 'bottom' && 'inset-x-0 bottom-0 border-t', this.userClass()), ...(ngDevMode ? [{ debugName: "panelClass" }] : /* istanbul ignore next */ []));
    onEscape() {
        if (this.open())
            this.open.set(false);
    }
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: UiSheet, deps: [], target: i0.ɵɵFactoryTarget.Component });
    static ɵcmp = i0.ɵɵngDeclareComponent({ minVersion: "17.0.0", version: "21.2.27", type: UiSheet, isStandalone: true, selector: "ui-sheet", inputs: { open: { classPropertyName: "open", publicName: "open", isSignal: true, isRequired: false, transformFunction: null }, side: { classPropertyName: "side", publicName: "side", isSignal: true, isRequired: false, transformFunction: null }, userClass: { classPropertyName: "userClass", publicName: "class", isSignal: true, isRequired: false, transformFunction: null } }, outputs: { open: "openChange" }, host: { listeners: { "document:keydown.escape": "onEscape()" } }, ngImport: i0, template: `
    @if (open()) {
      <div class="ui-animate-fade fixed inset-0 z-50 bg-black/80" (click)="open.set(false)">
        <div role="dialog" aria-modal="true" [class]="panelClass()" (click)="$event.stopPropagation()">
          <button
            type="button"
            aria-label="Close"
            class="absolute end-4 top-4 rounded-sm opacity-70 hover:opacity-100 cursor-pointer"
            (click)="open.set(false)"
          >
            ✕
          </button>
          <ng-content />
        </div>
      </div>
    }
  `, isInline: true });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: UiSheet, decorators: [{
            type: Component,
            args: [{
                    selector: 'ui-sheet',
                    host: {
                        '(document:keydown.escape)': 'onEscape()',
                    },
                    template: `
    @if (open()) {
      <div class="ui-animate-fade fixed inset-0 z-50 bg-black/80" (click)="open.set(false)">
        <div role="dialog" aria-modal="true" [class]="panelClass()" (click)="$event.stopPropagation()">
          <button
            type="button"
            aria-label="Close"
            class="absolute end-4 top-4 rounded-sm opacity-70 hover:opacity-100 cursor-pointer"
            (click)="open.set(false)"
          >
            ✕
          </button>
          <ng-content />
        </div>
      </div>
    }
  `,
                }]
        }], propDecorators: { open: [{ type: i0.Input, args: [{ isSignal: true, alias: "open", required: false }] }, { type: i0.Output, args: ["openChange"] }], side: [{ type: i0.Input, args: [{ isSignal: true, alias: "side", required: false }] }], userClass: [{ type: i0.Input, args: [{ isSignal: true, alias: "class", required: false }] }] } });

class UiSidebar {
    collapsed = model(false, ...(ngDevMode ? [{ debugName: "collapsed" }] : /* istanbul ignore next */ []));
    userClass = input('', { ...(ngDevMode ? { debugName: "userClass" } : /* istanbul ignore next */ {}), alias: 'class' });
    asideClass = computed(() => cn('flex h-full flex-col border-r bg-background transition-all duration-200', this.collapsed() ? 'w-16 p-2' : 'w-64 p-4', this.userClass()), ...(ngDevMode ? [{ debugName: "asideClass" }] : /* istanbul ignore next */ []));
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: UiSidebar, deps: [], target: i0.ɵɵFactoryTarget.Component });
    static ɵcmp = i0.ɵɵngDeclareComponent({ minVersion: "17.1.0", version: "21.2.27", type: UiSidebar, isStandalone: true, selector: "ui-sidebar", inputs: { collapsed: { classPropertyName: "collapsed", publicName: "collapsed", isSignal: true, isRequired: false, transformFunction: null }, userClass: { classPropertyName: "userClass", publicName: "class", isSignal: true, isRequired: false, transformFunction: null } }, outputs: { collapsed: "collapsedChange" }, ngImport: i0, template: `
    <aside [class]="asideClass()">
      <ng-content />
    </aside>
  `, isInline: true });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: UiSidebar, decorators: [{
            type: Component,
            args: [{
                    selector: 'ui-sidebar',
                    template: `
    <aside [class]="asideClass()">
      <ng-content />
    </aside>
  `,
                }]
        }], propDecorators: { collapsed: [{ type: i0.Input, args: [{ isSignal: true, alias: "collapsed", required: false }] }, { type: i0.Output, args: ["collapsedChange"] }], userClass: [{ type: i0.Input, args: [{ isSignal: true, alias: "class", required: false }] }] } });

class UiSkeleton {
    userClass = input('', { ...(ngDevMode ? { debugName: "userClass" } : /* istanbul ignore next */ {}), alias: 'class' });
    computedClass = computed(() => cn('animate-pulse rounded-md bg-primary/10 block', this.userClass()), ...(ngDevMode ? [{ debugName: "computedClass" }] : /* istanbul ignore next */ []));
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: UiSkeleton, deps: [], target: i0.ɵɵFactoryTarget.Component });
    static ɵcmp = i0.ɵɵngDeclareComponent({ minVersion: "17.1.0", version: "21.2.27", type: UiSkeleton, isStandalone: true, selector: "ui-skeleton", inputs: { userClass: { classPropertyName: "userClass", publicName: "class", isSignal: true, isRequired: false, transformFunction: null } }, host: { properties: { "class": "computedClass()" } }, ngImport: i0, template: '', isInline: true });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: UiSkeleton, decorators: [{
            type: Component,
            args: [{
                    selector: 'ui-skeleton',
                    template: '',
                    host: {
                        '[class]': 'computedClass()',
                    },
                }]
        }], propDecorators: { userClass: [{ type: i0.Input, args: [{ isSignal: true, alias: "class", required: false }] }] } });

class UiSlider {
    value = model(50, ...(ngDevMode ? [{ debugName: "value" }] : /* istanbul ignore next */ []));
    min = input(0, ...(ngDevMode ? [{ debugName: "min" }] : /* istanbul ignore next */ []));
    max = input(100, ...(ngDevMode ? [{ debugName: "max" }] : /* istanbul ignore next */ []));
    step = input(1, ...(ngDevMode ? [{ debugName: "step" }] : /* istanbul ignore next */ []));
    disabled = input(false, ...(ngDevMode ? [{ debugName: "disabled" }] : /* istanbul ignore next */ []));
    userClass = input('', { ...(ngDevMode ? { debugName: "userClass" } : /* istanbul ignore next */ {}), alias: 'class' });
    formDisabled = signal(false, ...(ngDevMode ? [{ debugName: "formDisabled" }] : /* istanbul ignore next */ []));
    isDisabled = computed(() => this.disabled() || this.formDisabled(), ...(ngDevMode ? [{ debugName: "isDisabled" }] : /* istanbul ignore next */ []));
    onChange = () => { };
    onTouched = () => { };
    computedClass = computed(() => cn('w-full h-2 rounded-lg appearance-none cursor-pointer bg-primary/20 accent-primary disabled:cursor-not-allowed disabled:opacity-50', this.userClass()), ...(ngDevMode ? [{ debugName: "computedClass" }] : /* istanbul ignore next */ []));
    onSlide(event) {
        const next = Number(event.target.value);
        this.value.set(next);
        this.onChange(next);
    }
    writeValue(val) {
        this.value.set(val ?? this.min());
    }
    registerOnChange(fn) {
        this.onChange = fn;
    }
    registerOnTouched(fn) {
        this.onTouched = fn;
    }
    setDisabledState(isDisabled) {
        this.formDisabled.set(isDisabled);
    }
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: UiSlider, deps: [], target: i0.ɵɵFactoryTarget.Component });
    static ɵcmp = i0.ɵɵngDeclareComponent({ minVersion: "17.1.0", version: "21.2.27", type: UiSlider, isStandalone: true, selector: "ui-slider", inputs: { value: { classPropertyName: "value", publicName: "value", isSignal: true, isRequired: false, transformFunction: null }, min: { classPropertyName: "min", publicName: "min", isSignal: true, isRequired: false, transformFunction: null }, max: { classPropertyName: "max", publicName: "max", isSignal: true, isRequired: false, transformFunction: null }, step: { classPropertyName: "step", publicName: "step", isSignal: true, isRequired: false, transformFunction: null }, disabled: { classPropertyName: "disabled", publicName: "disabled", isSignal: true, isRequired: false, transformFunction: null }, userClass: { classPropertyName: "userClass", publicName: "class", isSignal: true, isRequired: false, transformFunction: null } }, outputs: { value: "valueChange" }, providers: [
            {
                provide: NG_VALUE_ACCESSOR,
                useExisting: forwardRef(() => UiSlider),
                multi: true,
            },
        ], ngImport: i0, template: `
    <input
      type="range"
      [class]="computedClass()"
      [min]="min()"
      [max]="max()"
      [step]="step()"
      [disabled]="isDisabled()"
      [value]="value()"
      (input)="onSlide($event)"
      (blur)="onTouched()"
    />
  `, isInline: true });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: UiSlider, decorators: [{
            type: Component,
            args: [{
                    selector: 'ui-slider',
                    providers: [
                        {
                            provide: NG_VALUE_ACCESSOR,
                            useExisting: forwardRef(() => UiSlider),
                            multi: true,
                        },
                    ],
                    template: `
    <input
      type="range"
      [class]="computedClass()"
      [min]="min()"
      [max]="max()"
      [step]="step()"
      [disabled]="isDisabled()"
      [value]="value()"
      (input)="onSlide($event)"
      (blur)="onTouched()"
    />
  `,
                }]
        }], propDecorators: { value: [{ type: i0.Input, args: [{ isSignal: true, alias: "value", required: false }] }, { type: i0.Output, args: ["valueChange"] }], min: [{ type: i0.Input, args: [{ isSignal: true, alias: "min", required: false }] }], max: [{ type: i0.Input, args: [{ isSignal: true, alias: "max", required: false }] }], step: [{ type: i0.Input, args: [{ isSignal: true, alias: "step", required: false }] }], disabled: [{ type: i0.Input, args: [{ isSignal: true, alias: "disabled", required: false }] }], userClass: [{ type: i0.Input, args: [{ isSignal: true, alias: "class", required: false }] }] } });

class UiSpinner {
    userClass = input('', { ...(ngDevMode ? { debugName: "userClass" } : /* istanbul ignore next */ {}), alias: 'class' });
    c = computed(() => cn('inline-block h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent', this.userClass()), ...(ngDevMode ? [{ debugName: "c" }] : /* istanbul ignore next */ []));
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: UiSpinner, deps: [], target: i0.ɵɵFactoryTarget.Component });
    static ɵcmp = i0.ɵɵngDeclareComponent({ minVersion: "17.1.0", version: "21.2.27", type: UiSpinner, isStandalone: true, selector: "ui-spinner", inputs: { userClass: { classPropertyName: "userClass", publicName: "class", isSignal: true, isRequired: false, transformFunction: null } }, ngImport: i0, template: `<span role="status" aria-label="Loading" [class]="c()"></span>`, isInline: true });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: UiSpinner, decorators: [{
            type: Component,
            args: [{
                    selector: 'ui-spinner',
                    template: `<span role="status" aria-label="Loading" [class]="c()"></span>`,
                }]
        }], propDecorators: { userClass: [{ type: i0.Input, args: [{ isSignal: true, alias: "class", required: false }] }] } });

class UiSwitch {
    checked = model(false, ...(ngDevMode ? [{ debugName: "checked" }] : /* istanbul ignore next */ []));
    disabled = input(false, ...(ngDevMode ? [{ debugName: "disabled" }] : /* istanbul ignore next */ []));
    userClass = input('', { ...(ngDevMode ? { debugName: "userClass" } : /* istanbul ignore next */ {}), alias: 'class' });
    formDisabled = signal(false, ...(ngDevMode ? [{ debugName: "formDisabled" }] : /* istanbul ignore next */ []));
    isDisabled = computed(() => this.disabled() || this.formDisabled(), ...(ngDevMode ? [{ debugName: "isDisabled" }] : /* istanbul ignore next */ []));
    onChange = () => { };
    onTouched = () => { };
    buttonClass = computed(() => cn('peer inline-flex h-5 w-9 shrink-0 cursor-pointer items-center rounded-full border-2 border-transparent shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50', this.checked() ? 'bg-primary' : 'bg-input', this.userClass()), ...(ngDevMode ? [{ debugName: "buttonClass" }] : /* istanbul ignore next */ []));
    thumbClass = computed(() => cn('pointer-events-none block h-4 w-4 rounded-full bg-background shadow-lg ring-0 transition-transform', this.checked() ? 'translate-x-4 rtl:-translate-x-4' : 'translate-x-0'), ...(ngDevMode ? [{ debugName: "thumbClass" }] : /* istanbul ignore next */ []));
    toggle() {
        if (this.isDisabled())
            return;
        const next = !this.checked();
        this.checked.set(next);
        this.onChange(next);
        this.onTouched();
    }
    writeValue(val) {
        this.checked.set(Boolean(val));
    }
    registerOnChange(fn) {
        this.onChange = fn;
    }
    registerOnTouched(fn) {
        this.onTouched = fn;
    }
    setDisabledState(isDisabled) {
        this.formDisabled.set(isDisabled);
    }
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: UiSwitch, deps: [], target: i0.ɵɵFactoryTarget.Component });
    static ɵcmp = i0.ɵɵngDeclareComponent({ minVersion: "17.1.0", version: "21.2.27", type: UiSwitch, isStandalone: true, selector: "ui-switch", inputs: { checked: { classPropertyName: "checked", publicName: "checked", isSignal: true, isRequired: false, transformFunction: null }, disabled: { classPropertyName: "disabled", publicName: "disabled", isSignal: true, isRequired: false, transformFunction: null }, userClass: { classPropertyName: "userClass", publicName: "class", isSignal: true, isRequired: false, transformFunction: null } }, outputs: { checked: "checkedChange" }, providers: [
            {
                provide: NG_VALUE_ACCESSOR,
                useExisting: forwardRef(() => UiSwitch),
                multi: true,
            },
        ], ngImport: i0, template: `
    <button
      type="button"
      role="switch"
      [attr.aria-checked]="checked()"
      [disabled]="isDisabled()"
      [class]="buttonClass()"
      (click)="toggle()"
      (blur)="onTouched()"
    >
      <span [class]="thumbClass()"></span>
    </button>
  `, isInline: true });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: UiSwitch, decorators: [{
            type: Component,
            args: [{
                    selector: 'ui-switch',
                    providers: [
                        {
                            provide: NG_VALUE_ACCESSOR,
                            useExisting: forwardRef(() => UiSwitch),
                            multi: true,
                        },
                    ],
                    template: `
    <button
      type="button"
      role="switch"
      [attr.aria-checked]="checked()"
      [disabled]="isDisabled()"
      [class]="buttonClass()"
      (click)="toggle()"
      (blur)="onTouched()"
    >
      <span [class]="thumbClass()"></span>
    </button>
  `,
                }]
        }], propDecorators: { checked: [{ type: i0.Input, args: [{ isSignal: true, alias: "checked", required: false }] }, { type: i0.Output, args: ["checkedChange"] }], disabled: [{ type: i0.Input, args: [{ isSignal: true, alias: "disabled", required: false }] }], userClass: [{ type: i0.Input, args: [{ isSignal: true, alias: "class", required: false }] }] } });

class UiTable {
    userClass = input('', { ...(ngDevMode ? { debugName: "userClass" } : /* istanbul ignore next */ {}), alias: 'class' });
    c = computed(() => cn('w-full caption-bottom text-sm', this.userClass()), ...(ngDevMode ? [{ debugName: "c" }] : /* istanbul ignore next */ []));
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: UiTable, deps: [], target: i0.ɵɵFactoryTarget.Directive });
    static ɵdir = i0.ɵɵngDeclareDirective({ minVersion: "17.1.0", version: "21.2.27", type: UiTable, isStandalone: true, selector: "table[uiTable]", inputs: { userClass: { classPropertyName: "userClass", publicName: "class", isSignal: true, isRequired: false, transformFunction: null } }, host: { properties: { "class": "c()" } }, ngImport: i0 });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: UiTable, decorators: [{
            type: Directive,
            args: [{ selector: 'table[uiTable]', host: { '[class]': 'c()' } }]
        }], propDecorators: { userClass: [{ type: i0.Input, args: [{ isSignal: true, alias: "class", required: false }] }] } });
class UiTableHeader {
    userClass = input('', { ...(ngDevMode ? { debugName: "userClass" } : /* istanbul ignore next */ {}), alias: 'class' });
    c = computed(() => cn('[&_tr]:border-b', this.userClass()), ...(ngDevMode ? [{ debugName: "c" }] : /* istanbul ignore next */ []));
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: UiTableHeader, deps: [], target: i0.ɵɵFactoryTarget.Directive });
    static ɵdir = i0.ɵɵngDeclareDirective({ minVersion: "17.1.0", version: "21.2.27", type: UiTableHeader, isStandalone: true, selector: "thead[uiTableHeader]", inputs: { userClass: { classPropertyName: "userClass", publicName: "class", isSignal: true, isRequired: false, transformFunction: null } }, host: { properties: { "class": "c()" } }, ngImport: i0 });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: UiTableHeader, decorators: [{
            type: Directive,
            args: [{ selector: 'thead[uiTableHeader]', host: { '[class]': 'c()' } }]
        }], propDecorators: { userClass: [{ type: i0.Input, args: [{ isSignal: true, alias: "class", required: false }] }] } });
class UiTableBody {
    userClass = input('', { ...(ngDevMode ? { debugName: "userClass" } : /* istanbul ignore next */ {}), alias: 'class' });
    c = computed(() => cn('[&_tr:last-child]:border-0', this.userClass()), ...(ngDevMode ? [{ debugName: "c" }] : /* istanbul ignore next */ []));
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: UiTableBody, deps: [], target: i0.ɵɵFactoryTarget.Directive });
    static ɵdir = i0.ɵɵngDeclareDirective({ minVersion: "17.1.0", version: "21.2.27", type: UiTableBody, isStandalone: true, selector: "tbody[uiTableBody]", inputs: { userClass: { classPropertyName: "userClass", publicName: "class", isSignal: true, isRequired: false, transformFunction: null } }, host: { properties: { "class": "c()" } }, ngImport: i0 });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: UiTableBody, decorators: [{
            type: Directive,
            args: [{ selector: 'tbody[uiTableBody]', host: { '[class]': 'c()' } }]
        }], propDecorators: { userClass: [{ type: i0.Input, args: [{ isSignal: true, alias: "class", required: false }] }] } });
class UiTableRow {
    userClass = input('', { ...(ngDevMode ? { debugName: "userClass" } : /* istanbul ignore next */ {}), alias: 'class' });
    c = computed(() => cn('border-b transition-colors hover:bg-muted/50', this.userClass()), ...(ngDevMode ? [{ debugName: "c" }] : /* istanbul ignore next */ []));
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: UiTableRow, deps: [], target: i0.ɵɵFactoryTarget.Directive });
    static ɵdir = i0.ɵɵngDeclareDirective({ minVersion: "17.1.0", version: "21.2.27", type: UiTableRow, isStandalone: true, selector: "tr[uiTableRow]", inputs: { userClass: { classPropertyName: "userClass", publicName: "class", isSignal: true, isRequired: false, transformFunction: null } }, host: { properties: { "class": "c()" } }, ngImport: i0 });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: UiTableRow, decorators: [{
            type: Directive,
            args: [{ selector: 'tr[uiTableRow]', host: { '[class]': 'c()' } }]
        }], propDecorators: { userClass: [{ type: i0.Input, args: [{ isSignal: true, alias: "class", required: false }] }] } });
class UiTableHead {
    userClass = input('', { ...(ngDevMode ? { debugName: "userClass" } : /* istanbul ignore next */ {}), alias: 'class' });
    c = computed(() => cn('h-10 px-2 text-left align-middle font-medium text-muted-foreground', this.userClass()), ...(ngDevMode ? [{ debugName: "c" }] : /* istanbul ignore next */ []));
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: UiTableHead, deps: [], target: i0.ɵɵFactoryTarget.Directive });
    static ɵdir = i0.ɵɵngDeclareDirective({ minVersion: "17.1.0", version: "21.2.27", type: UiTableHead, isStandalone: true, selector: "th[uiTableHead]", inputs: { userClass: { classPropertyName: "userClass", publicName: "class", isSignal: true, isRequired: false, transformFunction: null } }, host: { properties: { "class": "c()" } }, ngImport: i0 });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: UiTableHead, decorators: [{
            type: Directive,
            args: [{ selector: 'th[uiTableHead]', host: { '[class]': 'c()' } }]
        }], propDecorators: { userClass: [{ type: i0.Input, args: [{ isSignal: true, alias: "class", required: false }] }] } });
class UiTableCell {
    userClass = input('', { ...(ngDevMode ? { debugName: "userClass" } : /* istanbul ignore next */ {}), alias: 'class' });
    c = computed(() => cn('p-2 align-middle', this.userClass()), ...(ngDevMode ? [{ debugName: "c" }] : /* istanbul ignore next */ []));
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: UiTableCell, deps: [], target: i0.ɵɵFactoryTarget.Directive });
    static ɵdir = i0.ɵɵngDeclareDirective({ minVersion: "17.1.0", version: "21.2.27", type: UiTableCell, isStandalone: true, selector: "td[uiTableCell]", inputs: { userClass: { classPropertyName: "userClass", publicName: "class", isSignal: true, isRequired: false, transformFunction: null } }, host: { properties: { "class": "c()" } }, ngImport: i0 });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: UiTableCell, decorators: [{
            type: Directive,
            args: [{ selector: 'td[uiTableCell]', host: { '[class]': 'c()' } }]
        }], propDecorators: { userClass: [{ type: i0.Input, args: [{ isSignal: true, alias: "class", required: false }] }] } });

class UiTabs {
    tabs = input.required(...(ngDevMode ? [{ debugName: "tabs" }] : /* istanbul ignore next */ []));
    activeTab = model.required(...(ngDevMode ? [{ debugName: "activeTab" }] : /* istanbul ignore next */ []));
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: UiTabs, deps: [], target: i0.ɵɵFactoryTarget.Component });
    static ɵcmp = i0.ɵɵngDeclareComponent({ minVersion: "17.0.0", version: "21.2.27", type: UiTabs, isStandalone: true, selector: "ui-tabs", inputs: { tabs: { classPropertyName: "tabs", publicName: "tabs", isSignal: true, isRequired: true, transformFunction: null }, activeTab: { classPropertyName: "activeTab", publicName: "activeTab", isSignal: true, isRequired: true, transformFunction: null } }, outputs: { activeTab: "activeTabChange" }, ngImport: i0, template: `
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
  `, isInline: true });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: UiTabs, decorators: [{
            type: Component,
            args: [{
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
                }]
        }], propDecorators: { tabs: [{ type: i0.Input, args: [{ isSignal: true, alias: "tabs", required: true }] }], activeTab: [{ type: i0.Input, args: [{ isSignal: true, alias: "activeTab", required: true }] }, { type: i0.Output, args: ["activeTabChange"] }] } });

class UiTextarea {
    el = inject(ElementRef);
    autosize = input(false, ...(ngDevMode ? [{ debugName: "autosize" }] : /* istanbul ignore next */ []));
    resize = input('vertical', ...(ngDevMode ? [{ debugName: "resize" }] : /* istanbul ignore next */ []));
    userClass = input('', { ...(ngDevMode ? { debugName: "userClass" } : /* istanbul ignore next */ {}), alias: 'class' });
    computedClass = computed(() => cn('flex min-h-[60px] w-full rounded-md border border-input bg-transparent px-3 py-2 text-base shadow-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-destructive/20 md:text-sm', this.resize() === 'none' && 'resize-none', this.resize() === 'vertical' && 'resize-y', this.resize() === 'horizontal' && 'resize-x', this.resize() === 'both' && 'resize', this.userClass()), ...(ngDevMode ? [{ debugName: "computedClass" }] : /* istanbul ignore next */ []));
    onInput() {
        if (!this.autosize())
            return;
        const node = this.el.nativeElement;
        node.style.height = 'auto';
        node.style.height = `${node.scrollHeight}px`;
    }
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: UiTextarea, deps: [], target: i0.ɵɵFactoryTarget.Directive });
    static ɵdir = i0.ɵɵngDeclareDirective({ minVersion: "17.1.0", version: "21.2.27", type: UiTextarea, isStandalone: true, selector: "textarea[uiTextarea]", inputs: { autosize: { classPropertyName: "autosize", publicName: "autosize", isSignal: true, isRequired: false, transformFunction: null }, resize: { classPropertyName: "resize", publicName: "resize", isSignal: true, isRequired: false, transformFunction: null }, userClass: { classPropertyName: "userClass", publicName: "class", isSignal: true, isRequired: false, transformFunction: null } }, host: { listeners: { "input": "onInput()" }, properties: { "class": "computedClass()" } }, ngImport: i0 });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: UiTextarea, decorators: [{
            type: Directive,
            args: [{
                    selector: 'textarea[uiTextarea]',
                    host: {
                        '[class]': 'computedClass()',
                        '(input)': 'onInput()',
                    },
                }]
        }], propDecorators: { autosize: [{ type: i0.Input, args: [{ isSignal: true, alias: "autosize", required: false }] }], resize: [{ type: i0.Input, args: [{ isSignal: true, alias: "resize", required: false }] }], userClass: [{ type: i0.Input, args: [{ isSignal: true, alias: "class", required: false }] }] } });

class UiToastService {
    counter = 0;
    toasts = signal([], ...(ngDevMode ? [{ debugName: "toasts" }] : /* istanbul ignore next */ []));
    show(toast, durationMs = 4000) {
        const id = ++this.counter;
        this.toasts.update((list) => [...list, { ...toast, id }]);
        if (durationMs > 0) {
            setTimeout(() => this.dismiss(id), durationMs);
        }
        return id;
    }
    dismiss(id) {
        this.toasts.update((list) => list.filter((t) => t.id !== id));
    }
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: UiToastService, deps: [], target: i0.ɵɵFactoryTarget.Injectable });
    static ɵprov = i0.ɵɵngDeclareInjectable({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: UiToastService, providedIn: 'root' });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: UiToastService, decorators: [{
            type: Injectable,
            args: [{ providedIn: 'root' }]
        }] });

class UiToaster {
    toastService = inject(UiToastService);
    getToastClass(variant) {
        return cn('pointer-events-auto relative flex w-full items-center justify-between space-x-2 overflow-hidden rounded-md border p-4 shadow-lg transition-all', variant === 'destructive'
            ? 'border-destructive bg-destructive text-destructive-foreground'
            : 'bg-background text-foreground');
    }
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: UiToaster, deps: [], target: i0.ɵɵFactoryTarget.Component });
    static ɵcmp = i0.ɵɵngDeclareComponent({ minVersion: "17.0.0", version: "21.2.27", type: UiToaster, isStandalone: true, selector: "ui-toaster", ngImport: i0, template: `
    <div class="fixed bottom-4 right-4 z-[100] flex flex-col gap-2 w-full max-w-sm">
      @for (toast of toastService.toasts(); track toast.id) {
        <div
          [class]="getToastClass(toast.variant)"
          role="status"
        >
          <div class="grid gap-1">
            <div class="text-sm font-semibold">{{ toast.title }}</div>
            @if (toast.description) {
              <div class="text-sm opacity-90">{{ toast.description }}</div>
            }
          </div>
          <button
            type="button"
            class="ml-auto text-xs opacity-70 hover:opacity-100 cursor-pointer"
            (click)="toastService.dismiss(toast.id)"
          >
            ✕
          </button>
        </div>
      }
    </div>
  `, isInline: true });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: UiToaster, decorators: [{
            type: Component,
            args: [{
                    selector: 'ui-toaster',
                    template: `
    <div class="fixed bottom-4 right-4 z-[100] flex flex-col gap-2 w-full max-w-sm">
      @for (toast of toastService.toasts(); track toast.id) {
        <div
          [class]="getToastClass(toast.variant)"
          role="status"
        >
          <div class="grid gap-1">
            <div class="text-sm font-semibold">{{ toast.title }}</div>
            @if (toast.description) {
              <div class="text-sm opacity-90">{{ toast.description }}</div>
            }
          </div>
          <button
            type="button"
            class="ml-auto text-xs opacity-70 hover:opacity-100 cursor-pointer"
            (click)="toastService.dismiss(toast.id)"
          >
            ✕
          </button>
        </div>
      }
    </div>
  `,
                }]
        }] });

class UiToggleGroup {
    userClass = input('', { ...(ngDevMode ? { debugName: "userClass" } : /* istanbul ignore next */ {}), alias: 'class' });
    c = computed(() => cn('inline-flex items-center justify-center gap-1', this.userClass()), ...(ngDevMode ? [{ debugName: "c" }] : /* istanbul ignore next */ []));
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: UiToggleGroup, deps: [], target: i0.ɵɵFactoryTarget.Directive });
    static ɵdir = i0.ɵɵngDeclareDirective({ minVersion: "17.1.0", version: "21.2.27", type: UiToggleGroup, isStandalone: true, selector: "[uiToggleGroup]", inputs: { userClass: { classPropertyName: "userClass", publicName: "class", isSignal: true, isRequired: false, transformFunction: null } }, host: { attributes: { "role": "group" }, properties: { "class": "c()" } }, ngImport: i0 });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: UiToggleGroup, decorators: [{
            type: Directive,
            args: [{ selector: '[uiToggleGroup]', host: { role: 'group', '[class]': 'c()' } }]
        }], propDecorators: { userClass: [{ type: i0.Input, args: [{ isSignal: true, alias: "class", required: false }] }] } });

class UiToggle {
    pressed = model(false, ...(ngDevMode ? [{ debugName: "pressed" }] : /* istanbul ignore next */ []));
    userClass = input('', { ...(ngDevMode ? { debugName: "userClass" } : /* istanbul ignore next */ {}), alias: 'class' });
    btnClass = computed(() => cn('inline-flex h-9 items-center justify-center rounded-md px-3 text-sm font-medium transition-colors hover:bg-muted cursor-pointer', this.pressed() ? 'bg-accent text-accent-foreground' : 'bg-transparent', this.userClass()), ...(ngDevMode ? [{ debugName: "btnClass" }] : /* istanbul ignore next */ []));
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: UiToggle, deps: [], target: i0.ɵɵFactoryTarget.Component });
    static ɵcmp = i0.ɵɵngDeclareComponent({ minVersion: "17.1.0", version: "21.2.27", type: UiToggle, isStandalone: true, selector: "ui-toggle", inputs: { pressed: { classPropertyName: "pressed", publicName: "pressed", isSignal: true, isRequired: false, transformFunction: null }, userClass: { classPropertyName: "userClass", publicName: "class", isSignal: true, isRequired: false, transformFunction: null } }, outputs: { pressed: "pressedChange" }, ngImport: i0, template: `
    <button
      type="button"
      [attr.aria-pressed]="pressed()"
      [class]="btnClass()"
      (click)="pressed.update(v => !v)"
    >
      <ng-content />
    </button>
  `, isInline: true });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: UiToggle, decorators: [{
            type: Component,
            args: [{
                    selector: 'ui-toggle',
                    template: `
    <button
      type="button"
      [attr.aria-pressed]="pressed()"
      [class]="btnClass()"
      (click)="pressed.update(v => !v)"
    >
      <ng-content />
    </button>
  `,
                }]
        }], propDecorators: { pressed: [{ type: i0.Input, args: [{ isSignal: true, alias: "pressed", required: false }] }, { type: i0.Output, args: ["pressedChange"] }], userClass: [{ type: i0.Input, args: [{ isSignal: true, alias: "class", required: false }] }] } });

class UiTooltip {
    content = input.required(...(ngDevMode ? [{ debugName: "content" }] : /* istanbul ignore next */ []));
    side = input('top', ...(ngDevMode ? [{ debugName: "side" }] : /* istanbul ignore next */ []));
    userClass = input('', { ...(ngDevMode ? { debugName: "userClass" } : /* istanbul ignore next */ {}), alias: 'class' });
    open = signal(false, ...(ngDevMode ? [{ debugName: "open" }] : /* istanbul ignore next */ []));
    tipClass = computed(() => cn('pointer-events-none absolute left-1/2 z-50 -translate-x-1/2 whitespace-nowrap rounded-md bg-primary px-3 py-1.5 text-xs text-primary-foreground shadow-md', this.side() === 'top' ? 'bottom-full mb-2' : 'top-full mt-2', this.userClass()), ...(ngDevMode ? [{ debugName: "tipClass" }] : /* istanbul ignore next */ []));
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: UiTooltip, deps: [], target: i0.ɵɵFactoryTarget.Component });
    static ɵcmp = i0.ɵɵngDeclareComponent({ minVersion: "17.0.0", version: "21.2.27", type: UiTooltip, isStandalone: true, selector: "ui-tooltip", inputs: { content: { classPropertyName: "content", publicName: "content", isSignal: true, isRequired: true, transformFunction: null }, side: { classPropertyName: "side", publicName: "side", isSignal: true, isRequired: false, transformFunction: null }, userClass: { classPropertyName: "userClass", publicName: "class", isSignal: true, isRequired: false, transformFunction: null } }, ngImport: i0, template: `
    <span class="relative inline-flex" (mouseenter)="open.set(true)" (mouseleave)="open.set(false)" (focusin)="open.set(true)" (focusout)="open.set(false)">
      <ng-content />
      @if (open()) {
        <span role="tooltip" [class]="tipClass()">{{ content() }}</span>
      }
    </span>
  `, isInline: true });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: UiTooltip, decorators: [{
            type: Component,
            args: [{
                    selector: 'ui-tooltip',
                    template: `
    <span class="relative inline-flex" (mouseenter)="open.set(true)" (mouseleave)="open.set(false)" (focusin)="open.set(true)" (focusout)="open.set(false)">
      <ng-content />
      @if (open()) {
        <span role="tooltip" [class]="tipClass()">{{ content() }}</span>
      }
    </span>
  `,
                }]
        }], propDecorators: { content: [{ type: i0.Input, args: [{ isSignal: true, alias: "content", required: true }] }], side: [{ type: i0.Input, args: [{ isSignal: true, alias: "side", required: false }] }], userClass: [{ type: i0.Input, args: [{ isSignal: true, alias: "class", required: false }] }] } });

class UiTraceItem {
    title = input.required(...(ngDevMode ? [{ debugName: "title" }] : /* istanbul ignore next */ []));
    description = input('', ...(ngDevMode ? [{ debugName: "description" }] : /* istanbul ignore next */ []));
    status = input('done', ...(ngDevMode ? [{ debugName: "status" }] : /* istanbul ignore next */ []));
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: UiTraceItem, deps: [], target: i0.ɵɵFactoryTarget.Component });
    static ɵcmp = i0.ɵɵngDeclareComponent({ minVersion: "17.0.0", version: "21.2.27", type: UiTraceItem, isStandalone: true, selector: "ui-trace-item", inputs: { title: { classPropertyName: "title", publicName: "title", isSignal: true, isRequired: true, transformFunction: null }, description: { classPropertyName: "description", publicName: "description", isSignal: true, isRequired: false, transformFunction: null }, status: { classPropertyName: "status", publicName: "status", isSignal: true, isRequired: false, transformFunction: null } }, ngImport: i0, template: `
    <div class="flex items-start gap-2.5 py-1.5 text-xs">
      <span class="mt-0.5 inline-block h-2 w-2 rounded-full shrink-0"
        [class.bg-muted-foreground]="status() === 'pending'"
        [class.bg-primary]="status() === 'running' || status() === 'done'"
        [class.bg-destructive]="status() === 'error'"
      ></span>
      <div class="flex-1 min-w-0">
        <div class="font-medium" [class.shimmer]="status() === 'running'">{{ title() }}</div>
        @if (description()) {
          <div class="text-muted-foreground">{{ description() }}</div>
        }
        <ng-content />
      </div>
    </div>
  `, isInline: true });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: UiTraceItem, decorators: [{
            type: Component,
            args: [{
                    selector: 'ui-trace-item',
                    template: `
    <div class="flex items-start gap-2.5 py-1.5 text-xs">
      <span class="mt-0.5 inline-block h-2 w-2 rounded-full shrink-0"
        [class.bg-muted-foreground]="status() === 'pending'"
        [class.bg-primary]="status() === 'running' || status() === 'done'"
        [class.bg-destructive]="status() === 'error'"
      ></span>
      <div class="flex-1 min-w-0">
        <div class="font-medium" [class.shimmer]="status() === 'running'">{{ title() }}</div>
        @if (description()) {
          <div class="text-muted-foreground">{{ description() }}</div>
        }
        <ng-content />
      </div>
    </div>
  `,
                }]
        }], propDecorators: { title: [{ type: i0.Input, args: [{ isSignal: true, alias: "title", required: true }] }], description: [{ type: i0.Input, args: [{ isSignal: true, alias: "description", required: false }] }], status: [{ type: i0.Input, args: [{ isSignal: true, alias: "status", required: false }] }] } });

class UiH1 {
    userClass = input('', { ...(ngDevMode ? { debugName: "userClass" } : /* istanbul ignore next */ {}), alias: 'class' });
    c = computed(() => cn('scroll-m-20 text-4xl font-extrabold tracking-tight lg:text-5xl', this.userClass()), ...(ngDevMode ? [{ debugName: "c" }] : /* istanbul ignore next */ []));
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: UiH1, deps: [], target: i0.ɵɵFactoryTarget.Directive });
    static ɵdir = i0.ɵɵngDeclareDirective({ minVersion: "17.1.0", version: "21.2.27", type: UiH1, isStandalone: true, selector: "h1[uiH1]", inputs: { userClass: { classPropertyName: "userClass", publicName: "class", isSignal: true, isRequired: false, transformFunction: null } }, host: { properties: { "class": "c()" } }, ngImport: i0 });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: UiH1, decorators: [{
            type: Directive,
            args: [{ selector: 'h1[uiH1]', host: { '[class]': 'c()' } }]
        }], propDecorators: { userClass: [{ type: i0.Input, args: [{ isSignal: true, alias: "class", required: false }] }] } });
class UiH2 {
    userClass = input('', { ...(ngDevMode ? { debugName: "userClass" } : /* istanbul ignore next */ {}), alias: 'class' });
    c = computed(() => cn('scroll-m-20 border-b pb-2 text-3xl font-semibold tracking-tight first:mt-0', this.userClass()), ...(ngDevMode ? [{ debugName: "c" }] : /* istanbul ignore next */ []));
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: UiH2, deps: [], target: i0.ɵɵFactoryTarget.Directive });
    static ɵdir = i0.ɵɵngDeclareDirective({ minVersion: "17.1.0", version: "21.2.27", type: UiH2, isStandalone: true, selector: "h2[uiH2]", inputs: { userClass: { classPropertyName: "userClass", publicName: "class", isSignal: true, isRequired: false, transformFunction: null } }, host: { properties: { "class": "c()" } }, ngImport: i0 });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: UiH2, decorators: [{
            type: Directive,
            args: [{ selector: 'h2[uiH2]', host: { '[class]': 'c()' } }]
        }], propDecorators: { userClass: [{ type: i0.Input, args: [{ isSignal: true, alias: "class", required: false }] }] } });
class UiP {
    userClass = input('', { ...(ngDevMode ? { debugName: "userClass" } : /* istanbul ignore next */ {}), alias: 'class' });
    c = computed(() => cn('leading-7 [&:not(:first-child)]:mt-6', this.userClass()), ...(ngDevMode ? [{ debugName: "c" }] : /* istanbul ignore next */ []));
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: UiP, deps: [], target: i0.ɵɵFactoryTarget.Directive });
    static ɵdir = i0.ɵɵngDeclareDirective({ minVersion: "17.1.0", version: "21.2.27", type: UiP, isStandalone: true, selector: "p[uiP]", inputs: { userClass: { classPropertyName: "userClass", publicName: "class", isSignal: true, isRequired: false, transformFunction: null } }, host: { properties: { "class": "c()" } }, ngImport: i0 });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: UiP, decorators: [{
            type: Directive,
            args: [{ selector: 'p[uiP]', host: { '[class]': 'c()' } }]
        }], propDecorators: { userClass: [{ type: i0.Input, args: [{ isSignal: true, alias: "class", required: false }] }] } });
class UiBlockquote {
    userClass = input('', { ...(ngDevMode ? { debugName: "userClass" } : /* istanbul ignore next */ {}), alias: 'class' });
    c = computed(() => cn('mt-6 border-l-2 pl-6 italic', this.userClass()), ...(ngDevMode ? [{ debugName: "c" }] : /* istanbul ignore next */ []));
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: UiBlockquote, deps: [], target: i0.ɵɵFactoryTarget.Directive });
    static ɵdir = i0.ɵɵngDeclareDirective({ minVersion: "17.1.0", version: "21.2.27", type: UiBlockquote, isStandalone: true, selector: "blockquote[uiBlockquote]", inputs: { userClass: { classPropertyName: "userClass", publicName: "class", isSignal: true, isRequired: false, transformFunction: null } }, host: { properties: { "class": "c()" } }, ngImport: i0 });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: UiBlockquote, decorators: [{
            type: Directive,
            args: [{ selector: 'blockquote[uiBlockquote]', host: { '[class]': 'c()' } }]
        }], propDecorators: { userClass: [{ type: i0.Input, args: [{ isSignal: true, alias: "class", required: false }] }] } });

class UiThemeService {
    theme = signal('system', ...(ngDevMode ? [{ debugName: "theme" }] : /* istanbul ignore next */ []));
    constructor() {
        effect(() => {
            const mode = this.theme();
            if (typeof document === 'undefined')
                return;
            const root = document.documentElement;
            root.classList.remove('light', 'dark');
            if (mode === 'system') {
                const isDark = window.matchMedia?.('(prefers-color-scheme: dark)').matches;
                root.classList.add(isDark ? 'dark' : 'light');
            }
            else {
                root.classList.add(mode);
            }
        });
    }
    setTheme(mode) {
        this.theme.set(mode);
    }
    toggle() {
        this.theme.update((t) => (t === 'dark' ? 'light' : 'dark'));
    }
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: UiThemeService, deps: [], target: i0.ɵɵFactoryTarget.Injectable });
    static ɵprov = i0.ɵɵngDeclareInjectable({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: UiThemeService, providedIn: 'root' });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: UiThemeService, decorators: [{
            type: Injectable,
            args: [{ providedIn: 'root' }]
        }], ctorParameters: () => [] });

/**
 * Generated bundle index. Do not edit.
 */

export { UiAccordionItem, UiAlert, UiAlertDescription, UiAlertDialog, UiAlertTitle, UiAspectRatio, UiAttachment, UiAvatar, UiBadge, UiBlockquote, UiBreadcrumb, UiBreadcrumbItem, UiBreadcrumbLink, UiBreadcrumbList, UiBubble, UiButton, UiButtonGroup, UiCalendar, UiCard, UiCardContent, UiCardDescription, UiCardFooter, UiCardHeader, UiCardTitle, UiCarousel, UiChart, UiCheckbox, UiCodeBlock, UiCollapsible, UiCombobox, UiCommand, UiContextMenu, UiDataTable, UiDatePicker, UiDialog, UiDirection, UiDirectionService, UiDrawer, UiDropdownMenu, UiEmpty, UiField, UiFieldDescription, UiFieldError, UiH1, UiH2, UiHoverCard, UiInput, UiInputGroup, UiInputOtp, UiItem, UiItemActions, UiItemContent, UiItemDescription, UiItemFooter, UiItemGroup, UiItemHeader, UiItemMedia, UiItemSeparator, UiItemTitle, UiKbd, UiLabel, UiMarker, UiMenubar, UiMessage, UiMessageScroller, UiNativeSelect, UiNativeSelectOptGroup, UiNativeSelectOption, UiNavigationMenu, UiP, UiPagination, UiPopover, UiProgress, UiQuestionnaire, UiRadioGroup, UiResizablePanel, UiScrollArea, UiSelect, UiSeparator, UiSheet, UiSidebar, UiSkeleton, UiSlider, UiSpinner, UiSwitch, UiTable, UiTableBody, UiTableCell, UiTableHead, UiTableHeader, UiTableRow, UiTabs, UiTextarea, UiThemeService, UiToastService, UiToaster, UiToggle, UiToggleGroup, UiTooltip, UiTraceItem, alertVariants, badgeVariants, buttonVariants, cn, itemVariants };
//# sourceMappingURL=ngx-shadcn-ui.mjs.map
