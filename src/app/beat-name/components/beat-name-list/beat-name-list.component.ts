import { Component, Input } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Store } from '@ngrx/store';
import { Observable, Subject, takeUntil } from 'rxjs';
import { fromOutletActions } from 'src/app/counter';
import { formBeatnameAction } from '../../store/beat.actions';
import { add, lowerFirst } from 'lodash';
import { components, fromRootActions } from '@ojb/shared';
import { IFilters } from '../../store/beat.state';
import { selectBeatDetailsById, selectFilterCount, selectPaginatedData, selectRecordCount, selectSize } from '../../store/beat.selectors';
import { fadeInOnEnterAnimation } from 'angular-animations';
import { log } from 'console';
import { fromBaActions } from '@ojb/ba';
import { DatePipe } from '@angular/common';
import {selectCurrentBa} from '../../../ba/store/ba.selectors';
import { ActivatedRoute } from '@angular/router';


@Component({
  selector: 'app-beat-name-list',
  templateUrl: './beat-name-list.component.html',
  styleUrls: ['./beat-name-list.component.scss'],
  animations: [fadeInOnEnterAnimation({ anchor: "enter" })],
  providers: [DatePipe]
})
export class BeatNameListComponent {
  filters!: FormGroup;
  addBeatName!: FormGroup;
  size$!: Observable<number>;
  recordCount$!: Observable<number>
  selectedFilters$!: Observable<number>;
  selectedFilters! : any[];
  addBeatNameDialogVisibility!: boolean;
  beatNameList$!: Observable<components["schemas"]["BeatName"][]>;
  appliedFilters$!: Observable<IFilters>;
  componentDestroyed$$!: Subject<boolean>;
  // _isShow$ = false;
  _beatDetails$!:Observable<any>
  filterCount$!: Observable<number>;
  dialogTitle = '';

  // _selectedUserPriority!: number | undefined;
  _selectedPriorUserType!: components["schemas"]["UserTypeVo"] | null;
  _searchReporingManagerPayload!: components["schemas"]["UserSearchInputVo"];
  currentBa$!: Observable<components["schemas"]["UserDetailsVo"]>;


  constructor(private fb: FormBuilder, private store: Store,
    private datePipe: DatePipe, private router: ActivatedRoute
  ) {
    // this.selectedFilters$ = this.store.select(this.selectedFilterCount)
    this.addBeatNameDialogVisibility = false;
    this.buildAddBeatName();
    this.buildFilterForm();
    this.beatNameList$ = this.store.select(selectPaginatedData);
    this.recordCount$ = this.store.select(selectRecordCount);
    this.size$ = this.store.select(selectSize);
    this._beatDetails$= this.store.select(selectBeatDetailsById);
    this.filterCount$ = this.store.select(selectFilterCount);

    // this._selectedUserPriority = 0;
    this._selectedPriorUserType = null;
    this._searchReporingManagerPayload = { page: 1 };
    this.currentBa$ = this.store.select(selectCurrentBa);
  }

  ngOnInit(): void {
    this.store.dispatch(
      formBeatnameAction.fetch({ payload: { page: 1, size: 10, } })
    );
    // // this.patchFilters();
    // this.currentBa$.pipe().subscribe((data) => {
    //   console.log("Data from currentBa$:", data);
    //   this.patchUserForm({
    //     ...data,
    //   });
    // });
    // this.store.dispatch(fromRootActions.refresh());

    // console.log("From beat name list : priorusertype:currentBa",this.currentBa$);
  }

  // patchUserForm(data: components["schemas"]["UserDetailsVo"]) {
  //   this.addBeatName.patchValue({
  //     ...data,
  //     associateDesignation: data.reportingTo?.userType,
  //     reportingTo: data.reportingTo,
  //   });
  //   this._selectedUserPriority = data.userType?.userPriority;
  //   this._selectedPriorUserType = data.reportingTo?.userType || {};
  // }

  // patchFilters() {
  //   this.appliedFilters$
  //     .pipe(takeUntil(this.componentDestroyed$$))
  //     .subscribe((data) => {
  //       this.filters.patchValue({ ...data });
  //     });
  // }


