import { Component, ElementRef, ViewChild } from "@angular/core";
import { Store } from "@ngrx/store";
import { ConfirmationService, MenuItem } from "primeng/api";
import { fromRootActions } from "../shared/store/root.action";
import { LayoutService } from "./service/app.layout.service";

@Component({
  selector: "app-topbar",
  templateUrl: "./app.topbar.component.html",
})
export class AppTopBarComponent {
  items!: MenuItem[];
  logoutVisibility!: boolean;

  @ViewChild("menubutton") menuButton!: ElementRef;

  @ViewChild("topbarmenubutton") topbarMenuButton!: ElementRef;

  @ViewChild("topbarmenu") menu!: ElementRef;

  constructor(
    public layoutService: LayoutService,
    private confirmationService: ConfirmationService,
    private store: Store
  ) {
    this.logoutVisibility = false;
  }
  logoutConfirm() {
    this.confirmationService.confirm({
      message: "Are you sure to log out?",
      header: "Confirmation",
      icon: "pi pi-exclamation-triangle",
      acceptIcon: "none",
      rejectIcon: "none",
      rejectButtonStyleClass: "action-btn-tertiary",
      accept: () => {
        this.store.dispatch(fromRootActions.logout());
      },
    });
  }
}
