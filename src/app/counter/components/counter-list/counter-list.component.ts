import { Component } from "@angular/core";
import { FormBuilder, FormGroup } from "@angular/forms";
import { Router } from "@angular/router";
import { Store } from "@ngrx/store";
import { components } from "@ojb/shared";
import { fadeInOnEnterAnimation } from "angular-animations";
import { Observable, Subject, takeUntil } from "rxjs";
import { fromOutletActions } from "../../store/counter.actions";
import {
  selectAppliedFilters,
  selectBeatNameList,
  selectFilterCount,
  selectOutletDetailsById,
  selectPage,
  selectPaginatedData,
  selectRecordCount,
  selectSize,
} from "../../store/counter.selectors";
import { IFilters } from "../../store/counter.state";

@Component({
  selector: "app-counter-list",
  templateUrl: "./counter-list.component.html",
  styleUrls: ["./counter-list.component.scss"],
  animations: [fadeInOnEnterAnimation({ anchor: "enter" })],
})
export class CounterListComponent {
  outlets$!: Observable<components["schemas"]["OutletVo"][]>;
  page$!: Observable<number>;
  size$!: Observable<number>;
  recordCount$!: Observable<number>;
  filters!: FormGroup;
  UpdateOutletForm!: FormGroup;
  filterCount$!: Observable<number>;
  appliedFilters$!: Observable<IFilters>;
  selectedFilters!: any[];
  componentDestroyed$$!: Subject<boolean>;
  _isShow$ = false;
  _outletDetails$!: Observable<any>;
  _allBeatList$!: Observable<any>;
  outletChannel = [
    { id: 1, channelName: "GT" },
    { id: 2, channelName: "MT" },
  ];
  constructor(
    private fb: FormBuilder,
    private store: Store,
    private router: Router
  ) {
    this.selectedFilters = [];
    this.outlets$ = this.store.select(selectPaginatedData);
    this.filterCount$ = this.store.select(selectFilterCount);
    this.page$ = this.store.select(selectPage);
    this.size$ = this.store.select(selectSize);
    this.recordCount$ = this.store.select(selectRecordCount);
    this.componentDestroyed$$ = new Subject();
    this.appliedFilters$ = this.store.select(selectAppliedFilters);
    this._outletDetails$ = this.store.select(selectOutletDetailsById);
    this._allBeatList$ = this.store.select(selectBeatNameList);
    this.buildFilterForm();
    this.buildUpdateOutletForm();
  }

  ngOnInit(): void {
    this.store.dispatch(
      fromOutletActions.search({
        payload: { page: 1, size: 10 },
      })
    );
    this.patchFilters();
  }
  buildFilterForm() {
    this.filters = this.fb.group({
      outletName: [null],
      outletCode: [null],
      ba: [null],
      so: [null],
      outletChannel: [null],
    });
  }
  buildUpdateOutletForm() {
    this.UpdateOutletForm = this.fb.group({
      id: [null],
      market: [null],
      beat: [null],
      latitude: [null],
      longitude: [null],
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
      fromOutletActions.search({ payload: { ...this.filters.value } })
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
      fromOutletActions.clearFilters({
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
      fromOutletActions.search({
        payload: { page: $event.page + 1, size: $event.rows },
      })
    );
  }

  search(event: any) {}
  toggleOutletState($event: any, outlet: components["schemas"]["OutletVo"]) {
    console.log($event);
    this.store.dispatch(
      fromOutletActions.toggleOutletState({
        payload: { id: outlet.id, isActive: $event.checked },
      })
    );
  }
  openOutletEditBox(id: any) {
    this._isShow$ = true;
    this.store.dispatch(fromOutletActions.findOutletById({ id: id }));
    this.store.dispatch(fromOutletActions.fetchAllBeatName());
    this._outletDetails$.subscribe((res) => {
      this.UpdateOutletForm.patchValue({
        id: res.data.id,
        market: res.data.market,
        beat: res.data.beat,
        latitude: res.data.latitude,
        longitude: res.data.longitude,
      });
    });
    console.log();
  }
  updateOutlet() {
    const paylod = this.UpdateOutletForm.value;
    console.log("test payload", paylod);
    this.store.dispatch(fromOutletActions.updateOutlet(paylod));
    this._isShow$ = false;
    this.store.dispatch(
      fromOutletActions.search({
        payload: { page: 1, size: 10 },
      })
    );
  }
  ngOnDestroy(): void {
    this.componentDestroyed$$.next(true);
    this.componentDestroyed$$.complete();
  }

  openAddBeatName() {
    this.router.navigate(["/beat-name"]);
  }
}