  buildFilterForm() {
    this.filters = this.fb.group({
      beatName: [null],
    });
  }

  buildAddBeatName() {
    this.addBeatName = this.fb.group({
      beatName: [null, Validators.required],
      id :[null],
      createdBy: [1],
      createdOn: [this.datePipe.transform(new Date(), 'YYYY-MM-dd')],
      isActive: true,
      companyZone: [null, Validators.required],
      associateDesignation: [null, Validators.required],
      reportingTo:[null, Validators.required],
      beatType: [null,Validators.required],
      productDivision: [null, Validators.required],
    });

    //Disable the reportingTo field initially if associateDesignation is empty
    this.addBeatName.get('associateDesignation')?.valueChanges.subscribe(value => {
      const reportingToControl = this.addBeatName.get('reportingTo');
      if (value) {
        reportingToControl?.enable();
      } else {
        reportingToControl?.disable();
      }
    });

    if (!this.addBeatName.get('associateDesignation')?.value) {
      this.addBeatName.get('reportingTo')?.disable();
    }
  }

  // handleUserTypeSelectionEvent($event: any) {
  //   this._selectedUserPriority = $event.userPriority;
  // }

  handlePriorUserSelection($event: any) {
    this._selectedPriorUserType = $event;
    this._searchReporingManagerPayload = {
      ...this._searchReporingManagerPayload,
      userType: Number(this._selectedPriorUserType?.userType),
    };
  }

  

  openAddBeatName() {
    this.dialogTitle = 'Add';
    this.addBeatName.reset();
    this.addBeatNameDialogVisibility = true; 
  }

  closeAddBeatName() {
    this.addBeatNameDialogVisibility = false;
  }


  paginate($event: any) {
    this.store.dispatch(
      formBeatnameAction.fetch({
        payload: { page: $event.page + 1, size: $event.rows },
      })
    );
  }

  // getSelectedFilters(formValues: any){
  //   return Object.keys(formValues)
  //     .filter((item) => formValues[item] != null)
  //     .map((item) => ({ key : item, value : formValues[item]}))
  // }

  clearAndCloseForm = () => {
    this.addBeatName.reset();
  }
  saveBeatName = () => {
    console.log(this.addBeatName.value);
    this.store.dispatch(
      formBeatnameAction.saveBeatName({
        payload:{
          ...this.addBeatName.value,
         },
        
      })
    );
    this.addBeatName.reset();
    this.addBeatNameDialogVisibility = false;
  };

  toggleState($event: any, beatName: components["schemas"]["BeatName"]) {
    console.log("togger state call");
    
    this.store.dispatch(
      formBeatnameAction.toggleState({
        payload: { id: beatName.id, active: $event.checked },
      })
    )
  }

  openBeatNameEditBox(id:any){
    this.dialogTitle = 'Update';
    this.addBeatNameDialogVisibility = true;
    this.store.dispatch(
      formBeatnameAction.findBeatNameById({id:id})
    )
    this._beatDetails$.subscribe((res) => {
      // console.log("edit box open _ BeatDetails: ",res);
      this._selectedPriorUserType = res.data.associateDesignation || {};
    
      this.addBeatName.patchValue({
        id:res.data.id, 
        beatName :res.data.beatName,
        companyZone: res.data.companyZone,
        associateDesignation: res.data.associateDesignation,
        reportingTo: res.data.soId,
        beatType: res.data.beatType,
        productDivision: res.data.productDivision,
      })
    })


  }

  // updateBeatName(){
  //   const payload = this.addBeatName.value;
  //   console.log("test payload", payload);
  //   this.store.dispatch(

  //   )
    
  // }

  applyFilters(opControl:any){
    opControl.hide();
    this.selectedFilters = this.getSelectedFilters(this.filters.value);
    this.store.dispatch(formBeatnameAction.fetch({payload: {...this.filters.value}})
    
    )
  }

  getSelectedFilters(formValues :any){
    return Object.keys(formValues).filter((item) => formValues[item] !== null)
    .map((item) => ({key:item, value: formValues[item]}))
}

clearFilters(){
  this.filters.reset();
  this.selectedFilters = [];
  this.store.dispatch(formBeatnameAction.clearFilters());
 }
}