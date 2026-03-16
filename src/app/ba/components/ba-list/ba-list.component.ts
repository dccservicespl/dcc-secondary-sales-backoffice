import { Component } from "@angular/core";
import { FormBuilder, FormGroup, Validators } from "@angular/forms";
import { Store } from "@ngrx/store";
import { ApiService, components } from "@ojb/shared";
import { fadeInOnEnterAnimation } from "angular-animations";
import { Observable, Subject, takeUntil } from "rxjs";
import { fromBaActions } from "../../store/ba.actions";
import {
  selectAppliedFilters,
  selectFilterCount,
  selectPage,
  selectPaginatedData,
  selectRecordCount,
  selectSize,
} from "../../store/ba.selectors";
import { IFilters } from "../../store/ba.state";

import { DialogService } from "primeng/dynamicdialog";
import * as moment from "moment";

@Component({
  selector: "app-ba-list",
  templateUrl: "./ba-list.component.html",
  styleUrls: ["./ba-list.component.scss"],
  animations: [fadeInOnEnterAnimation({ anchor: "enter" })],
})
export class BaListComponent {
  baList$!: Observable<components["schemas"]["UserDetailsVo"][]>;
  page$!: Observable<number>;
  size$!: Observable<number>;
  recordCount$!: Observable<number>;

  filters!: FormGroup;
  filterCount$!: Observable<number>;
  appliedFilters$!: Observable<IFilters>;
  selectedFilters!: any[];
  componentDestroyed$$!: Subject<boolean>;
  _isShow$ = false;
  _isView$ = false;
  inactiveForm!: FormGroup;
  downloadFilter! :FormGroup;
  // warnningForm!:FormGroup;
  baId!: number;

  constructor(
    private fb: FormBuilder,
    private store: Store,
    private apiService: ApiService,
    public dialogService: DialogService
  ) {
    this.selectedFilters = [];
    this.baList$ = this.store.select(selectPaginatedData);
    this.filterCount$ = this.store.select(selectFilterCount);
    this.page$ = this.store.select(selectPage);
    this.size$ = this.store.select(selectSize);
    this.recordCount$ = this.store.select(selectRecordCount);
    this.componentDestroyed$$ = new Subject();
    this.appliedFilters$ = this.store.select(selectAppliedFilters);
    this.buildFilterForm();
    this.buildInActiveform();
    this.buildDownloadForm();
  }

  ngOnInit(): void {
    this.store.dispatch(
      fromBaActions.fetch({ payload: { page: 1, size: 10, formType: "BA" } })
    );
    this.patchFilters();
  }
  buildFilterForm() {
    this.filters = this.fb.group({
      fullName: [null],
      username: [null],
      reportingTo: [null],
      outlet: [null],
      companyZone: [null],
      divisionId: [null],
    });
  }

  buildInActiveform() {
    this.inactiveForm = this.fb.group({
      dateOfInactive: [null, Validators.required],
      comment: [null],
    });
  }

  buildDownloadForm(){
    this.downloadFilter = this.fb.group({
      division: [null, Validators.required],
      zone: [null],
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
      fromBaActions.fetch({ payload: { ...this.filters.value } })
    );
  }

  clearFilter(filter: any) {
    this.filters.reset({ ...this.filters.value, [filter.key]: null });
    this.selectedFilters = this.getSelectedFilters(this.filters.value);
  }
  clearFilters() {
    this.filters.reset();
    this.selectedFilters = [];
    this.store.dispatch(fromBaActions.clearFilters());
  }
  getSelectedFilters(formValues: any) {
    return Object.keys(formValues)
      .filter((item) => formValues[item] !== null)
      .map((item) => ({ key: item, value: formValues[item] }));
  }

  paginate($event: any) {
    this.store.dispatch(
      fromBaActions.fetch({
        payload: { page: $event.page + 1, size: $event.rows, formType: "BA" },
      })
    );
  }

  search(event: any) {}

  toggleUserState($event: any, user: components["schemas"]["UserDetailsVo"]) {
    console.log($event);
    this.baId = user.id!;
    if ($event.checked === false) {
      this._isShow$ = true;
    } else   //($event.checked === true)
      this._isView$ = true;
    // } else
    //   this.store.dispatch(
    //     fromBaActions.toggleUserState({
    //       payload: { id: user.id, status: $event.checked },
    //     })
    //   );
  }

  exportBA() {
    this.store.dispatch(fromBaActions.exportBa());
  }
  ngOnDestroy(): void {
    this.componentDestroyed$$.next(true);
    this.componentDestroyed$$.complete();
  }

  onCancelClick() {
    // Reload the page
    this._isShow$ = false;
    this.ngOnInit();
  }

  onWarnningCancleClick() {
    this._isView$ = false;
    this.ngOnInit();
  }

  onWarnningOkClick() {
    this.store.dispatch(
      fromBaActions.toggleUserState({
        payload: { id: this.baId, status: true },
      })
    );
    this._isView$ = false;
    this.ngOnInit();
  }

  // inActiveUserState(){

  //     this.store.dispatch(
  //       fromBaActions.releaseBa({
  //         payload:{baId:this.baId, releaseDate:this.inactiveForm.value.dateOfInactive}
  //       })

  //     );
  //     this._isShow$ = false

  // }
  inActiveUserState() {
    const payload = {
      baId: this.baId,
      releaseDate: this.formatDateAsString( this.inactiveForm.value.dateOfInactive),
    };
    this.store.dispatch(fromBaActions.releaseBa({ payload }));
    this._isShow$ = false;
    this.ngOnInit();
  }

  formatDateAsString(date: Date): string {
    const d = new Date(date);
    const year = d.getFullYear();
    const month = String(d.getMonth() + 1).padStart(2, '0'); 
    const day = String(d.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  }
  

  downloadTarget(){}
}
