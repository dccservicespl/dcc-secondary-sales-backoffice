import { Component, OnDestroy, OnInit } from "@angular/core";
import { FormBuilder, FormGroup, Validators } from "@angular/forms";
import { Router } from "@angular/router";
import { Store } from "@ngrx/store";
import { components } from "@ojb/shared";
import { fadeInAnimation, fadeInOnEnterAnimation, rubberBandAnimation } from "angular-animations";
import { Observable, Subject, takeUntil } from "rxjs";
import { fromActivityActions } from "../../store/activity.actions";
import {
  selectAppliedFilters,
  selectFilterCount,
  selectPage,
  selectPaginatedData,
  selectRecordCount,
  selectSize,
} from "../../store/activity.selectors";
import { IFilters, activityType } from "../../store/activity.state";
import { ActivityService } from "../../store/activity.service";
import { DatePipe } from "@angular/common";
import { animate, style, transition, trigger } from "@angular/animations";

@Component({
  selector: "app-activity-list",
  templateUrl: "./activity-list.component.html",
  styleUrls: ["./activity-list.component.scss"],
  animations: [
    fadeInOnEnterAnimation({ anchor: "enter" }),
    fadeInAnimation({ anchor: "enter-in" }),
    trigger('fade', [ 
      transition('void => *', [
        style({ opacity: 0, transform: 'translateX(-100%)' }),
        animate(2000, style({ opacity: 1, transform: 'translateX(0)' }))
      ]),
    ]),
  ],
  
})
export class ActivityListComponent implements OnInit, OnDestroy {
  activityList$!: Observable<components["schemas"]["UserActivityRegisterVo"][]>;
  page$!: Observable<number>;
  size$!: Observable<number>;
  recordCount$!: Observable<number>;

  filters!: FormGroup;
  filterCount$!: Observable<number>;
  appliedFilters$!: Observable<IFilters>;
  selectedFilters!: any[];
  exportFilter!: FormGroup;
  exportAttndceFilter!: FormGroup;
  componentDestroyed$$!: Subject<boolean>;
  activityDialogVisibility!: boolean;
  possibleActivityTypes!: activityType[];
  selectedDate : Date = new Date();

  _activeInactiveCount : any;

  constructor(
    private fb: FormBuilder,
    private store: Store,
    private router: Router,
    private activityService : ActivityService,
  ) {
    this.activityDialogVisibility = false;
    this.possibleActivityTypes = [
      "attendance",
      "comp_off",
      "store_login",
      "day_in",
      "day_out",
      "holiday",
      "leave",
      "office_work",
      "purchase_edit",
      "purchase_entry",
      "stock_edit",
      "stock_entry",
      "sale_edit",
      "sale_entry",
      "week_off",
    ];
    this.selectedFilters = [];
    this.activityList$ = this.store.select(selectPaginatedData);
    this.filterCount$ = this.store.select(selectFilterCount);
    this.page$ = this.store.select(selectPage);
    this.size$ = this.store.select(selectSize);
    this.recordCount$ = this.store.select(selectRecordCount);
    this.componentDestroyed$$ = new Subject();
    this.appliedFilters$ = this.store.select(selectAppliedFilters);
    this.buildFilterForm();
    this.buildExportForm();
    this.buildAttndnceExportForm();
  }

  ngOnInit(): void {
    this.fetchActiveInactiveCount();;

    this.store.dispatch(
      fromActivityActions.fetchAllActivity({ payload: { page: 1, size: 20 } })
    );
    this.patchFilters();
    
  }

  fetchActiveInactiveCount(){
    console.log(this.selectedDate);
    const localDate = new Date(this.selectedDate.getTime() - (this.selectedDate.getTimezoneOffset() * 60000));
    
    const formattedDate: string = localDate.toISOString().slice(0, 10);
    console.log("date----->",formattedDate);
    
    // const formattedDate = this.selectedDate ? this.datePipe.transform(this.selectedDate, 'yyyy-MM-dd') : null;
      this.activityService.fetchActiveInactiveCount(formattedDate).subscribe(res => {
        console.log("ActiveInactiveCount :: ", res);
        if (res.status == 200) {
          this._activeInactiveCount = res.data;
        }
      });
  }


  onDateChange() {
    this.fetchActiveInactiveCount();
  }

  buildFilterForm() {
    this.filters = this.fb.group({
      activityType: [null],
      activityDate: [null],
      outlet: [null],
      userId: [null],
    });
  }

  buildExportForm() {
    this.exportFilter = this.fb.group({
      rqstDate: [null, Validators.required],
      user: [null, Validators.required],
    });
  }

  buildAttndnceExportForm() {
    this.exportAttndceFilter = this.fb.group({
      rqstDate: [null, Validators.required],
      user: [null, Validators.required],
      activityType: [
        [
          "store_login",
          "store_logout",
          "office_work",
          "comp_off",
          "leave",
          "holiday",
        ],
      ],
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
      fromActivityActions.fetchAllActivity({
        payload: { ...this.filters.value },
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
    this.store.dispatch(fromActivityActions.clearFilters());
  }
  getSelectedFilters(formValues: any) {
    return Object.keys(formValues)
      .filter((item) => formValues[item] !== null)
      .map((item) => ({ key: item, value: formValues[item] }));
  }

  paginate($event: any) {
    this.store.dispatch(
      fromActivityActions.fetchAllActivity({
        payload: { page: $event.page + 1, size: $event.rows },
      })
    );
  }

  search(event: any) {}

  openActivityDialog() {
    this.activityDialogVisibility = true;
  }
  loadUserActivity(activity: any) {
    this.router.navigate(
      [
        "activities",
        activity.full_name,
        activity.activity_date,
        activity.created_by,
        activity.outlet_id,
      ],
      { state: { data: activity } }
    );
  }

  exportActivity() {
    this.store.dispatch(
      fromActivityActions.exportActivity({ payload: this.exportFilter.value })
    );
  }

  exportActivityAttndnce() {
    this.store.dispatch(
      fromActivityActions.exportActivityAttndnce({
        payload: {
          ...this.exportAttndceFilter.value,
          activityType: ["store_login", "store_logout", "office_work"],
        },
      })
    );
  }

  extractTime(activity: string, keyword: string): string  | null{
    const splitArr = activity.split(',');

    for(const item of splitArr){
      if(item.includes(keyword)){
        return item.split('@')[1];
      }
    }
    return null;
  }

  calculateWorkingHours(activity: string): string {
    const loginTimes: Date[] = [];
    const logoutTimes: Date[] = [];
    const splitArr = activity.split(',');

    for (const item of splitArr) {
        if (item.includes('login')) {
            const loginTime = this.extractTime(item, 'login');
            if (loginTime) {
                loginTimes.push(new Date(loginTime));
            }
        } else if (item.includes('logout')) {
            const logoutTime = this.extractTime(item, 'logout');
            if (logoutTime) {
                logoutTimes.push(new Date(logoutTime));
            }
        }
    }

    if (loginTimes.length > 0 && logoutTimes.length > 0) {
        const firstLogin = new Date(Math.min(...loginTimes.map(date => date.getTime())));
        const lastLogout = new Date(Math.max(...logoutTimes.map(date => date.getTime())));

        const timeDifference = Math.abs(lastLogout.getTime() - firstLogin.getTime());

        const hours = Math.floor(timeDifference / (1000 * 60 * 60));
        const minutes = Math.floor((timeDifference % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((timeDifference % (1000 * 60)) / 1000);

        return `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
    }

    return 'N/A';
}

  ngOnDestroy(): void {
    this.componentDestroyed$$.next(true);
    this.componentDestroyed$$.complete();
  }

}
