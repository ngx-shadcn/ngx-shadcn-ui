import * as _angular_core from '@angular/core';
import * as class_variance_authority_types from 'class-variance-authority/types';
import { VariantProps } from 'class-variance-authority';
import { ControlValueAccessor } from '@angular/forms';
import { ClassValue } from 'clsx';

declare class UiAccordionItem {
    readonly title: _angular_core.InputSignal<string>;
    readonly defaultOpen: _angular_core.InputSignal<boolean>;
    protected readonly isOpen: _angular_core.WritableSignal<boolean>;
    ngOnInit(): void;
    toggle(): void;
    static ɵfac: _angular_core.ɵɵFactoryDeclaration<UiAccordionItem, never>;
    static ɵcmp: _angular_core.ɵɵComponentDeclaration<UiAccordionItem, "ui-accordion-item", never, { "title": { "alias": "title"; "required": true; "isSignal": true; }; "defaultOpen": { "alias": "defaultOpen"; "required": false; "isSignal": true; }; }, {}, never, ["*"], true, never>;
}

declare class UiAlertDialog {
    readonly open: _angular_core.ModelSignal<boolean>;
    readonly userClass: _angular_core.InputSignal<string>;
    protected readonly contentClass: _angular_core.Signal<string>;
    static ɵfac: _angular_core.ɵɵFactoryDeclaration<UiAlertDialog, never>;
    static ɵcmp: _angular_core.ɵɵComponentDeclaration<UiAlertDialog, "ui-alert-dialog", never, { "open": { "alias": "open"; "required": false; "isSignal": true; }; "userClass": { "alias": "class"; "required": false; "isSignal": true; }; }, { "open": "openChange"; }, never, ["*"], true, never>;
}

