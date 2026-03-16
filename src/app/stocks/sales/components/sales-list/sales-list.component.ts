import { Component } from "@angular/core";
import { FormBuilder, FormGroup, Validators } from "@angular/forms";
import { Store } from "@ngrx/store";
import { ApiService, components } from "@ojb/shared";
import { fadeInOnEnterAnimation } from "angular-animations";
import * as moment from "moment";
import { Observable, Subject, takeUntil } from "rxjs";
import { IFilters } from "src/app/ba/store/ba.state";
import { fromStockActions } from "src/app/stocks/store/stocks.action";
import {
  selectAppliedFilters,
  selectFilterCount,
  selectPage,
  selectPaginatedData,
  selectRecordCount,
  selectSize,
} from "src/app/stocks/store/stocks.selectors";
@Component({
  selector: "app-sales-list",
  templateUrl: "./sales-list.component.html",
  styleUrls: ["./sales-list.component.scss"],

  animations: [fadeInOnEnterAnimation({ anchor: "enter" })],
})
export class SalesListComponent {
  stockList$!: Observable<components["schemas"]["StockEntryVo"][]>;
  page$!: Observable<number>;
  size$!: Observable<number>;
  recordCount$!: Observable<number>;

  filters!: FormGroup;
  filterCount$!: Observable<number>;
  appliedFilters$!: Observable<IFilters>;
  selectedFilters!: any[];
  componentDestroyed$$!: Subject<boolean>;
  exportForm!: FormGroup;
  constructor(
    private fb: FormBuilder,
    private store: Store,
    private apiService: ApiService
  ) {
    this.selectedFilters = [];
    this.stockList$ = this.store.select(selectPaginatedData);
    this.filterCount$ = this.store.select(selectFilterCount);
    this.page$ = this.store.select(selectPage);
    this.size$ = this.store.select(selectSize);
    this.recordCount$ = this.store.select(selectRecordCount);
    this.componentDestroyed$$ = new Subject();
    this.appliedFilters$ = this.store.select(selectAppliedFilters);
    this.buildFilterForm();
    this.buildExportForm();
  }

  ngOnInit(): void {
    this.store.dispatch(
      fromStockActions.search({
        payload: {
          page: 1,
          size: 10,
          activityType: ["Sale"],
          stockStatus: ["Submitted", "Admin Approved"],
        },
      })
    );
    this.patchFilters();
  }
  buildFilterForm() {
    this.filters = this.fb.group({
      rqstDate: [null],
      outlet: [null],
      user: [null],
    });
  }
  buildExportForm() {
    this.exportForm = this.fb.group({
      fromDate: [null, Validators.required],
      toDate: [null, Validators.required],
      outlet: [null],
      stockStatus: [null],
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
    this.store.dispatch(
      fromStockActions.search({
        payload: {
          ...this.filters.value,
          activityType: ["Sale"],
          stockStatus: ["Submitted", "Admin Approved"],
        },
      })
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
      fromStockActions.clearFilters({
        filters: {
          size: 10,
          page: 1,
          activityType: ["Sale"],
          stockStatus: ["Submitted", "Admin Approved"],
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
      fromStockActions.search({
        payload: {
          page: $event.page + 1,
          size: $event.rows,
          activityType: ["Sale"],
          stockStatus: ["Submitted", "Admin Approved"],
        },
      })
    );
  }
  export(ex: any) {
    const data = { ...this.exportForm.value };
    ex.hide();
    this.store.dispatch(
      fromStockActions.exportSales({
        payload: {
          fromDate: moment(data.fromDate).format("YYYY-MM-DD").toString(),
          toDate: moment(data.toDate).format("YYYY-MM-DD").toString(),
          outlet: data.outlet?.id,
          activity: "Sale",
          stockStatus: ["Submitted", "Admin Approved"],
        },
      })
    );
    this.exportForm.reset();
  }
  search(event: any) {}

  downloadInvoice(purchase: components["schemas"]["StockEntryVo"]) {
    this.store.dispatch(fromStockActions.downloadInvoice({ stock: purchase }));
  }
  ngOnDestroy(): void {
    this.componentDestroyed$$.next(true);
    this.componentDestroyed$$.complete();
    this.store.dispatch(fromStockActions.resetPurchaseListingStore());
  }
}
