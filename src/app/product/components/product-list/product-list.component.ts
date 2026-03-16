import { Component, OnDestroy, OnInit } from "@angular/core";
import { ActivatedRoute } from "@angular/router";
import { Store } from "@ngrx/store";
import { Observable, Subject, takeUntil } from "rxjs";
import {
  fadeInOnEnterAnimation,
  fadeOutOnLeaveAnimation,
} from "angular-animations";
import {
  selectProducts,
  selectSubcategories,
} from "../../store/product.selector";
import { ConfirmEventType, ConfirmationService } from "primeng/api";

@Component({
  selector: "app-product-list",
  templateUrl: "./product-list.component.html",
  styleUrls: ["./product-list.component.scss", "../../page/common.scss"],
  animations: [fadeInOnEnterAnimation({ anchor: "enter" })],
})
export class ProductListComponent implements OnInit, OnDestroy {
  _products$!: Observable<any[]>;
  _addDialogVisible!: boolean;
  _componentDestroyed$$!: Subject<boolean>;
  _categoryId!: string;
  _subcategoryId!: string;

  constructor(
    private store: Store,
    private activatedRoute: ActivatedRoute,
    private confirmationService: ConfirmationService
  ) {
    this._addDialogVisible = false;
    this._componentDestroyed$$ = new Subject();
  }

  ngOnInit(): void {
    this.patchProducts();
  }

  patchProducts() {
    this.activatedRoute.paramMap
      .pipe(takeUntil(this._componentDestroyed$$))
      .subscribe((data) => {
        this._categoryId = data.get("catId") || "";
        this._subcategoryId = data.get("subId") || "";
        this._products$ = this.store.select(
          selectProducts(data.get("catId") || "", data.get("subId") || "")
        );
      });
  }

  showAddDialog() {
    this._addDialogVisible = true;
  }

  hideAddDialog() {
    this._addDialogVisible = false;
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

  ngOnDestroy(): void {
    this._componentDestroyed$$.next(true);
    this._componentDestroyed$$.complete();
  }
}