declare const alertVariants: (props?: ({
    variant?: "default" | "destructive" | null | undefined;
} & class_variance_authority_types.ClassProp) | undefined) => string;
type AlertVariants = VariantProps<typeof alertVariants>;
declare class UiAlert {
    readonly variant: _angular_core.InputSignal<"default" | "destructive" | null | undefined>;
    readonly userClass: _angular_core.InputSignal<string>;
    protected readonly computedClass: _angular_core.Signal<string>;
    static ɵfac: _angular_core.ɵɵFactoryDeclaration<UiAlert, never>;
    static ɵdir: _angular_core.ɵɵDirectiveDeclaration<UiAlert, "[uiAlert]", never, { "variant": { "alias": "variant"; "required": false; "isSignal": true; }; "userClass": { "alias": "class"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
declare class UiAlertTitle {
    readonly userClass: _angular_core.InputSignal<string>;
    protected readonly computedClass: _angular_core.Signal<string>;
    static ɵfac: _angular_core.ɵɵFactoryDeclaration<UiAlertTitle, never>;
    static ɵdir: _angular_core.ɵɵDirectiveDeclaration<UiAlertTitle, "[uiAlertTitle]", never, { "userClass": { "alias": "class"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
declare class UiAlertDescription {
    readonly userClass: _angular_core.InputSignal<string>;
    protected readonly computedClass: _angular_core.Signal<string>;
    static ɵfac: _angular_core.ɵɵFactoryDeclaration<UiAlertDescription, never>;
    static ɵdir: _angular_core.ɵɵDirectiveDeclaration<UiAlertDescription, "[uiAlertDescription]", never, { "userClass": { "alias": "class"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}

declare class UiAspectRatio {
    readonly ratio: _angular_core.InputSignal<string>;
    static ɵfac: _angular_core.ɵɵFactoryDeclaration<UiAspectRatio, never>;
    static ɵcmp: _angular_core.ɵɵComponentDeclaration<UiAspectRatio, "ui-aspect-ratio", never, { "ratio": { "alias": "ratio"; "required": false; "isSignal": true; }; }, {}, never, ["*"], true, never>;
}

declare class UiAttachment {
    readonly name: _angular_core.InputSignal<string>;
    readonly sizeBytes: _angular_core.InputSignal<number | null>;
    readonly previewUrl: _angular_core.InputSignal<string>;
    readonly status: _angular_core.InputSignal<string>;
    readonly progress: _angular_core.InputSignal<number | null>;
    readonly removable: _angular_core.InputSignal<boolean>;
    readonly downloadable: _angular_core.InputSignal<boolean>;
    readonly userClass: _angular_core.InputSignal<string>;
    readonly remove: _angular_core.OutputEmitterRef<void>;
    readonly download: _angular_core.OutputEmitterRef<void>;
    protected readonly extension: _angular_core.Signal<string>;
    protected readonly formattedSize: _angular_core.Signal<string>;
    protected readonly containerClass: _angular_core.Signal<string>;
    static ɵfac: _angular_core.ɵɵFactoryDeclaration<UiAttachment, never>;
    static ɵcmp: _angular_core.ɵɵComponentDeclaration<UiAttachment, "ui-attachment", never, { "name": { "alias": "name"; "required": true; "isSignal": true; }; "sizeBytes": { "alias": "sizeBytes"; "required": false; "isSignal": true; }; "previewUrl": { "alias": "previewUrl"; "required": false; "isSignal": true; }; "status": { "alias": "status"; "required": false; "isSignal": true; }; "progress": { "alias": "progress"; "required": false; "isSignal": true; }; "removable": { "alias": "removable"; "required": false; "isSignal": true; }; "downloadable": { "alias": "downloadable"; "required": false; "isSignal": true; }; "userClass": { "alias": "class"; "required": false; "isSignal": true; }; }, { "remove": "remove"; "download": "download"; }, never, never, true, never>;
}

declare class UiAvatar {
    readonly src: _angular_core.InputSignal<string>;
    readonly alt: _angular_core.InputSignal<string>;
    readonly fallback: _angular_core.InputSignal<string>;
    readonly userClass: _angular_core.InputSignal<string>;
    protected readonly failed: _angular_core.WritableSignal<boolean>;
    protected readonly computedClass: _angular_core.Signal<string>;
    static ɵfac: _angular_core.ɵɵFactoryDeclaration<UiAvatar, never>;
    static ɵcmp: _angular_core.ɵɵComponentDeclaration<UiAvatar, "ui-avatar", never, { "src": { "alias": "src"; "required": false; "isSignal": true; }; "alt": { "alias": "alt"; "required": false; "isSignal": true; }; "fallback": { "alias": "fallback"; "required": false; "isSignal": true; }; "userClass": { "alias": "class"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}

declare const badgeVariants: (props?: ({
    variant?: "default" | "destructive" | "secondary" | "outline" | null | undefined;
} & class_variance_authority_types.ClassProp) | undefined) => string;
type BadgeVariants = VariantProps<typeof badgeVariants>;
declare class UiBadge {
    readonly variant: _angular_core.InputSignal<"default" | "destructive" | "secondary" | "outline" | null | undefined>;
    readonly userClass: _angular_core.InputSignal<string>;
    protected readonly computedClass: _angular_core.Signal<string>;
    static ɵfac: _angular_core.ɵɵFactoryDeclaration<UiBadge, never>;
    static ɵdir: _angular_core.ɵɵDirectiveDeclaration<UiBadge, "[uiBadge]", never, { "variant": { "alias": "variant"; "required": false; "isSignal": true; }; "userClass": { "alias": "class"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}

declare class UiBreadcrumb {
    readonly userClass: _angular_core.InputSignal<string>;
    protected readonly c: _angular_core.Signal<string>;
    static ɵfac: _angular_core.ɵɵFactoryDeclaration<UiBreadcrumb, never>;
    static ɵdir: _angular_core.ɵɵDirectiveDeclaration<UiBreadcrumb, "nav[uiBreadcrumb]", never, { "userClass": { "alias": "class"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
declare class UiBreadcrumbList {
    readonly userClass: _angular_core.InputSignal<string>;
    protected readonly c: _angular_core.Signal<string>;
    static ɵfac: _angular_core.ɵɵFactoryDeclaration<UiBreadcrumbList, never>;
    static ɵdir: _angular_core.ɵɵDirectiveDeclaration<UiBreadcrumbList, "ol[uiBreadcrumbList]", never, { "userClass": { "alias": "class"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
declare class UiBreadcrumbItem {
    readonly userClass: _angular_core.InputSignal<string>;
    protected readonly c: _angular_core.Signal<string>;
    static ɵfac: _angular_core.ɵɵFactoryDeclaration<UiBreadcrumbItem, never>;
    static ɵdir: _angular_core.ɵɵDirectiveDeclaration<UiBreadcrumbItem, "li[uiBreadcrumbItem]", never, { "userClass": { "alias": "class"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
declare class UiBreadcrumbLink {
    readonly userClass: _angular_core.InputSignal<string>;
    protected readonly c: _angular_core.Signal<string>;
    static ɵfac: _angular_core.ɵɵFactoryDeclaration<UiBreadcrumbLink, never>;
    static ɵdir: _angular_core.ɵɵDirectiveDeclaration<UiBreadcrumbLink, "a[uiBreadcrumbLink]", never, { "userClass": { "alias": "class"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}

declare class UiBubble {
    readonly variant: _angular_core.InputSignal<"default" | "muted">;
    readonly userClass: _angular_core.InputSignal<string>;
    protected readonly computedClass: _angular_core.Signal<string>;
    static ɵfac: _angular_core.ɵɵFactoryDeclaration<UiBubble, never>;
    static ɵdir: _angular_core.ɵɵDirectiveDeclaration<UiBubble, "[uiBubble]", never, { "variant": { "alias": "variant"; "required": false; "isSignal": true; }; "userClass": { "alias": "class"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}

declare class UiButtonGroup {
    readonly orientation: _angular_core.InputSignal<"horizontal" | "vertical">;
    readonly userClass: _angular_core.InputSignal<string>;
    protected readonly c: _angular_core.Signal<string>;
    static ɵfac: _angular_core.ɵɵFactoryDeclaration<UiButtonGroup, never>;
    static ɵdir: _angular_core.ɵɵDirectiveDeclaration<UiButtonGroup, "[uiButtonGroup]", never, { "orientation": { "alias": "orientation"; "required": false; "isSignal": true; }; "userClass": { "alias": "class"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}

declare const buttonVariants: (props?: ({
    variant?: "default" | "destructive" | "secondary" | "outline" | "ghost" | "link" | null | undefined;
    size?: "default" | "sm" | "lg" | "icon" | null | undefined;
} & class_variance_authority_types.ClassProp) | undefined) => string;
type ButtonVariants = VariantProps<typeof buttonVariants>;
declare class UiButton {
    readonly variant: _angular_core.InputSignal<"default" | "destructive" | "secondary" | "outline" | "ghost" | "link" | null | undefined>;
    readonly size: _angular_core.InputSignal<"default" | "sm" | "lg" | "icon" | null | undefined>;
    readonly userClass: _angular_core.InputSignal<string>;
    protected readonly computedClass: _angular_core.Signal<string>;
    static ɵfac: _angular_core.ɵɵFactoryDeclaration<UiButton, never>;
    static ɵdir: _angular_core.ɵɵDirectiveDeclaration<UiButton, "button[uiButton], a[uiButton]", never, { "variant": { "alias": "variant"; "required": false; "isSignal": true; }; "size": { "alias": "size"; "required": false; "isSignal": true; }; "userClass": { "alias": "class"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}

declare class UiCalendar {
    readonly monthLabel: _angular_core.InputSignal<string>;
    readonly totalDays: _angular_core.InputSignal<number>;
    readonly selectedDay: _angular_core.ModelSignal<number>;
    readonly userClass: _angular_core.InputSignal<string>;
    protected readonly days: _angular_core.Signal<number[]>;
    protected readonly containerClass: _angular_core.Signal<string>;
    static ɵfac: _angular_core.ɵɵFactoryDeclaration<UiCalendar, never>;
    static ɵcmp: _angular_core.ɵɵComponentDeclaration<UiCalendar, "ui-calendar", never, { "monthLabel": { "alias": "monthLabel"; "required": false; "isSignal": true; }; "totalDays": { "alias": "totalDays"; "required": false; "isSignal": true; }; "selectedDay": { "alias": "selectedDay"; "required": false; "isSignal": true; }; "userClass": { "alias": "class"; "required": false; "isSignal": true; }; }, { "selectedDay": "selectedDayChange"; }, never, never, true, never>;
}

declare class UiCard {
    readonly userClass: _angular_core.InputSignal<string>;
    protected readonly computedClass: _angular_core.Signal<string>;
    static ɵfac: _angular_core.ɵɵFactoryDeclaration<UiCard, never>;
    static ɵdir: _angular_core.ɵɵDirectiveDeclaration<UiCard, "[uiCard]", never, { "userClass": { "alias": "class"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
declare class UiCardHeader {
    readonly userClass: _angular_core.InputSignal<string>;
    protected readonly computedClass: _angular_core.Signal<string>;
    static ɵfac: _angular_core.ɵɵFactoryDeclaration<UiCardHeader, never>;
    static ɵdir: _angular_core.ɵɵDirectiveDeclaration<UiCardHeader, "[uiCardHeader]", never, { "userClass": { "alias": "class"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
declare class UiCardTitle {
    readonly userClass: _angular_core.InputSignal<string>;
    protected readonly computedClass: _angular_core.Signal<string>;
    static ɵfac: _angular_core.ɵɵFactoryDeclaration<UiCardTitle, never>;
    static ɵdir: _angular_core.ɵɵDirectiveDeclaration<UiCardTitle, "[uiCardTitle]", never, { "userClass": { "alias": "class"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
declare class UiCardDescription {
    readonly userClass: _angular_core.InputSignal<string>;
    protected readonly computedClass: _angular_core.Signal<string>;
    static ɵfac: _angular_core.ɵɵFactoryDeclaration<UiCardDescription, never>;
    static ɵdir: _angular_core.ɵɵDirectiveDeclaration<UiCardDescription, "[uiCardDescription]", never, { "userClass": { "alias": "class"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
declare class UiCardContent {
    readonly userClass: _angular_core.InputSignal<string>;
    protected readonly computedClass: _angular_core.Signal<string>;
    static ɵfac: _angular_core.ɵɵFactoryDeclaration<UiCardContent, never>;
    static ɵdir: _angular_core.ɵɵDirectiveDeclaration<UiCardContent, "[uiCardContent]", never, { "userClass": { "alias": "class"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
declare class UiCardFooter {
    readonly userClass: _angular_core.InputSignal<string>;
    protected readonly computedClass: _angular_core.Signal<string>;
    static ɵfac: _angular_core.ɵɵFactoryDeclaration<UiCardFooter, never>;
    static ɵdir: _angular_core.ɵɵDirectiveDeclaration<UiCardFooter, "[uiCardFooter]", never, { "userClass": { "alias": "class"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}

declare class UiCarousel {
    readonly total: _angular_core.InputSignal<number>;
    readonly currentIndex: _angular_core.WritableSignal<number>;
    prev(): void;
    next(): void;
    static ɵfac: _angular_core.ɵɵFactoryDeclaration<UiCarousel, never>;
    static ɵcmp: _angular_core.ɵɵComponentDeclaration<UiCarousel, "ui-carousel", never, { "total": { "alias": "total"; "required": false; "isSignal": true; }; }, {}, never, ["*"], true, never>;
}

interface UiChartDatum {
    label: string;
    value: number;
    color?: string;
}
declare class UiChart {
    readonly data: _angular_core.InputSignal<UiChartDatum[]>;
    readonly type: _angular_core.InputSignal<"bar" | "line" | "area" | "donut">;
    readonly title: _angular_core.InputSignal<string>;
    readonly showLegend: _angular_core.InputSignal<boolean>;
    readonly userClass: _angular_core.InputSignal<string>;
    protected readonly hovered: _angular_core.WritableSignal<UiChartDatum | null>;
    protected readonly primaryColor: _angular_core.Signal<string>;
    protected readonly containerClass: _angular_core.Signal<string>;
    protected readonly bars: _angular_core.Signal<{
        label: string;
        x: number;
        y: number;
        width: number;
        height: number;
        color: string;
        raw: UiChartDatum;
    }[]>;
    protected readonly linePoints: _angular_core.Signal<{
        label: string;
        x: number;
        y: number;
        raw: UiChartDatum;
    }[]>;
    protected readonly linePath: _angular_core.Signal<string>;
    protected readonly areaPath: _angular_core.Signal<string>;
    protected readonly donutSegments: _angular_core.Signal<{
        label: string;
        value: number;
        color: string;
        dashArray: string;
        dashOffset: number;
        raw: UiChartDatum;
    }[]>;
    static ɵfac: _angular_core.ɵɵFactoryDeclaration<UiChart, never>;
    static ɵcmp: _angular_core.ɵɵComponentDeclaration<UiChart, "ui-chart", never, { "data": { "alias": "data"; "required": true; "isSignal": true; }; "type": { "alias": "type"; "required": false; "isSignal": true; }; "title": { "alias": "title"; "required": false; "isSignal": true; }; "showLegend": { "alias": "showLegend"; "required": false; "isSignal": true; }; "userClass": { "alias": "class"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}

declare class UiCheckbox implements ControlValueAccessor {
    readonly checked: _angular_core.ModelSignal<boolean>;
    readonly disabled: _angular_core.InputSignal<boolean>;
    readonly userClass: _angular_core.InputSignal<string>;
    private readonly formDisabled;
    protected readonly isDisabled: _angular_core.Signal<boolean>;
    private onChange;
    protected onTouched: () => void;
    protected readonly computedClass: _angular_core.Signal<string>;
    toggle(): void;
    writeValue(val: boolean | null): void;
    registerOnChange(fn: (value: boolean) => void): void;
    registerOnTouched(fn: () => void): void;
    setDisabledState(isDisabled: boolean): void;
    static ɵfac: _angular_core.ɵɵFactoryDeclaration<UiCheckbox, never>;
    static ɵcmp: _angular_core.ɵɵComponentDeclaration<UiCheckbox, "ui-checkbox", never, { "checked": { "alias": "checked"; "required": false; "isSignal": true; }; "disabled": { "alias": "disabled"; "required": false; "isSignal": true; }; "userClass": { "alias": "class"; "required": false; "isSignal": true; }; }, { "checked": "checkedChange"; }, never, never, true, never>;
}

declare class UiCodeBlock {
    readonly code: _angular_core.InputSignal<string>;
    readonly title: _angular_core.InputSignal<string>;
    readonly userClass: _angular_core.InputSignal<string>;
    protected readonly copied: _angular_core.WritableSignal<boolean>;
    protected readonly wrapperClass: _angular_core.Signal<string>;
    copy(): void;
    static ɵfac: _angular_core.ɵɵFactoryDeclaration<UiCodeBlock, never>;
    static ɵcmp: _angular_core.ɵɵComponentDeclaration<UiCodeBlock, "ui-code-block", never, { "code": { "alias": "code"; "required": true; "isSignal": true; }; "title": { "alias": "title"; "required": false; "isSignal": true; }; "userClass": { "alias": "class"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}

declare class UiCollapsible {
    readonly open: _angular_core.ModelSignal<boolean>;
    readonly disabled: _angular_core.InputSignal<boolean>;
    static ɵfac: _angular_core.ɵɵFactoryDeclaration<UiCollapsible, never>;
    static ɵcmp: _angular_core.ɵɵComponentDeclaration<UiCollapsible, "ui-collapsible", never, { "open": { "alias": "open"; "required": false; "isSignal": true; }; "disabled": { "alias": "disabled"; "required": false; "isSignal": true; }; }, { "open": "openChange"; }, never, ["[collapsibleTrigger]", "*"], true, never>;
}

interface UiComboboxOption {
    value: string;
    label: string;
}
declare class UiCombobox implements ControlValueAccessor {
    private readonly el;
    readonly options: _angular_core.InputSignal<UiComboboxOption[]>;
    readonly value: _angular_core.ModelSignal<string>;
    readonly placeholder: _angular_core.InputSignal<string>;
    readonly emptyText: _angular_core.InputSignal<string>;
    readonly disabled: _angular_core.InputSignal<boolean>;
    readonly userClass: _angular_core.InputSignal<string>;
    private readonly formDisabled;
    protected readonly isDisabled: _angular_core.Signal<boolean>;
    protected readonly open: _angular_core.WritableSignal<boolean>;
    protected readonly query: _angular_core.WritableSignal<string>;
    private onChange;
    protected onTouched: () => void;
    protected readonly filtered: _angular_core.Signal<UiComboboxOption[]>;
    protected readonly listClass: _angular_core.Signal<string>;
    onSearch(e: Event): void;
    select(opt: UiComboboxOption): void;
    protected onDocumentClick(event: MouseEvent): void;
    writeValue(val: string | null): void;
    registerOnChange(fn: (value: string) => void): void;
    registerOnTouched(fn: () => void): void;
    setDisabledState(isDisabled: boolean): void;
    static ɵfac: _angular_core.ɵɵFactoryDeclaration<UiCombobox, never>;
    static ɵcmp: _angular_core.ɵɵComponentDeclaration<UiCombobox, "ui-combobox", never, { "options": { "alias": "options"; "required": true; "isSignal": true; }; "value": { "alias": "value"; "required": false; "isSignal": true; }; "placeholder": { "alias": "placeholder"; "required": false; "isSignal": true; }; "emptyText": { "alias": "emptyText"; "required": false; "isSignal": true; }; "disabled": { "alias": "disabled"; "required": false; "isSignal": true; }; "userClass": { "alias": "class"; "required": false; "isSignal": true; }; }, { "value": "valueChange"; }, never, never, true, never>;
}

declare class UiCommand {
    readonly placeholder: _angular_core.InputSignal<string>;
    readonly search: _angular_core.ModelSignal<string>;
    readonly userClass: _angular_core.InputSignal<string>;
    protected readonly wrapperClass: _angular_core.Signal<string>;
    static ɵfac: _angular_core.ɵɵFactoryDeclaration<UiCommand, never>;
    static ɵcmp: _angular_core.ɵɵComponentDeclaration<UiCommand, "ui-command", never, { "placeholder": { "alias": "placeholder"; "required": false; "isSignal": true; }; "search": { "alias": "search"; "required": false; "isSignal": true; }; "userClass": { "alias": "class"; "required": false; "isSignal": true; }; }, { "search": "searchChange"; }, never, ["*"], true, never>;
}

declare class UiContextMenu {
    private readonly el;
    protected readonly open: _angular_core.WritableSignal<boolean>;
    protected readonly x: _angular_core.WritableSignal<number>;
    protected readonly y: _angular_core.WritableSignal<number>;
    onRightClick(e: MouseEvent): void;
    protected onDocumentClick(event: MouseEvent): void;
    static ɵfac: _angular_core.ɵɵFactoryDeclaration<UiContextMenu, never>;
    static ɵcmp: _angular_core.ɵɵComponentDeclaration<UiContextMenu, "ui-context-menu", never, {}, {}, never, ["[contextTrigger]", "*"], true, never>;
}

interface UiDataTableColumn<T> {
    key: keyof T & string;
    header: string;
    sortable?: boolean;
    align?: 'left' | 'center' | 'right';
    cell?: (row: T) => string;
}
declare class UiDataTable<T extends Record<string, unknown>> {
    readonly data: _angular_core.InputSignal<T[]>;
    readonly columns: _angular_core.InputSignal<UiDataTableColumn<T>[]>;
    readonly searchable: _angular_core.InputSignal<boolean>;
    readonly searchPlaceholder: _angular_core.InputSignal<string>;
    readonly selectable: _angular_core.InputSignal<boolean>;
    readonly pageSize: _angular_core.InputSignal<number>;
    readonly emptyText: _angular_core.InputSignal<string>;
    readonly userClass: _angular_core.InputSignal<string>;
    readonly rowClick: _angular_core.OutputEmitterRef<T>;
    readonly selectionChange: _angular_core.OutputEmitterRef<T[]>;
    protected readonly searchQuery: _angular_core.WritableSignal<string>;
    protected readonly sortKey: _angular_core.WritableSignal<(keyof T & string) | null>;
    protected readonly sortDir: _angular_core.WritableSignal<"asc" | "desc">;
    protected readonly page: _angular_core.WritableSignal<number>;
    protected readonly selectedIndices: _angular_core.WritableSignal<Set<T>>;
    protected readonly wrapperClass: _angular_core.Signal<string>;
    protected readonly filteredRows: _angular_core.Signal<T[]>;
    protected readonly totalPages: _angular_core.Signal<number>;
    protected readonly pagedRows: _angular_core.Signal<T[]>;
    protected readonly allPageSelected: _angular_core.Signal<boolean>;
    protected formatCell(row: T, col: UiDataTableColumn<T>): string;
    protected onSearch(event: Event): void;
    protected toggleSort(key: keyof T & string): void;
    protected isSelected(row: T): boolean;
    protected toggleRow(row: T): void;
    protected toggleAllPage(): void;
    static ɵfac: _angular_core.ɵɵFactoryDeclaration<UiDataTable<any>, never>;
    static ɵcmp: _angular_core.ɵɵComponentDeclaration<UiDataTable<any>, "ui-data-table", never, { "data": { "alias": "data"; "required": true; "isSignal": true; }; "columns": { "alias": "columns"; "required": true; "isSignal": true; }; "searchable": { "alias": "searchable"; "required": false; "isSignal": true; }; "searchPlaceholder": { "alias": "searchPlaceholder"; "required": false; "isSignal": true; }; "selectable": { "alias": "selectable"; "required": false; "isSignal": true; }; "pageSize": { "alias": "pageSize"; "required": false; "isSignal": true; }; "emptyText": { "alias": "emptyText"; "required": false; "isSignal": true; }; "userClass": { "alias": "class"; "required": false; "isSignal": true; }; }, { "rowClick": "rowClick"; "selectionChange": "selectionChange"; }, never, never, true, never>;
}

declare class UiDatePicker {
    readonly value: _angular_core.ModelSignal<string>;
    readonly label: _angular_core.InputSignal<string>;
    static ɵfac: _angular_core.ɵɵFactoryDeclaration<UiDatePicker, never>;
    static ɵcmp: _angular_core.ɵɵComponentDeclaration<UiDatePicker, "ui-date-picker", never, { "value": { "alias": "value"; "required": false; "isSignal": true; }; "label": { "alias": "label"; "required": false; "isSignal": true; }; }, { "value": "valueChange"; }, never, never, true, never>;
}

declare class UiDialog {
    readonly open: _angular_core.ModelSignal<boolean>;
    readonly closeOnBackdrop: _angular_core.InputSignal<boolean>;
    readonly closeOnEscape: _angular_core.InputSignal<boolean>;
    readonly showCloseButton: _angular_core.InputSignal<boolean>;
    readonly userClass: _angular_core.InputSignal<string>;
    protected readonly contentClass: _angular_core.Signal<string>;
    protected onEscape(): void;
    onBackdropClick(): void;
    close(): void;
    static ɵfac: _angular_core.ɵɵFactoryDeclaration<UiDialog, never>;
    static ɵcmp: _angular_core.ɵɵComponentDeclaration<UiDialog, "ui-dialog", never, { "open": { "alias": "open"; "required": false; "isSignal": true; }; "closeOnBackdrop": { "alias": "closeOnBackdrop"; "required": false; "isSignal": true; }; "closeOnEscape": { "alias": "closeOnEscape"; "required": false; "isSignal": true; }; "showCloseButton": { "alias": "showCloseButton"; "required": false; "isSignal": true; }; "userClass": { "alias": "class"; "required": false; "isSignal": true; }; }, { "open": "openChange"; }, never, ["*"], true, never>;
}

type UiDir = 'ltr' | 'rtl';
declare class UiDirectionService {
    readonly dir: _angular_core.WritableSignal<UiDir>;
    readonly isRtl: _angular_core.Signal<boolean>;
    constructor();
    setDir(dir: UiDir): void;
    toggle(): void;
    static ɵfac: _angular_core.ɵɵFactoryDeclaration<UiDirectionService, never>;
    static ɵprov: _angular_core.ɵɵInjectableDeclaration<UiDirectionService>;
}
declare class UiDirection {
    private readonly dirService;
    readonly uiDir: _angular_core.InputSignal<"" | UiDir>;
    protected readonly resolvedDir: _angular_core.Signal<UiDir>;
    static ɵfac: _angular_core.ɵɵFactoryDeclaration<UiDirection, never>;
    static ɵdir: _angular_core.ɵɵDirectiveDeclaration<UiDirection, "[uiDir]", never, { "uiDir": { "alias": "uiDir"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}

declare class UiDrawer {
    readonly open: _angular_core.ModelSignal<boolean>;
    readonly userClass: _angular_core.InputSignal<string>;
    protected readonly panelClass: _angular_core.Signal<string>;
    protected onEscape(): void;
    static ɵfac: _angular_core.ɵɵFactoryDeclaration<UiDrawer, never>;
    static ɵcmp: _angular_core.ɵɵComponentDeclaration<UiDrawer, "ui-drawer", never, { "open": { "alias": "open"; "required": false; "isSignal": true; }; "userClass": { "alias": "class"; "required": false; "isSignal": true; }; }, { "open": "openChange"; }, never, ["*"], true, never>;
}

declare class UiDropdownMenu {
    private readonly el;
    readonly open: _angular_core.ModelSignal<boolean>;
    readonly align: _angular_core.InputSignal<"start" | "end">;
    readonly userClass: _angular_core.InputSignal<string>;
    protected readonly menuClass: _angular_core.Signal<string>;
    protected onDocumentClick(event: MouseEvent): void;
    protected onEscape(): void;
    static ɵfac: _angular_core.ɵɵFactoryDeclaration<UiDropdownMenu, never>;
    static ɵcmp: _angular_core.ɵɵComponentDeclaration<UiDropdownMenu, "ui-dropdown-menu", never, { "open": { "alias": "open"; "required": false; "isSignal": true; }; "align": { "alias": "align"; "required": false; "isSignal": true; }; "userClass": { "alias": "class"; "required": false; "isSignal": true; }; }, { "open": "openChange"; }, never, ["[dropdownTrigger]", "*"], true, never>;
}

declare class UiEmpty {
    readonly title: _angular_core.InputSignal<string>;
    readonly description: _angular_core.InputSignal<string>;
    static ɵfac: _angular_core.ɵɵFactoryDeclaration<UiEmpty, never>;
    static ɵcmp: _angular_core.ɵɵComponentDeclaration<UiEmpty, "ui-empty", never, { "title": { "alias": "title"; "required": true; "isSignal": true; }; "description": { "alias": "description"; "required": false; "isSignal": true; }; }, {}, never, ["*"], true, never>;
}

declare class UiField {
    readonly userClass: _angular_core.InputSignal<string>;
    protected readonly c: _angular_core.Signal<string>;
    static ɵfac: _angular_core.ɵɵFactoryDeclaration<UiField, never>;
    static ɵdir: _angular_core.ɵɵDirectiveDeclaration<UiField, "[uiField]", never, { "userClass": { "alias": "class"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
declare class UiFieldDescription {
    readonly userClass: _angular_core.InputSignal<string>;
    protected readonly c: _angular_core.Signal<string>;
    static ɵfac: _angular_core.ɵɵFactoryDeclaration<UiFieldDescription, never>;
    static ɵdir: _angular_core.ɵɵDirectiveDeclaration<UiFieldDescription, "[uiFieldDescription]", never, { "userClass": { "alias": "class"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
declare class UiFieldError {
    readonly userClass: _angular_core.InputSignal<string>;
    protected readonly c: _angular_core.Signal<string>;
    static ɵfac: _angular_core.ɵɵFactoryDeclaration<UiFieldError, never>;
    static ɵdir: _angular_core.ɵɵDirectiveDeclaration<UiFieldError, "[uiFieldError]", never, { "userClass": { "alias": "class"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}

declare class UiHoverCard {
    readonly userClass: _angular_core.InputSignal<string>;
    protected readonly open: _angular_core.WritableSignal<boolean>;
    protected readonly cardClass: _angular_core.Signal<string>;
    static ɵfac: _angular_core.ɵɵFactoryDeclaration<UiHoverCard, never>;
    static ɵcmp: _angular_core.ɵɵComponentDeclaration<UiHoverCard, "ui-hover-card", never, { "userClass": { "alias": "class"; "required": false; "isSignal": true; }; }, {}, never, ["[hoverTrigger]", "*"], true, never>;
}

declare class UiInputGroup {
    readonly userClass: _angular_core.InputSignal<string>;
    protected readonly c: _angular_core.Signal<string>;
    static ɵfac: _angular_core.ɵɵFactoryDeclaration<UiInputGroup, never>;
    static ɵdir: _angular_core.ɵɵDirectiveDeclaration<UiInputGroup, "[uiInputGroup]", never, { "userClass": { "alias": "class"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}

declare class UiInputOtp implements ControlValueAccessor {
    readonly length: _angular_core.InputSignal<number>;
    readonly value: _angular_core.ModelSignal<string>;
    readonly disabled: _angular_core.InputSignal<boolean>;
    readonly userClass: _angular_core.InputSignal<string>;
    private readonly inputs;
    private readonly formDisabled;
    protected readonly isDisabled: _angular_core.Signal<boolean>;
    private onChange;
    protected onTouched: () => void;
    protected readonly indices: _angular_core.Signal<number[]>;
    protected readonly containerClass: _angular_core.Signal<string>;
    protected charAt(index: number): string;
    onDigit(index: number, e: Event): void;
    protected onKeyDown(index: number, e: KeyboardEvent): void;
    protected onPaste(e: ClipboardEvent): void;
    writeValue(val: string | null): void;
    registerOnChange(fn: (value: string) => void): void;
    registerOnTouched(fn: () => void): void;
    setDisabledState(isDisabled: boolean): void;
    static ɵfac: _angular_core.ɵɵFactoryDeclaration<UiInputOtp, never>;
    static ɵcmp: _angular_core.ɵɵComponentDeclaration<UiInputOtp, "ui-input-otp", never, { "length": { "alias": "length"; "required": false; "isSignal": true; }; "value": { "alias": "value"; "required": false; "isSignal": true; }; "disabled": { "alias": "disabled"; "required": false; "isSignal": true; }; "userClass": { "alias": "class"; "required": false; "isSignal": true; }; }, { "value": "valueChange"; }, never, never, true, never>;
}

declare class UiInput {
    readonly userClass: _angular_core.InputSignal<string>;
    protected readonly computedClass: _angular_core.Signal<string>;
    static ɵfac: _angular_core.ɵɵFactoryDeclaration<UiInput, never>;
    static ɵdir: _angular_core.ɵɵDirectiveDeclaration<UiInput, "input[uiInput]", never, { "userClass": { "alias": "class"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}

declare const itemVariants: (props?: ({
    variant?: "default" | "outline" | "muted" | null | undefined;
    size?: "default" | "sm" | null | undefined;
} & class_variance_authority_types.ClassProp) | undefined) => string;
type ItemVariants = VariantProps<typeof itemVariants>;
declare class UiItemGroup {
    readonly userClass: _angular_core.InputSignal<string>;
    protected readonly c: _angular_core.Signal<string>;
    static ɵfac: _angular_core.ɵɵFactoryDeclaration<UiItemGroup, never>;
    static ɵdir: _angular_core.ɵɵDirectiveDeclaration<UiItemGroup, "[uiItemGroup]", never, { "userClass": { "alias": "class"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
declare class UiItemSeparator {
    readonly userClass: _angular_core.InputSignal<string>;
    protected readonly c: _angular_core.Signal<string>;
    static ɵfac: _angular_core.ɵɵFactoryDeclaration<UiItemSeparator, never>;
    static ɵdir: _angular_core.ɵɵDirectiveDeclaration<UiItemSeparator, "[uiItemSeparator]", never, { "userClass": { "alias": "class"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
declare class UiItem {
    readonly variant: _angular_core.InputSignal<"default" | "outline" | "muted" | null | undefined>;
    readonly size: _angular_core.InputSignal<"default" | "sm" | null | undefined>;
    readonly userClass: _angular_core.InputSignal<string>;
    protected readonly c: _angular_core.Signal<string>;
    static ɵfac: _angular_core.ɵɵFactoryDeclaration<UiItem, never>;
    static ɵdir: _angular_core.ɵɵDirectiveDeclaration<UiItem, "[uiItem]", never, { "variant": { "alias": "variant"; "required": false; "isSignal": true; }; "size": { "alias": "size"; "required": false; "isSignal": true; }; "userClass": { "alias": "class"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
declare class UiItemMedia {
    readonly variant: _angular_core.InputSignal<"default" | "icon" | "image">;
    readonly userClass: _angular_core.InputSignal<string>;
    protected readonly c: _angular_core.Signal<string>;
    static ɵfac: _angular_core.ɵɵFactoryDeclaration<UiItemMedia, never>;
    static ɵdir: _angular_core.ɵɵDirectiveDeclaration<UiItemMedia, "[uiItemMedia]", never, { "variant": { "alias": "variant"; "required": false; "isSignal": true; }; "userClass": { "alias": "class"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
declare class UiItemContent {
    readonly userClass: _angular_core.InputSignal<string>;
    protected readonly c: _angular_core.Signal<string>;
    static ɵfac: _angular_core.ɵɵFactoryDeclaration<UiItemContent, never>;
    static ɵdir: _angular_core.ɵɵDirectiveDeclaration<UiItemContent, "[uiItemContent]", never, { "userClass": { "alias": "class"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
declare class UiItemTitle {
    readonly userClass: _angular_core.InputSignal<string>;
    protected readonly c: _angular_core.Signal<string>;
    static ɵfac: _angular_core.ɵɵFactoryDeclaration<UiItemTitle, never>;
    static ɵdir: _angular_core.ɵɵDirectiveDeclaration<UiItemTitle, "[uiItemTitle]", never, { "userClass": { "alias": "class"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
declare class UiItemDescription {
    readonly userClass: _angular_core.InputSignal<string>;
    protected readonly c: _angular_core.Signal<string>;
    static ɵfac: _angular_core.ɵɵFactoryDeclaration<UiItemDescription, never>;
    static ɵdir: _angular_core.ɵɵDirectiveDeclaration<UiItemDescription, "[uiItemDescription]", never, { "userClass": { "alias": "class"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
declare class UiItemActions {
    readonly userClass: _angular_core.InputSignal<string>;
    protected readonly c: _angular_core.Signal<string>;
    static ɵfac: _angular_core.ɵɵFactoryDeclaration<UiItemActions, never>;
    static ɵdir: _angular_core.ɵɵDirectiveDeclaration<UiItemActions, "[uiItemActions]", never, { "userClass": { "alias": "class"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
declare class UiItemHeader {
    readonly userClass: _angular_core.InputSignal<string>;
    protected readonly c: _angular_core.Signal<string>;
    static ɵfac: _angular_core.ɵɵFactoryDeclaration<UiItemHeader, never>;
    static ɵdir: _angular_core.ɵɵDirectiveDeclaration<UiItemHeader, "[uiItemHeader]", never, { "userClass": { "alias": "class"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
declare class UiItemFooter {
    readonly userClass: _angular_core.InputSignal<string>;
    protected readonly c: _angular_core.Signal<string>;
    static ɵfac: _angular_core.ɵɵFactoryDeclaration<UiItemFooter, never>;
    static ɵdir: _angular_core.ɵɵDirectiveDeclaration<UiItemFooter, "[uiItemFooter]", never, { "userClass": { "alias": "class"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}

declare class UiKbd {
    readonly userClass: _angular_core.InputSignal<string>;
    protected readonly c: _angular_core.Signal<string>;
    static ɵfac: _angular_core.ɵɵFactoryDeclaration<UiKbd, never>;
    static ɵdir: _angular_core.ɵɵDirectiveDeclaration<UiKbd, "kbd[uiKbd]", never, { "userClass": { "alias": "class"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}

declare class UiLabel {
    readonly userClass: _angular_core.InputSignal<string>;
    protected readonly computedClass: _angular_core.Signal<string>;
    static ɵfac: _angular_core.ɵɵFactoryDeclaration<UiLabel, never>;
    static ɵdir: _angular_core.ɵɵDirectiveDeclaration<UiLabel, "label[uiLabel]", never, { "userClass": { "alias": "class"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}

declare class UiMarker {
    readonly label: _angular_core.InputSignal<string>;
    readonly userClass: _angular_core.InputSignal<string>;
    protected readonly computedClass: _angular_core.Signal<string>;
    static ɵfac: _angular_core.ɵɵFactoryDeclaration<UiMarker, never>;
    static ɵcmp: _angular_core.ɵɵComponentDeclaration<UiMarker, "ui-marker", never, { "label": { "alias": "label"; "required": true; "isSignal": true; }; "userClass": { "alias": "class"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}

declare class UiMenubar {
    readonly userClass: _angular_core.InputSignal<string>;
    protected readonly c: _angular_core.Signal<string>;
    static ɵfac: _angular_core.ɵɵFactoryDeclaration<UiMenubar, never>;
    static ɵdir: _angular_core.ɵɵDirectiveDeclaration<UiMenubar, "[uiMenubar]", never, { "userClass": { "alias": "class"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}

declare class UiMessageScroller {
    readonly autoScrollTrigger: _angular_core.InputSignal<unknown>;
    readonly fadeEdges: _angular_core.InputSignal<boolean>;
    readonly threshold: _angular_core.InputSignal<number>;
    readonly userClass: _angular_core.InputSignal<string>;
    private readonly viewport;
    protected readonly isAtBottom: _angular_core.WritableSignal<boolean>;
    protected readonly showScrollButton: _angular_core.Signal<boolean>;
    protected readonly viewportClass: _angular_core.Signal<string>;
    constructor();
    protected onScroll(): void;
    scrollToBottom(smooth?: boolean): void;
    static ɵfac: _angular_core.ɵɵFactoryDeclaration<UiMessageScroller, never>;
    static ɵcmp: _angular_core.ɵɵComponentDeclaration<UiMessageScroller, "ui-message-scroller", never, { "autoScrollTrigger": { "alias": "autoScrollTrigger"; "required": false; "isSignal": true; }; "fadeEdges": { "alias": "fadeEdges"; "required": false; "isSignal": true; }; "threshold": { "alias": "threshold"; "required": false; "isSignal": true; }; "userClass": { "alias": "class"; "required": false; "isSignal": true; }; }, {}, never, ["*"], true, never>;
}

declare class UiMessage {
    readonly role: _angular_core.InputSignal<"user" | "assistant" | "system">;
    readonly author: _angular_core.InputSignal<string>;
    readonly userClass: _angular_core.InputSignal<string>;
    protected readonly computedClass: _angular_core.Signal<string>;
    static ɵfac: _angular_core.ɵɵFactoryDeclaration<UiMessage, never>;
    static ɵcmp: _angular_core.ɵɵComponentDeclaration<UiMessage, "ui-message", never, { "role": { "alias": "role"; "required": false; "isSignal": true; }; "author": { "alias": "author"; "required": false; "isSignal": true; }; "userClass": { "alias": "class"; "required": false; "isSignal": true; }; }, {}, never, ["*"], true, never>;
}

declare class UiNativeSelectOption {
    static ɵfac: _angular_core.ɵɵFactoryDeclaration<UiNativeSelectOption, never>;
    static ɵdir: _angular_core.ɵɵDirectiveDeclaration<UiNativeSelectOption, "option[uiNativeSelectOption]", never, {}, {}, never, never, true, never>;
}
declare class UiNativeSelectOptGroup {
    static ɵfac: _angular_core.ɵɵFactoryDeclaration<UiNativeSelectOptGroup, never>;
    static ɵdir: _angular_core.ɵɵDirectiveDeclaration<UiNativeSelectOptGroup, "optgroup[uiNativeSelectOptGroup]", never, {}, {}, never, never, true, never>;
}
declare class UiNativeSelect implements ControlValueAccessor {
    readonly value: _angular_core.ModelSignal<string>;
    readonly size: _angular_core.InputSignal<"default" | "sm">;
    readonly disabled: _angular_core.InputSignal<boolean>;
    readonly invalid: _angular_core.InputSignal<boolean>;
    readonly userClass: _angular_core.InputSignal<string>;
    private readonly formDisabled;
    protected readonly isDisabled: _angular_core.Signal<boolean>;
    private onChange;
    protected onTouched: () => void;
    protected readonly selectClass: _angular_core.Signal<string>;
    protected onSelectChange(event: Event): void;
    writeValue(val: string | null): void;
    registerOnChange(fn: (value: string) => void): void;
    registerOnTouched(fn: () => void): void;
    setDisabledState(isDisabled: boolean): void;
    static ɵfac: _angular_core.ɵɵFactoryDeclaration<UiNativeSelect, never>;
    static ɵcmp: _angular_core.ɵɵComponentDeclaration<UiNativeSelect, "ui-native-select", never, { "value": { "alias": "value"; "required": false; "isSignal": true; }; "size": { "alias": "size"; "required": false; "isSignal": true; }; "disabled": { "alias": "disabled"; "required": false; "isSignal": true; }; "invalid": { "alias": "invalid"; "required": false; "isSignal": true; }; "userClass": { "alias": "class"; "required": false; "isSignal": true; }; }, { "value": "valueChange"; }, never, ["*"], true, never>;
}

declare class UiNavigationMenu {
    readonly userClass: _angular_core.InputSignal<string>;
    protected readonly c: _angular_core.Signal<string>;
    static ɵfac: _angular_core.ɵɵFactoryDeclaration<UiNavigationMenu, never>;
    static ɵdir: _angular_core.ɵɵDirectiveDeclaration<UiNavigationMenu, "nav[uiNavigationMenu]", never, { "userClass": { "alias": "class"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}

declare class UiPagination {
    readonly page: _angular_core.ModelSignal<number>;
    readonly totalPages: _angular_core.InputSignal<number>;
    static ɵfac: _angular_core.ɵɵFactoryDeclaration<UiPagination, never>;
    static ɵcmp: _angular_core.ɵɵComponentDeclaration<UiPagination, "ui-pagination", never, { "page": { "alias": "page"; "required": false; "isSignal": true; }; "totalPages": { "alias": "totalPages"; "required": false; "isSignal": true; }; }, { "page": "pageChange"; }, never, never, true, never>;
}

declare class UiPopover {
    private readonly el;
    readonly open: _angular_core.ModelSignal<boolean>;
    readonly align: _angular_core.InputSignal<"center" | "start" | "end">;
    readonly userClass: _angular_core.InputSignal<string>;
    protected readonly panelClass: _angular_core.Signal<string>;
    protected onDocumentClick(event: MouseEvent): void;
    protected onEscape(): void;
    static ɵfac: _angular_core.ɵɵFactoryDeclaration<UiPopover, never>;
    static ɵcmp: _angular_core.ɵɵComponentDeclaration<UiPopover, "ui-popover", never, { "open": { "alias": "open"; "required": false; "isSignal": true; }; "align": { "alias": "align"; "required": false; "isSignal": true; }; "userClass": { "alias": "class"; "required": false; "isSignal": true; }; }, { "open": "openChange"; }, never, ["[popoverTrigger]", "*"], true, never>;
}

declare class UiProgress {
    readonly value: _angular_core.InputSignal<number>;
    readonly max: _angular_core.InputSignal<number>;
    readonly userClass: _angular_core.InputSignal<string>;
    protected readonly percentage: _angular_core.Signal<number>;
    protected readonly containerClass: _angular_core.Signal<string>;
    static ɵfac: _angular_core.ɵɵFactoryDeclaration<UiProgress, never>;
    static ɵcmp: _angular_core.ɵɵComponentDeclaration<UiProgress, "ui-progress", never, { "value": { "alias": "value"; "required": false; "isSignal": true; }; "max": { "alias": "max"; "required": false; "isSignal": true; }; "userClass": { "alias": "class"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}

interface UiQuestion {
    id: string;
    prompt: string;
    description?: string;
    type: 'single' | 'multiple' | 'text' | 'rating';
    options?: string[];
    required?: boolean;
    maxRating?: number;
}
type UiQuestionnaireAnswers = Record<string, string | string[] | number>;
declare class UiQuestionnaire {
    readonly questions: _angular_core.InputSignal<UiQuestion[]>;
    readonly submitLabel: _angular_core.InputSignal<string>;
    readonly userClass: _angular_core.InputSignal<string>;
    readonly submitted: _angular_core.OutputEmitterRef<UiQuestionnaireAnswers>;
    protected readonly step: _angular_core.WritableSignal<number>;
    protected readonly answers: _angular_core.WritableSignal<UiQuestionnaireAnswers>;
    protected readonly currentQuestion: _angular_core.Signal<UiQuestion>;
    protected readonly progressPercent: _angular_core.Signal<number>;
    protected readonly canProceed: _angular_core.Signal<boolean>;
    protected readonly containerClass: _angular_core.Signal<string>;
    protected ratingScale(max: number): number[];
    protected textAnswer(id: string): string;
    protected isMultiSelected(id: string, opt: string): boolean;
    protected setAnswer(id: string, value: string | number): void;
    protected toggleMulti(id: string, opt: string): void;
    protected prev(): void;
    protected next(): void;
    protected submit(): void;
    static ɵfac: _angular_core.ɵɵFactoryDeclaration<UiQuestionnaire, never>;
    static ɵcmp: _angular_core.ɵɵComponentDeclaration<UiQuestionnaire, "ui-questionnaire", never, { "questions": { "alias": "questions"; "required": true; "isSignal": true; }; "submitLabel": { "alias": "submitLabel"; "required": false; "isSignal": true; }; "userClass": { "alias": "class"; "required": false; "isSignal": true; }; }, { "submitted": "submitted"; }, never, never, true, never>;
}

interface UiRadioOption {
    value: string;
    label: string;
    disabled?: boolean;
}
declare class UiRadioGroup implements ControlValueAccessor {
    readonly options: _angular_core.InputSignal<UiRadioOption[]>;
    readonly name: _angular_core.InputSignal<string>;
    readonly value: _angular_core.ModelSignal<string>;
    readonly disabled: _angular_core.InputSignal<boolean>;
    readonly userClass: _angular_core.InputSignal<string>;
    private readonly formDisabled;
    protected readonly isDisabled: _angular_core.Signal<boolean>;
    private onChange;
    protected onTouched: () => void;
    protected readonly groupClass: _angular_core.Signal<string>;
    protected select(val: string): void;
    writeValue(val: string | null): void;
    registerOnChange(fn: (value: string) => void): void;
    registerOnTouched(fn: () => void): void;
    setDisabledState(isDisabled: boolean): void;
    static ɵfac: _angular_core.ɵɵFactoryDeclaration<UiRadioGroup, never>;
    static ɵcmp: _angular_core.ɵɵComponentDeclaration<UiRadioGroup, "ui-radio-group", never, { "options": { "alias": "options"; "required": true; "isSignal": true; }; "name": { "alias": "name"; "required": false; "isSignal": true; }; "value": { "alias": "value"; "required": false; "isSignal": true; }; "disabled": { "alias": "disabled"; "required": false; "isSignal": true; }; "userClass": { "alias": "class"; "required": false; "isSignal": true; }; }, { "value": "valueChange"; }, never, never, true, never>;
}

declare class UiResizablePanel {
    readonly userClass: _angular_core.InputSignal<string>;
    protected readonly c: _angular_core.Signal<string>;
    static ɵfac: _angular_core.ɵɵFactoryDeclaration<UiResizablePanel, never>;
    static ɵdir: _angular_core.ɵɵDirectiveDeclaration<UiResizablePanel, "[uiResizablePanel]", never, { "userClass": { "alias": "class"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}

declare class UiScrollArea {
    readonly fade: _angular_core.InputSignal<boolean>;
    readonly userClass: _angular_core.InputSignal<string>;
    protected readonly c: _angular_core.Signal<string>;
    static ɵfac: _angular_core.ɵɵFactoryDeclaration<UiScrollArea, never>;
    static ɵdir: _angular_core.ɵɵDirectiveDeclaration<UiScrollArea, "[uiScrollArea]", never, { "fade": { "alias": "fade"; "required": false; "isSignal": true; }; "userClass": { "alias": "class"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}

interface UiSelectOption {
    value: string;
    label: string;
    disabled?: boolean;
}
declare class UiSelect implements ControlValueAccessor {
    readonly options: _angular_core.InputSignal<UiSelectOption[]>;
    readonly value: _angular_core.ModelSignal<string>;
    readonly placeholder: _angular_core.InputSignal<string>;
    readonly disabled: _angular_core.InputSignal<boolean>;
    readonly userClass: _angular_core.InputSignal<string>;
    private readonly formDisabled;
    protected readonly isDisabled: _angular_core.Signal<boolean>;
    private onChange;
    protected onTouched: () => void;
    protected readonly computedClass: _angular_core.Signal<string>;
    onSelectChange(event: Event): void;
    writeValue(val: string | null): void;
    registerOnChange(fn: (value: string) => void): void;
    registerOnTouched(fn: () => void): void;
    setDisabledState(isDisabled: boolean): void;
    static ɵfac: _angular_core.ɵɵFactoryDeclaration<UiSelect, never>;
    static ɵcmp: _angular_core.ɵɵComponentDeclaration<UiSelect, "ui-select", never, { "options": { "alias": "options"; "required": true; "isSignal": true; }; "value": { "alias": "value"; "required": false; "isSignal": true; }; "placeholder": { "alias": "placeholder"; "required": false; "isSignal": true; }; "disabled": { "alias": "disabled"; "required": false; "isSignal": true; }; "userClass": { "alias": "class"; "required": false; "isSignal": true; }; }, { "value": "valueChange"; }, never, never, true, never>;
}

declare class UiSeparator {
    readonly orientation: _angular_core.InputSignal<"horizontal" | "vertical">;
    readonly decorative: _angular_core.InputSignal<boolean>;
    readonly userClass: _angular_core.InputSignal<string>;
    protected readonly computedClass: _angular_core.Signal<string>;
    static ɵfac: _angular_core.ɵɵFactoryDeclaration<UiSeparator, never>;
    static ɵcmp: _angular_core.ɵɵComponentDeclaration<UiSeparator, "ui-separator", never, { "orientation": { "alias": "orientation"; "required": false; "isSignal": true; }; "decorative": { "alias": "decorative"; "required": false; "isSignal": true; }; "userClass": { "alias": "class"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}

declare class UiSheet {
    readonly open: _angular_core.ModelSignal<boolean>;
    readonly side: _angular_core.InputSignal<"left" | "right" | "top" | "bottom">;
    readonly userClass: _angular_core.InputSignal<string>;
    protected readonly panelClass: _angular_core.Signal<string>;
    protected onEscape(): void;
    static ɵfac: _angular_core.ɵɵFactoryDeclaration<UiSheet, never>;
    static ɵcmp: _angular_core.ɵɵComponentDeclaration<UiSheet, "ui-sheet", never, { "open": { "alias": "open"; "required": false; "isSignal": true; }; "side": { "alias": "side"; "required": false; "isSignal": true; }; "userClass": { "alias": "class"; "required": false; "isSignal": true; }; }, { "open": "openChange"; }, never, ["*"], true, never>;
}

declare class UiSidebar {
    readonly collapsed: _angular_core.ModelSignal<boolean>;
    readonly userClass: _angular_core.InputSignal<string>;
    protected readonly asideClass: _angular_core.Signal<string>;
    static ɵfac: _angular_core.ɵɵFactoryDeclaration<UiSidebar, never>;
    static ɵcmp: _angular_core.ɵɵComponentDeclaration<UiSidebar, "ui-sidebar", never, { "collapsed": { "alias": "collapsed"; "required": false; "isSignal": true; }; "userClass": { "alias": "class"; "required": false; "isSignal": true; }; }, { "collapsed": "collapsedChange"; }, never, ["*"], true, never>;
}

declare class UiSkeleton {
    readonly userClass: _angular_core.InputSignal<string>;
    protected readonly computedClass: _angular_core.Signal<string>;
    static ɵfac: _angular_core.ɵɵFactoryDeclaration<UiSkeleton, never>;
    static ɵcmp: _angular_core.ɵɵComponentDeclaration<UiSkeleton, "ui-skeleton", never, { "userClass": { "alias": "class"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}

declare class UiSlider implements ControlValueAccessor {
    readonly value: _angular_core.ModelSignal<number>;
    readonly min: _angular_core.InputSignal<number>;
    readonly max: _angular_core.InputSignal<number>;
    readonly step: _angular_core.InputSignal<number>;
    readonly disabled: _angular_core.InputSignal<boolean>;
    readonly userClass: _angular_core.InputSignal<string>;
    private readonly formDisabled;
    protected readonly isDisabled: _angular_core.Signal<boolean>;
    private onChange;
    protected onTouched: () => void;
    protected readonly computedClass: _angular_core.Signal<string>;
    protected onSlide(event: Event): void;
    writeValue(val: number | null): void;
    registerOnChange(fn: (value: number) => void): void;
    registerOnTouched(fn: () => void): void;
    setDisabledState(isDisabled: boolean): void;
    static ɵfac: _angular_core.ɵɵFactoryDeclaration<UiSlider, never>;
    static ɵcmp: _angular_core.ɵɵComponentDeclaration<UiSlider, "ui-slider", never, { "value": { "alias": "value"; "required": false; "isSignal": true; }; "min": { "alias": "min"; "required": false; "isSignal": true; }; "max": { "alias": "max"; "required": false; "isSignal": true; }; "step": { "alias": "step"; "required": false; "isSignal": true; }; "disabled": { "alias": "disabled"; "required": false; "isSignal": true; }; "userClass": { "alias": "class"; "required": false; "isSignal": true; }; }, { "value": "valueChange"; }, never, never, true, never>;
}

declare class UiSpinner {
    readonly userClass: _angular_core.InputSignal<string>;
    protected readonly c: _angular_core.Signal<string>;
    static ɵfac: _angular_core.ɵɵFactoryDeclaration<UiSpinner, never>;
    static ɵcmp: _angular_core.ɵɵComponentDeclaration<UiSpinner, "ui-spinner", never, { "userClass": { "alias": "class"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}

declare class UiSwitch implements ControlValueAccessor {
    readonly checked: _angular_core.ModelSignal<boolean>;
    readonly disabled: _angular_core.InputSignal<boolean>;
    readonly userClass: _angular_core.InputSignal<string>;
    private readonly formDisabled;
    protected readonly isDisabled: _angular_core.Signal<boolean>;
    private onChange;
    protected onTouched: () => void;
    protected readonly buttonClass: _angular_core.Signal<string>;
    protected readonly thumbClass: _angular_core.Signal<string>;
    toggle(): void;
    writeValue(val: boolean | null): void;
    registerOnChange(fn: (value: boolean) => void): void;
    registerOnTouched(fn: () => void): void;
    setDisabledState(isDisabled: boolean): void;
    static ɵfac: _angular_core.ɵɵFactoryDeclaration<UiSwitch, never>;
    static ɵcmp: _angular_core.ɵɵComponentDeclaration<UiSwitch, "ui-switch", never, { "checked": { "alias": "checked"; "required": false; "isSignal": true; }; "disabled": { "alias": "disabled"; "required": false; "isSignal": true; }; "userClass": { "alias": "class"; "required": false; "isSignal": true; }; }, { "checked": "checkedChange"; }, never, never, true, never>;
}

declare class UiTable {
    readonly userClass: _angular_core.InputSignal<string>;
    protected readonly c: _angular_core.Signal<string>;
    static ɵfac: _angular_core.ɵɵFactoryDeclaration<UiTable, never>;
    static ɵdir: _angular_core.ɵɵDirectiveDeclaration<UiTable, "table[uiTable]", never, { "userClass": { "alias": "class"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
declare class UiTableHeader {
    readonly userClass: _angular_core.InputSignal<string>;
    protected readonly c: _angular_core.Signal<string>;
    static ɵfac: _angular_core.ɵɵFactoryDeclaration<UiTableHeader, never>;
    static ɵdir: _angular_core.ɵɵDirectiveDeclaration<UiTableHeader, "thead[uiTableHeader]", never, { "userClass": { "alias": "class"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
declare class UiTableBody {
    readonly userClass: _angular_core.InputSignal<string>;
    protected readonly c: _angular_core.Signal<string>;
    static ɵfac: _angular_core.ɵɵFactoryDeclaration<UiTableBody, never>;
    static ɵdir: _angular_core.ɵɵDirectiveDeclaration<UiTableBody, "tbody[uiTableBody]", never, { "userClass": { "alias": "class"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
declare class UiTableRow {
    readonly userClass: _angular_core.InputSignal<string>;
    protected readonly c: _angular_core.Signal<string>;
    static ɵfac: _angular_core.ɵɵFactoryDeclaration<UiTableRow, never>;
    static ɵdir: _angular_core.ɵɵDirectiveDeclaration<UiTableRow, "tr[uiTableRow]", never, { "userClass": { "alias": "class"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
declare class UiTableHead {
    readonly userClass: _angular_core.InputSignal<string>;
    protected readonly c: _angular_core.Signal<string>;
    static ɵfac: _angular_core.ɵɵFactoryDeclaration<UiTableHead, never>;
    static ɵdir: _angular_core.ɵɵDirectiveDeclaration<UiTableHead, "th[uiTableHead]", never, { "userClass": { "alias": "class"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
declare class UiTableCell {
    readonly userClass: _angular_core.InputSignal<string>;
    protected readonly c: _angular_core.Signal<string>;
    static ɵfac: _angular_core.ɵɵFactoryDeclaration<UiTableCell, never>;
    static ɵdir: _angular_core.ɵɵDirectiveDeclaration<UiTableCell, "td[uiTableCell]", never, { "userClass": { "alias": "class"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}

interface UiTabItem {
    id: string;
    label: string;
}
declare class UiTabs {
    readonly tabs: _angular_core.InputSignal<UiTabItem[]>;
    readonly activeTab: _angular_core.ModelSignal<string>;
    static ɵfac: _angular_core.ɵɵFactoryDeclaration<UiTabs, never>;
    static ɵcmp: _angular_core.ɵɵComponentDeclaration<UiTabs, "ui-tabs", never, { "tabs": { "alias": "tabs"; "required": true; "isSignal": true; }; "activeTab": { "alias": "activeTab"; "required": true; "isSignal": true; }; }, { "activeTab": "activeTabChange"; }, never, ["*"], true, never>;
}

declare class UiTextarea {
    private readonly el;
    readonly autosize: _angular_core.InputSignal<boolean>;
    readonly resize: _angular_core.InputSignal<"horizontal" | "vertical" | "none" | "both">;
    readonly userClass: _angular_core.InputSignal<string>;
    protected readonly computedClass: _angular_core.Signal<string>;
    protected onInput(): void;
    static ɵfac: _angular_core.ɵɵFactoryDeclaration<UiTextarea, never>;
    static ɵdir: _angular_core.ɵɵDirectiveDeclaration<UiTextarea, "textarea[uiTextarea]", never, { "autosize": { "alias": "autosize"; "required": false; "isSignal": true; }; "resize": { "alias": "resize"; "required": false; "isSignal": true; }; "userClass": { "alias": "class"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}

interface UiToast {
    id: number;
    title: string;
    description?: string;
    variant?: 'default' | 'destructive';
}
declare class UiToastService {
    private counter;
    readonly toasts: _angular_core.WritableSignal<UiToast[]>;
    show(toast: Omit<UiToast, 'id'>, durationMs?: number): number;
    dismiss(id: number): void;
    static ɵfac: _angular_core.ɵɵFactoryDeclaration<UiToastService, never>;
    static ɵprov: _angular_core.ɵɵInjectableDeclaration<UiToastService>;
}

declare class UiToaster {
    protected readonly toastService: UiToastService;
    protected getToastClass(variant?: 'default' | 'destructive'): string;
    static ɵfac: _angular_core.ɵɵFactoryDeclaration<UiToaster, never>;
    static ɵcmp: _angular_core.ɵɵComponentDeclaration<UiToaster, "ui-toaster", never, {}, {}, never, never, true, never>;
}

declare class UiToggleGroup {
    readonly userClass: _angular_core.InputSignal<string>;
    protected readonly c: _angular_core.Signal<string>;
    static ɵfac: _angular_core.ɵɵFactoryDeclaration<UiToggleGroup, never>;
    static ɵdir: _angular_core.ɵɵDirectiveDeclaration<UiToggleGroup, "[uiToggleGroup]", never, { "userClass": { "alias": "class"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}

declare class UiToggle {
    readonly pressed: _angular_core.ModelSignal<boolean>;
    readonly userClass: _angular_core.InputSignal<string>;
    protected readonly btnClass: _angular_core.Signal<string>;
    static ɵfac: _angular_core.ɵɵFactoryDeclaration<UiToggle, never>;
    static ɵcmp: _angular_core.ɵɵComponentDeclaration<UiToggle, "ui-toggle", never, { "pressed": { "alias": "pressed"; "required": false; "isSignal": true; }; "userClass": { "alias": "class"; "required": false; "isSignal": true; }; }, { "pressed": "pressedChange"; }, never, ["*"], true, never>;
}

declare class UiTooltip {
    readonly content: _angular_core.InputSignal<string>;
    readonly side: _angular_core.InputSignal<"top" | "bottom">;
    readonly userClass: _angular_core.InputSignal<string>;
    protected readonly open: _angular_core.WritableSignal<boolean>;
    protected readonly tipClass: _angular_core.Signal<string>;
    static ɵfac: _angular_core.ɵɵFactoryDeclaration<UiTooltip, never>;
    static ɵcmp: _angular_core.ɵɵComponentDeclaration<UiTooltip, "ui-tooltip", never, { "content": { "alias": "content"; "required": true; "isSignal": true; }; "side": { "alias": "side"; "required": false; "isSignal": true; }; "userClass": { "alias": "class"; "required": false; "isSignal": true; }; }, {}, never, ["*"], true, never>;
}

type UiTraceStatus = 'pending' | 'running' | 'done' | 'error';
declare class UiTraceItem {
    readonly title: _angular_core.InputSignal<string>;
    readonly description: _angular_core.InputSignal<string>;
    readonly status: _angular_core.InputSignal<UiTraceStatus>;
    static ɵfac: _angular_core.ɵɵFactoryDeclaration<UiTraceItem, never>;
    static ɵcmp: _angular_core.ɵɵComponentDeclaration<UiTraceItem, "ui-trace-item", never, { "title": { "alias": "title"; "required": true; "isSignal": true; }; "description": { "alias": "description"; "required": false; "isSignal": true; }; "status": { "alias": "status"; "required": false; "isSignal": true; }; }, {}, never, ["*"], true, never>;
}

declare class UiH1 {
    readonly userClass: _angular_core.InputSignal<string>;
    protected readonly c: _angular_core.Signal<string>;
    static ɵfac: _angular_core.ɵɵFactoryDeclaration<UiH1, never>;
    static ɵdir: _angular_core.ɵɵDirectiveDeclaration<UiH1, "h1[uiH1]", never, { "userClass": { "alias": "class"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
declare class UiH2 {
    readonly userClass: _angular_core.InputSignal<string>;
    protected readonly c: _angular_core.Signal<string>;
    static ɵfac: _angular_core.ɵɵFactoryDeclaration<UiH2, never>;
    static ɵdir: _angular_core.ɵɵDirectiveDeclaration<UiH2, "h2[uiH2]", never, { "userClass": { "alias": "class"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
declare class UiP {
    readonly userClass: _angular_core.InputSignal<string>;
    protected readonly c: _angular_core.Signal<string>;
    static ɵfac: _angular_core.ɵɵFactoryDeclaration<UiP, never>;
    static ɵdir: _angular_core.ɵɵDirectiveDeclaration<UiP, "p[uiP]", never, { "userClass": { "alias": "class"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
declare class UiBlockquote {
    readonly userClass: _angular_core.InputSignal<string>;
    protected readonly c: _angular_core.Signal<string>;
    static ɵfac: _angular_core.ɵɵFactoryDeclaration<UiBlockquote, never>;
    static ɵdir: _angular_core.ɵɵDirectiveDeclaration<UiBlockquote, "blockquote[uiBlockquote]", never, { "userClass": { "alias": "class"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}

declare function cn(...inputs: ClassValue[]): string;

type ThemeMode = 'light' | 'dark' | 'system';
declare class UiThemeService {
    readonly theme: _angular_core.WritableSignal<ThemeMode>;
    constructor();
    setTheme(mode: ThemeMode): void;
    toggle(): void;
    static ɵfac: _angular_core.ɵɵFactoryDeclaration<UiThemeService, never>;
    static ɵprov: _angular_core.ɵɵInjectableDeclaration<UiThemeService>;
}

export { UiAccordionItem, UiAlert, UiAlertDescription, UiAlertDialog, UiAlertTitle, UiAspectRatio, UiAttachment, UiAvatar, UiBadge, UiBlockquote, UiBreadcrumb, UiBreadcrumbItem, UiBreadcrumbLink, UiBreadcrumbList, UiBubble, UiButton, UiButtonGroup, UiCalendar, UiCard, UiCardContent, UiCardDescription, UiCardFooter, UiCardHeader, UiCardTitle, UiCarousel, UiChart, UiCheckbox, UiCodeBlock, UiCollapsible, UiCombobox, UiCommand, UiContextMenu, UiDataTable, UiDatePicker, UiDialog, UiDirection, UiDirectionService, UiDrawer, UiDropdownMenu, UiEmpty, UiField, UiFieldDescription, UiFieldError, UiH1, UiH2, UiHoverCard, UiInput, UiInputGroup, UiInputOtp, UiItem, UiItemActions, UiItemContent, UiItemDescription, UiItemFooter, UiItemGroup, UiItemHeader, UiItemMedia, UiItemSeparator, UiItemTitle, UiKbd, UiLabel, UiMarker, UiMenubar, UiMessage, UiMessageScroller, UiNativeSelect, UiNativeSelectOptGroup, UiNativeSelectOption, UiNavigationMenu, UiP, UiPagination, UiPopover, UiProgress, UiQuestionnaire, UiRadioGroup, UiResizablePanel, UiScrollArea, UiSelect, UiSeparator, UiSheet, UiSidebar, UiSkeleton, UiSlider, UiSpinner, UiSwitch, UiTable, UiTableBody, UiTableCell, UiTableHead, UiTableHeader, UiTableRow, UiTabs, UiTextarea, UiThemeService, UiToastService, UiToaster, UiToggle, UiToggleGroup, UiTooltip, UiTraceItem, alertVariants, badgeVariants, buttonVariants, cn, itemVariants };
export type { AlertVariants, BadgeVariants, ButtonVariants, ItemVariants, ThemeMode, UiChartDatum, UiComboboxOption, UiDataTableColumn, UiDir, UiQuestion, UiQuestionnaireAnswers, UiRadioOption, UiSelectOption, UiTabItem, UiToast, UiTraceStatus };
