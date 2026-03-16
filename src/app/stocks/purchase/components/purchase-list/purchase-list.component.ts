import { Component } from "@angular/core";
import { FormBuilder, FormGroup, Validators } from "@angular/forms";
import { Store } from "@ngrx/store";
import { ApiService, components } from "@ojb/shared";
import { fadeInOnEnterAnimation } from "angular-animations";
import * as moment from "moment";
import { Observable, Subject, takeUntil } from "rxjs";
import { fromStockActions } from "src/app/stocks/store/stocks.action";
import {
  selectAppliedFilters,
  selectFilterCount,
  selectPage,
  selectPaginatedData,
  selectRecordCount,
  selectSize,
} from "src/app/stocks/store/stocks.selectors";
import { IFilters } from "src/app/stocks/store/stocks.state";

@Component({
  selector: "app-purchase-list",
  templateUrl: "./purchase-list.component.html",
  styleUrls: ["./purchase-list.component.scss"],
  animations: [fadeInOnEnterAnimation({ anchor: "enter" })],
})
export class PurchaseListComponent {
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
  exportExcelvisible: boolean = false;

  possibleStockStatus!: { display: string, value: string }[];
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

    this.possibleStockStatus = [
      { display: "Submitted", value: "Submitted" },
      { display: "Admin Approved", value: "Admin Approved" },
      { display: "Draft", value: "Draft" },
    ];
  }

  ngOnInit(): void {
    this.store.dispatch(
      fromStockActions.search({
        payload: {
          page: 1,
          size: 10,
          activityType: ["Purchase"],
          stockStatus: ["Submitted", "Admin Approved", "Draft"],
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
      stockStatus: [["Submitted", "Admin Approved", "Draft"]],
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
          activityType: ["Purchase"],
          // stockStatus: ["Submitted", "Admin Approved"],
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
    this.exportForm.reset();
    this.selectedFilters = [];
    this.store.dispatch(
      fromStockActions.clearFilters({
        filters: {
          size: 10,
          page: 1,
          activityType: ["Purchase"],
          stockStatus: ["Submitted", "Admin Approved", "Draft"],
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
          activityType: ["Purchase"],
          // stockStatus: ["Submitted", "Admin Approved", "Draft"],
        },
      })
    );
  }

  export(ex: any) {
    const data = { ...this.exportForm.value };
    ex.hide();
    this.store.dispatch(
      fromStockActions.export({
        payload: {
          fromDate: moment(data.fromDate).format("YYYY-MM-DD").toString(),
          toDate: moment(data.toDate).format("YYYY-MM-DD").toString(),
          activity: "Purchase",
          outlet: data.outlet?.id,
          stockStatus: ["Submitted", "Admin Approved", "Draft"],
        },
      })
    );
  }

  downloadInvoice(purchase: components["schemas"]["StockEntryVo"]) {
    this.store.dispatch(fromStockActions.downloadInvoice({ stock: purchase }));
  }
  ngOnDestroy(): void {
    this.componentDestroyed$$.next(true);
    this.componentDestroyed$$.complete();
    this.store.dispatch(fromStockActions.resetPurchaseListingStore());
  }
}
