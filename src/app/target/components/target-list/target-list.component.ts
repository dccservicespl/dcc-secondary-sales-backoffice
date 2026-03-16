import { Component } from "@angular/core";
import { FormBuilder, FormGroup, Validators } from "@angular/forms";
import { Store } from "@ngrx/store";
import { fadeInOnEnterAnimation } from "angular-animations";
import { Observable, Subject, takeUntil } from "rxjs";
import { fromTargetActions } from "../../store/target.actions";
import {
  selectAppliedFilters,
  selectFilterCount,
  selectPage,
  selectPaginatedData,
  selectRecordCount,
  selectSize,
} from "../../store/target.selectors";
import { IFilters } from "../../store/target.state";

@Component({
  selector: "app-counter-list",
  templateUrl: "./target-list.component.html",
  styleUrls: ["./target-list.component.scss"],
  animations: [fadeInOnEnterAnimation({ anchor: "enter" })],
})
export class TargetListComponent {
  targets$!: Observable<any[]>;
  page$!: Observable<number>;
  size$!: Observable<number>;
  recordCount$!: Observable<number>;

  filters!: FormGroup;
  filterCount$!: Observable<number>;
  appliedFilters$!: Observable<IFilters>;
  selectedFilters!: any[];
  componentDestroyed$$!: Subject<boolean>;

  outletChannel = [
    { id: 1, channelName: "GT" },
    { id: 2, channelName: "MT" },
  ];
  downloadFilter!: FormGroup;
  constructor(private fb: FormBuilder, private store: Store) {
    this.selectedFilters = [];
    this.targets$ = this.store.select(selectPaginatedData);
    this.filterCount$ = this.store.select(selectFilterCount);
    this.page$ = this.store.select(selectPage);
    this.size$ = this.store.select(selectSize);
    this.recordCount$ = this.store.select(selectRecordCount);
    this.componentDestroyed$$ = new Subject();
    this.appliedFilters$ = this.store.select(selectAppliedFilters);
    this.buildFilterForm();
    this.buildDownloadForm();
  }

  ngOnInit(): void {
    this.store.dispatch(
      fromTargetActions.search({
        payload: { page: 1, size: 10 },
      })
    );
    this.patchFilters();
  }
  buildFilterForm() {
    this.filters = this.fb.group({
      duration: [null],
    });
  }

  buildDownloadForm() {
    this.downloadFilter = this.fb.group({
      duration: [null, Validators.required],
      division: [null, Validators.required],
      zone: [null, Validators.required],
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
      fromTargetActions.search({ payload: { ...this.filters.value } })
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
      fromTargetActions.clearFilters({
        filters: { size: 10, page: 1 },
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
      fromTargetActions.search({
        payload: { page: $event.page + 1, size: $event.rows },
      })
    );
  }

  search(event: any) {}

  downloadTarget() {
    this.store.dispatch(
      fromTargetActions.exportTarget({ payload: this.downloadFilter.value })
    );
  }

  uploadTarget($event: any) {
    console.log($event);
    this.store.dispatch(
      fromTargetActions.uploadTarget({ file: $event.files[0] })
    );
  }

  upload($event: any) {
    console.log($event);
  }
  syncTargets() {
    this.store.dispatch(fromTargetActions.syncTarget());
  }
  ngOnDestroy(): void {
    this.componentDestroyed$$.next(true);
    this.componentDestroyed$$.complete();
  }
}
