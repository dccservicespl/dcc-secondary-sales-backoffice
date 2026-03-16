import { Component } from "@angular/core";
import { Store } from "@ngrx/store";
import { Observable } from "rxjs";
import { selectCategories } from "../../store/product.selector";
import { ConfirmEventType, ConfirmationService } from "primeng/api";
import {
  fadeInOnEnterAnimation,
  fadeOutOnLeaveAnimation,
} from "angular-animations";
import { TreeService } from "../../service/tree.service";

@Component({
  selector: "app-category-list",
  templateUrl: "./category-list.component.html",
  styleUrls: ["./category-list.component.scss", "../../page/common.scss"],
  animations: [
    fadeInOnEnterAnimation({ anchor: "enter" }),
    fadeOutOnLeaveAnimation(),
  ],
})
export class CategoryListComponent {
  _categories$!: Observable<any[]>;
  _selectedCategories: any[] = [];
  _addDialogVisible!: boolean;

  constructor(
    private store: Store,
    private confirmationService: ConfirmationService,
    private treeService: TreeService
  ) {
    this._categories$ = this.store.select(selectCategories);
    this._addDialogVisible = false;
  }

  async selectCategory(item: any) {
    if (!this.isSelected(item)) this._selectedCategories.push(item);
    else this.removeFromSelectedCategories(item);
  }

  isSelected(item: any) {
    return this._selectedCategories.filter((i) => i === item).length === 1;
  }

  removeFromSelectedCategories(item: any) {
    this._selectedCategories = this._selectedCategories.filter(
      (i) => i !== item
    );
  }

  clearSelection() {
    this._selectedCategories = [];
  }

  showAddDialog() {
    this._addDialogVisible = true;
  }

  hideAddDialog() {
    this._addDialogVisible = false;
  }

  onCardClick(category: any) {
    this.treeService.expand(category, true, 0);
  }
  showDeleteConfirmation() {
    this.confirmationService.confirm({
      message: "Are you sure to delete the category?",
      icon: "pi pi-exclamation-triangle",
      accept: () => {
        // this.messageService.add({ severity: 'info', summary: 'Confirmed', detail: 'You have accepted' });
      },
      reject: (type: ConfirmEventType) => {
        // switch (type) {
        //     case ConfirmEventType.REJECT:
        //         this.messageService.add({ severity: 'error', summary: 'Rejected', detail: 'You have rejected' });
        //         break;
        //     case ConfirmEventType.CANCEL:
        //         this.messageService.add({ severity: 'warn', summary: 'Cancelled', detail: 'You have cancelled' });
        //         break;
        // }
      },
    });
  }
}
