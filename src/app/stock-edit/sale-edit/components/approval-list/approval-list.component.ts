import { Component } from "@angular/core";
import { FormBuilder, FormGroup } from "@angular/forms";
import { Store } from "@ngrx/store";
import {
  selectAppliedFilters,
  selectFilterCount,
  selectPage,
  selectPaginatedData,
  selectRecordCount,
  selectSize,
} from "src/app/stock-edit/store/edit.selectors";

import { components } from "@ojb/shared";
import { fadeInOnEnterAnimation } from "angular-animations";
import { Observable, Subject, takeUntil } from "rxjs";
import { fromEditActions } from "src/app/stock-edit/store/edit.actions";
import { IFilters } from "src/app/stock-edit/store/edit.state";

@Component({
  selector: "app-approval-list",
  templateUrl: "./approval-list.component.html",
  styleUrls: ["./approval-list.component.scss"],
  animations: [fadeInOnEnterAnimation({ anchor: "enter" })],
})
export class ApprovalListComponent {
  stockList$!: Observable<components["schemas"]["StockEntryVo"][]>;
  page$!: Observable<number>;
  size$!: Observable<number>;
  recordCount$!: Observable<number>;
  possibleStockStaus!: string[];

  filters!: FormGroup;
  filterCount$!: Observable<number>;
  appliedFilters$!: Observable<IFilters>;
  selectedFilters!: any[];
  componentDestroyed$$!: Subject<boolean>;

  constructor(private fb: FormBuilder, private store: Store) {
    this.selectedFilters = [];
    this.stockList$ = this.store.select(selectPaginatedData);
    this.filterCount$ = this.store.select(selectFilterCount);
    this.page$ = this.store.select(selectPage);
    this.size$ = this.store.select(selectSize);
    this.recordCount$ = this.store.select(selectRecordCount);
    this.componentDestroyed$$ = new Subject();
    this.appliedFilters$ = this.store.select(selectAppliedFilters);
    this.buildFilterForm();
    this.possibleStockStaus = [
      "Edit",
      "Admin Approved",
      "First Level Approved",
      "First Level Rejected",
      "Admin Rejected",
      "prev_adj",
      "BDE Approved",
      "BDE Rejected",
    ];
  }

  ngOnInit(): void {
    this.store.dispatch(
      fromEditActions.search({
        payload: {
          page: 1,
          size: 10,
          listingActivityType:"edit_list",
          activityType: ["Sale", "Sale_return"],
          stockStatus: [
            "Edit",
            "Admin Approved",
            "First Level Approved",
            "Admin Rejected",
            "First Level Rejected",
            "prev_adj",
            "BDE Approved",
            "BDE Rejected",
          ],
        },
      })
    );
    this.patchFilters();
  }
  buildFilterForm() {
    this.filters = this.fb.group({
      rqstDate: [null],
      outlet: [null],
      userId: [null],
      stockStatus: [null],
      listingActivityType:["edit_list"],
    });
  }
  patchFilters() {
    this.appliedFilters$
      .pipe(takeUntil(this.componentDestroyed$$))
      .subscribe((data) => {
        this.filters.patchValue({ ...data });
      });
  }

  applyFilters(opControl: any) {
    opControl.hide();
    this.selectedFilters = this.getSelectedFilters(this.filters.value);
    console.log(this.selectedFilters);

    this.store.dispatch(
      fromEditActions.search({ payload: { ...this.filters.value } })
    );
  }

  clearFilter(filter: any) {
    this.filters.reset({ ...this.filters.value, [filter.key]: null });
    this.selectedFilters = this.getSelectedFilters(this.filters.value);
  }
  clearFilters() {
    this.filters.reset();
    this.selectedFilters = [];
    this.store.dispatch(
      fromEditActions.clearFilters({
        filters: {
          size: 10,
          page: 1,
          listingActivityType:"edit_list",
          activityType: ["Sale", "Sale_return"],
          stockStatus: [
            "Edit",
            "Admin Approved",
            "First Level Approved",
            "Admin Rejected",
            "First Level Rejected",
            "BDE Approved",
            "BDE Rejected",
            "prev_adj",
            // "Sale Return",
          ],
        },
      })
    );
  }
  getSelectedFilters(formValues: any) {
    return Object.keys(formValues)
      .filter((item) => formValues[item] !== null)
      .map((item) => ({ key: item, value: formValues[item] }));
  }

  paginate($event: any) {
    this.store.dispatch(
      fromEditActions.search({
        payload: {
          page: $event.page + 1,
          size: $event.rows,

          activityType: ["Sale", "Sale_return"],

          stockStatus: [
            "Edit",
            "Admin Approved",
            "First Level Approved",
            "Admin Rejected",
            "First Level Rejected",
            "BDE Approved",
            "BDE Rejected",
            "prev_adj",
            // "Sale Return",
          ],
        },
      })
    );
  }

  search(event: any) {}

  downloadInvoice(purchase: components["schemas"]["StockEntryVo"]) {
    this.store.dispatch(fromEditActions.downloadInvoice({ stock: purchase }));
  }
  ngOnDestroy(): void {
    this.componentDestroyed$$.next(true);
    this.componentDestroyed$$.complete();
    this.store.dispatch(fromEditActions.resetPurchaseListingStore());
  }
}
