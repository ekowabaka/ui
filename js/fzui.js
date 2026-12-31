import '../sass/fzui.scss'
import { CardComponent } from './components/cards/cards.js'
import { DropdownComponent } from './components/dropdown/dropdown.js'
import { MenuComponent, MenuItemComponent, MenuSeparatorComponent } from './components/menu/menu.js'
import {AppFrameComponent} from "./components/layouts/layouts.js";
import {AvatarComponent} from "./components/avatars/avatars.js";
import {SidebarComponent, SidebarItemComponent} from "./components/layouts/layouts.js";
import { CalloutComponent, NotificationComponent, notify } from "./components/callout/callout.js";
import { DialogComponent, dialog } from "./components/dialog/dialog.js";
import { BreadcrumbComponent, BreadcrumbItemComponent } from "./components/breadcrumbs/breadcrumbs.js";
import { TabsComponent, TabComponent, TabPanelComponent } from "./components/tabs/tabs.js";
import { BadgeComponent } from "./components/badge/badge.js";
import { PaginationComponent } from "./components/pagination/pagination.js";
import { SwitchComponent } from "./components/switch/switch.js";
import { SpinnerComponent } from "./components/spinner/spinner.js";
import { ProgressComponent } from "./components/progress/progress.js";
import { TooltipComponent } from "./components/tooltip/tooltip.js";
import { PopoverComponent } from "./components/popover/popover.js";
import { ComboboxComponent } from "./components/combobox/combobox.js";
import { FileUploadComponent } from "./components/file-upload/file-upload.js";
import { DrawerComponent } from "./components/drawer/drawer.js";
import { SkeletonComponent } from "./components/skeleton/skeleton.js";
import { ButtonGroupComponent } from "./components/button-group/button-group.js";
import { enhanceFormValidation } from "./utils/form-validation.js";
import { setSafeHTML } from "./utils/sanitize.js";

export { CalloutComponent, NotificationComponent, notify, DialogComponent, dialog, BreadcrumbComponent, BreadcrumbItemComponent, TabsComponent, TabComponent, TabPanelComponent, BadgeComponent, PaginationComponent, SwitchComponent, SpinnerComponent, ProgressComponent, TooltipComponent, PopoverComponent, ComboboxComponent, FileUploadComponent, DrawerComponent, SkeletonComponent, ButtonGroupComponent, enhanceFormValidation, setSafeHTML };

function defineElement(name, constructor) {
    if (!customElements.get(name)) {
        customElements.define(name, constructor);
    }
}

export function initialize() {
    defineElement('fz-callout', CalloutComponent)
    defineElement('fz-notification', NotificationComponent)
    defineElement('fz-dialog', DialogComponent)
    defineElement('fz-drawer', DrawerComponent)
    defineElement('fz-badge', BadgeComponent)
    defineElement('fz-pagination', PaginationComponent)
    defineElement('fz-switch', SwitchComponent)
    defineElement('fz-spinner', SpinnerComponent)
    defineElement('fz-progress', ProgressComponent)
    defineElement('fz-skeleton', SkeletonComponent)
    defineElement('fz-tooltip', TooltipComponent)
    defineElement('fz-popover', PopoverComponent)
    defineElement('fz-combobox', ComboboxComponent)
    defineElement('fz-file-upload', FileUploadComponent)
    defineElement('fz-card', CardComponent)
    defineElement('fz-dropdown', DropdownComponent)
    defineElement('fz-menu', MenuComponent)
    defineElement('fz-menu-item', MenuItemComponent)
    defineElement('fz-menu-separator', MenuSeparatorComponent)
    defineElement('fz-app-frame', AppFrameComponent)
    defineElement('fz-avatar', AvatarComponent)
    defineElement('fz-sidebar', SidebarComponent)
    defineElement('fz-sidebar-item', SidebarItemComponent)
    defineElement('fz-breadcrumb', BreadcrumbComponent)
    defineElement('fz-breadcrumb-item', BreadcrumbItemComponent)
    defineElement('fz-tabs', TabsComponent)
    defineElement('fz-tab', TabComponent)
    defineElement('fz-tab-panel', TabPanelComponent)
    defineElement('fz-button-group', ButtonGroupComponent)
}
