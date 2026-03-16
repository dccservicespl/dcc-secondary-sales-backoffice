import { Component } from "@angular/core";
import { FormBuilder, FormGroup, Validators } from "@angular/forms";
import {
  catchError,
  map,
  Observable,
  Subject,
  takeUntil,
  throwError,
} from "rxjs";
import { fadeInOnEnterAnimation } from "angular-animations";
import { Store } from "@ngrx/store";
import { components } from "@ojb/shared";
import { BeatChangeService } from "../../store/beat-change.service";
import {
  selectAppliedFilters,
  selectFilterCount,
  selectPage,
  selectPaginatedData,
  selectRecordCount,
  selectSize,
} from "../../store/beat-change.selectors";
import { fromBeatChangeAction } from "../../store/beat-change.action";
import { IFilters } from "../../store/beat-change.state";

@Component({
  selector: "app-beat-change-request",
  templateUrl: "./beat-change-request.component.html",
  styleUrls: ["./beat-change-request.component.scss"],
  animations: [fadeInOnEnterAnimation({ anchor: "enter" })],
})
export class BeatChangeRequestComponent {
  beatChangeReq!: Observable<components["schemas"]["BeatChangeReqVo"][]>;
  page$!: Observable<number>;
  size$!: Observable<number>;
  recordCount$!: Observable<number>;

  filters!: FormGroup;
  filterCount$!: Observable<number>;
  appliedFilters$!: Observable<IFilters>;
  selectedFilters!: any[];
  componentDestroyed$$!: Subject<boolean>;

  constructor(
    private fb: FormBuilder,
    private store: Store,
    private beatChangeService: BeatChangeService
  ) {
    this.selectedFilters = [];
    this.beatChangeReq = this.store.select(selectPaginatedData);
    // this.filterCount$ = this.store.select(selectFilterCount);
    this.page$ = this.store.select(selectPage);
    this.size$ = this.store.select(selectSize);
    this.recordCount$ = this.store.select(selectRecordCount);
    this.componentDestroyed$$ = new Subject();
    this.appliedFilters$ = this.store.select(selectAppliedFilters);

    this.buildFilterForm();
  }

  ngOnInit(): void {
    this.store.dispatch(
      fromBeatChangeAction.fetch({
        payload: {
          page: 1,
          size: 10,
          planStatus: ["Approved", "Rejected", "Approval Pending"],
        },
      })
    );

    this.patchFilters();
    console.log("After dispatching action");
  }

  buildFilterForm() {
    this.filters = this.fb.group({
      fromDate: [null],
      toDate: [null],
      soId: [null],
      beatId: [null],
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
    console.log("Apply filtering ", this.selectedFilters);

    this.store.dispatch(
      fromBeatChangeAction.fetch({ payload: { ...this.filters.value } })
    );
  }

  clearFilters() {
    this.filters.reset();
    this.selectedFilters = [];
    this.store.dispatch(fromBeatChangeAction.clearFilters());
  }

  getSelectedFilters(formValues: any) {
    return Object.keys(formValues)
      .filter((item) => formValues[item] !== null)
      .map((item) => ({ key: item, value: formValues[item] }));
  }

  paginate($event: any) {
    this.store.dispatch(
      fromBeatChangeAction.fetch({
        payload: { page: $event.page + 1, size: $event.rows },
      })
    );
  }

  ngOnDestroy(): void {
    this.componentDestroyed$$.next(true);
    this.componentDestroyed$$.complete();
  }
}
