import { Component } from '@angular/core';
import { Store } from '@ngrx/store';
import { fromDistributorAction } from '../../store/distributor.actions';
import { components, fromRootActions } from '@ojb/shared';
import { Observable } from 'rxjs';
import { selectFilterCount, selectPaginatedData, selectRecordCount, selectSize } from '../../store/distributor.selectors';
import { fadeInOnEnterAnimation } from 'angular-animations';
import { FormBuilder, FormGroup } from '@angular/forms';
import { fromBaActions } from '@ojb/ba';



@Component({
  selector: 'app-distributor-list',
  templateUrl: './distributor-list.component.html',
  styleUrls: ['./distributor-list.component.scss'],
  animations: [fadeInOnEnterAnimation({ anchor: "enter" })],
})
export class DistributorListComponent {

  distributorList$! : Observable<components ['schemas']['DistributorVo'][]>
  size$!: Observable<number>;
  recordCount$!: Observable<number>
  filters!: FormGroup;
  selectedFilters! : any[];
  filterCount$!: Observable<number>;

  constructor(
    private store: Store,
    private fb: FormBuilder,
    
    ){

    this.distributorList$ = this.store.select(selectPaginatedData);
    this.size$ = this.store.select(selectSize);
    this.recordCount$ = this.store.select(selectRecordCount);
    this.filterCount$ = this.store.select(selectFilterCount);
    this.buildFilterForm();
    this.selectedFilters = [];
  }

  ngOnInit() : void{
    console.log("Enter ngOnit");
    
    this.store.dispatch(
      fromDistributorAction.fetch({ payload: { page: 1, size: 10, } })
    );
  }


  paginate($event: any) {
    this.store.dispatch(
      fromDistributorAction.fetch({
        payload: { page: $event.page + 1, size: $event.rows },
      })
    );
  }

 buildFilterForm(){
  this.filters = this.fb.group({
    distributorName : [null],
    companyZone : [null],
    associateName  : [null]
  });
 }

 geSelectedFilters(formValues :  any){
  return Object.keys(formValues)
  .filter((item) => formValues[item] !== null)
  .map((item) => ({key:item, value: formValues[item]}));
 }

 applyFilters(opControl: any){
  opControl.hide();
  console.log('Form Values before applying filters:', this.filters.value);
  this.selectedFilters = this.geSelectedFilters(this.filters.value);
  console.log('Selected Filters:', this.selectedFilters);

  this.store.dispatch(
    fromDistributorAction.fetch({payload: {...this.filters.value}})
  );
 }

 getSelectedFilters(formValues :any){
  return Object.keys(formValues).filter((item) => formValues[item] !== null)
  .map((item) => ({key:item, value: formValues[item]}))

 }
 clearFilters(){
  this.filters.reset();
  this.selectedFilters = [];
  this.store.dispatch(fromDistributorAction.clearFilters());
 }
 


}
