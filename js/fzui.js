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

export { CalloutComponent, NotificationComponent, notify, DialogComponent, dialog, BreadcrumbComponent, BreadcrumbItemComponent, TabsComponent, TabComponent, TabPanelComponent, BadgeComponent, PaginationComponent, SwitchComponent, SpinnerComponent, ProgressComponent, TooltipComponent, PopoverComponent, ComboboxComponent, FileUploadComponent, DrawerComponent, SkeletonComponent };

export function initialize() {
    customElements.define('fz-callout', CalloutComponent)
    customElements.define('fz-notification', NotificationComponent)
    customElements.define('fz-dialog', DialogComponent)
    customElements.define('fz-drawer', DrawerComponent)
    customElements.define('fz-badge', BadgeComponent)
    customElements.define('fz-pagination', PaginationComponent)
    customElements.define('fz-switch', SwitchComponent)
    customElements.define('fz-spinner', SpinnerComponent)
    customElements.define('fz-progress', ProgressComponent)
    customElements.define('fz-skeleton', SkeletonComponent)
    customElements.define('fz-tooltip', TooltipComponent)
    customElements.define('fz-popover', PopoverComponent)
    customElements.define('fz-combobox', ComboboxComponent)
    customElements.define('fz-file-upload', FileUploadComponent)
    customElements.define('fz-card', CardComponent)
    customElements.define('fz-dropdown', DropdownComponent)
    customElements.define('fz-menu', MenuComponent)
    customElements.define('fz-menu-item', MenuItemComponent)
    customElements.define('fz-menu-separator', MenuSeparatorComponent)
    customElements.define('fz-app-frame', AppFrameComponent)
    customElements.define('fz-avatar', AvatarComponent)
    customElements.define('fz-sidebar', SidebarComponent)
    customElements.define('fz-sidebar-item', SidebarItemComponent)
    customElements.define('fz-breadcrumb', BreadcrumbComponent)
    customElements.define('fz-breadcrumb-item', BreadcrumbItemComponent)
    customElements.define('fz-tabs', TabsComponent)
    customElements.define('fz-tab', TabComponent)
    customElements.define('fz-tab-panel', TabPanelComponent)
}
