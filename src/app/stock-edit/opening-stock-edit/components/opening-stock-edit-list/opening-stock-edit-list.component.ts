import { Component } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { Store } from '@ngrx/store';
import { components } from '@ojb/shared';
import { Observable, Subject, takeUntil } from 'rxjs';
import { fromEditActions } from 'src/app/stock-edit/store/edit.actions';
import { selectAppliedFilters, selectFilterCount, selectPaginatedData, selectRecordCount, selectSize } from 'src/app/stock-edit/store/edit.selectors';
import { IFilters } from 'src/app/stock-edit/store/edit.state';

@Component({
  selector: 'app-opening-stock-edit-list',
  templateUrl: './opening-stock-edit-list.component.html',
  styleUrls: ['./opening-stock-edit-list.component.scss'],
})
export class OpeningStockEditListComponent {
  stockList$!: Observable<components["schemas"]["StockEntryVo"][]>
  componentDestroyed$$!: Subject<boolean>;
  appliedFilters$!: Observable<IFilters>;
  size$!: Observable<number>;
  recordCount$!: Observable<number>;
  filterCount$!: Observable<number>;

  filters! : FormGroup;
  selectedFilters!: any[];
  possibleStockStatus!: { display: string, value: string }[];
  

  constructor(private fb : FormBuilder,private store: Store){
    this.stockList$ = this.store.select(selectPaginatedData);
    this.componentDestroyed$$ = new Subject();
    this.appliedFilters$ = this.store.select(selectAppliedFilters);
    this.size$ = this.store.select(selectSize);
    this.recordCount$ = this.store.select(selectRecordCount);
    this.filterCount$ = this.store.select(selectFilterCount);
    this.buildFilterForm();
    this.selectedFilters = [];
    // this.possibleStockStaus = [
    //   "Edit",
    //   "Admin Approved",
    //   "Admin Rejected",
    // ];

    this.possibleStockStatus = [
      { display: "Pending", value: "Edit" },
      { display: "Admin Approved", value: "Admin Approved" },
      { display: "Admin Rejected", value: "Admin Rejected" },
      { display: "BDE Approved", value: "BDE Approved" },
      { display: "BDE Rejected", value: "BDE Rejected" },
    ];
  }


  ngOnInit():void{
    //this.filterCount$.subscribe(value => console.log('Filter count:', value));
    this.filterCount$
    this.store.dispatch(
      fromEditActions.search({
        payload:{
          page: 1,
          size: 10,
          listingActivityType:"edit_list",
          activityType:["stock"],
          stockStatus:[
            "Edit",
            "Admin Approved",
            "Admin Rejected",
            "BDE Approved",
            "BDE Rejected",
          ]
        }
      })
    )
    
    this.patchFilters();
  }

  buildFilterForm(){
    this.filters = this.fb.group({
      rqstDate: [null],
      outlet :[null],
      stockStatus: [null],
      listingActivityType:["edit_list"],
    });
  }

  applyFilters(opControl: any){
    opControl.hide();
    this.selectedFilters = this.getSelectedFilters(this.filters.value);
    console.log(this.selectedFilters);
    this.store.dispatch(
      fromEditActions.search({ payload: { ...this.filters.value } })
    );
    //  if(this.filters.get('stockStatus')?.value != null){
    //   this.store.dispatch(
    //     fromEditActions.search({ payload: { ...this.filters.value } })
    //   );

    //  }else{
    //   this.missingStockStatusMessage = 'Please select an approval status.';
    //  }
    
  }
  patchFilters() {
    this.appliedFilters$
      .pipe(takeUntil(this.componentDestroyed$$))
      .subscribe((data) => {
        this.filters.patchValue({ ...data });
      });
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

          activityType: ["stock"],

          stockStatus: [
            "Edit",
            "Admin Approved",
            "Admin Rejected",
            "BDE Approved",
            "BDE Rejected",
          ],
        },
      })
    );
  }

  clearFilters() {
    this.filters.get('stockStatus')?.setValue([]);
    this.filters.reset();
    this.selectedFilters = [];
    this.store.dispatch(
      fromEditActions.clearFilters({
        filters: {
          size: 10,
          page: 1,
          listingActivityType:"edit_list",
          activityType: ["stock"],
          stockStatus: [
            "Edit",
            "Admin Approved",
            "Admin Rejected",
            "BDE Approved",
            "BDE Rejected",
          ],
        },
      })
    );
  }


  ngOnDestroy(): void {
    this.componentDestroyed$$.next(true);
    this.componentDestroyed$$.complete();
    this.store.dispatch(fromEditActions.resetPurchaseListingStore());
  }
}
