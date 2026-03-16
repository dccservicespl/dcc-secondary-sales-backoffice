import { Component } from "@angular/core";
import { FormBuilder, FormGroup, Validators } from "@angular/forms";
import { Store } from "@ngrx/store";
import { ApiService, components } from "@ojb/shared";
import { fadeInOnEnterAnimation } from "angular-animations";
import { Observable, Subject, takeUntil } from "rxjs";
import { fromStActions } from "../../store/st.action";
import {
  selectAppliedFilters,
  selectFilterCount,
  selectPage,
  selectPaginatedData,
  selectRecordCount,
  selectSize,
} from "../../store/st.selectors";
import { IFilters } from "../../store/st.state";

@Component({
  selector: "app-sale-team-list",
  templateUrl: "./sale-team-list.component.html",
  styleUrls: ["./sale-team-list.component.scss"],
  animations: [fadeInOnEnterAnimation({ anchor: "enter" })],
})
export class SaleTeamListComponent {
  stList$!: Observable<components["schemas"]["UserDetailsVo"][]>;
  page$!: Observable<number>;
  size$!: Observable<number>;
  recordCount$!: Observable<number>;

  filters!: FormGroup;
  filterCount$!: Observable<number>;
  appliedFilters$!: Observable<IFilters>;
  selectedFilters!: any[];
  componentDestroyed$$!: Subject<boolean>;
  userId!:number;
  _isShow$ = false;
  _isView$ = false;
  inactiveForm!: FormGroup;

  constructor(
    private fb: FormBuilder,
    private store: Store,
    private apiService: ApiService
  ) {
    this.selectedFilters = [];
    this.stList$ = this.store.select(selectPaginatedData);
    this.filterCount$ = this.store.select(selectFilterCount);
    this.page$ = this.store.select(selectPage);
    this.size$ = this.store.select(selectSize);
    this.recordCount$ = this.store.select(selectRecordCount);
    this.componentDestroyed$$ = new Subject();
    this.appliedFilters$ = this.store.select(selectAppliedFilters);
    this.buildFilterForm();
    this.buildInActiveform();
  }

  ngOnInit(): void {
    this.store.dispatch(
      fromStActions.fetch({ payload: { page: 1, size: 10, formType: "ST" } })
    );
    this.patchFilters();
  }
  buildFilterForm() {
    this.filters = this.fb.group({
      fullName: [null],
      username: [null],
      reportingTo: [null],
      userType: [null],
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
      fromStActions.fetch({ payload: { ...this.filters.value } })
    );
  }

  clearFilter(filter: any) {
    this.filters.reset({ ...this.filters.value, [filter.key]: null });
    this.selectedFilters = this.getSelectedFilters(this.filters.value);
  }
  clearFilters() {
    this.filters.reset();
    this.selectedFilters = [];
    this.store.dispatch(fromStActions.clearFilters());
  }
  getSelectedFilters(formValues: any) {
    return Object.keys(formValues)
      .filter((item) => formValues[item] !== null)
      .map((item) => ({ key: item, value: formValues[item] }));
  }

  paginate($event: any) {
    this.store.dispatch(
      fromStActions.fetch({
        payload: { page: $event.page + 1, size: $event.rows, formType: "ST" },
      })
    );
  }

  search(event: any) {}
  ngOnDestroy(): void {
    this.componentDestroyed$$.next(true);
    this.componentDestroyed$$.complete();
  }
   toggleUserState($event: any, user: components["schemas"]["UserDetailsVo"]) {
      console.log($event);
      this.userId = user.id!;
      if ($event.checked === false) {
        this._isShow$ = true;
      } else  //($event.checked === true)
        this._isView$ = true;
      // else
      //   this.store.dispatch(
      //     fromStActions.toggleUserState({
      //       payload: { id: user.id, status: $event.checked },
      //     })
      //   );
    }
  buildInActiveform() {
      this.inactiveForm = this.fb.group({
        dateOfInactive: [null, Validators.required],
        comment: [null],
      });
  }
  onCancelClick() {
    // Reload the page
    this._isShow$ = false;
    this.ngOnInit();
  }
   inActiveUserState() {
      const payload = {
        baId: this.userId,
        releaseDate: this.formatDateAsString( this.inactiveForm.value.dateOfInactive),
      };
      this.store.dispatch(fromStActions.releaseSt({ payload }));
  
      this._isShow$ = false;
      this.ngOnInit();
  
      console.log("Payload:", payload);
  }
  formatDateAsString(date: Date): string {
      const d = new Date(date);
      const year = d.getFullYear();
      const month = String(d.getMonth() + 1).padStart(2, '0'); 
      const day = String(d.getDate()).padStart(2, '0');
      return `${year}-${month}-${day}`;
  }
  onWarnningCancleClick() {
    this._isView$ = false;
    this.ngOnInit();
  }
  onWarnningOkClick() {
      this.store.dispatch(
        fromStActions.toggleUserState({
          payload: { id: this.userId, status: true },
        })
      );
      this._isView$ = false;
      this.ngOnInit();
    }
  
}
