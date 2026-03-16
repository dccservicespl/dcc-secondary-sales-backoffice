import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { BehaviorSubject, catchError, map, Observable, of, throwError } from 'rxjs';
import { fadeInOnEnterAnimation } from "angular-animations";
import { fromTourPlanAction } from '../../store/tourPlan.action';
import { Store } from '@ngrx/store';
import { log } from 'console';
import { components } from '@ojb/shared';
import { selectPage, selectPaginatedData, selectRecordCount, selectSize, selectTourPlanDays } from '../../store/tourPlan.selectors';
import { TourPlanService } from '../../store/tourPlan.service';

import { ConfirmationService} from 'primeng/api';

@Component({
  selector: 'app-tour-plan',
  templateUrl: './tour-plan.component.html',
  styleUrls: ['./tour-plan.component.scss'],
  animations: [fadeInOnEnterAnimation({ anchor: "enter" })],
})
export class TourPlanComponent {

  filterCount$!: Observable<number>;
  filters!: FormGroup;
  selectedFilters! : any[];
  totalTourplanDays!: FormGroup;
  tourPlan!:Observable<components["schemas"]["TourPlanVo"][]>;
  show:boolean = false
  tourPlanDays!:Observable<components["schemas"]["TourPlanDaysMst"][]>;
  // tourPlanDaysList:any = [];

  page$!: Observable<number>;
  size$!: Observable<number>;
  recordCount$!: Observable<number>;


  constructor(private fb: FormBuilder,private store: Store,
    private tourService : TourPlanService,
    private confirmationService: ConfirmationService,
  ) {
    this.buildFilterForm();
    this.buildTourPlanDaysSubmit();
    this.tourPlan = this.store.select(selectPaginatedData);
    this.page$ = this.store.select(selectPage);
    this.size$ = this.store.select(selectSize);
    this.recordCount$ = this.store.select(selectRecordCount);
  }

  ngOnInit(): void {
    
    this.store.dispatch(
      fromTourPlanAction.fetch({
        payload:{page:1,
          size:10,
          planStatus:[
            "Approved",
            "Rejected",
            "Approval Pending"
          ]
        }
      })
    )
    console.log('After dispatching action');
    
  }

  buildFilterForm() {
    this.filters = this.fb.group({
      soId: [null],
      zoneId: [null],
    });
  }

  applyFilters(opControl: any) {
    opControl.hide();
    this.selectedFilters = this.getSelectedFilters(this.filters.value);
    this.store.dispatch(fromTourPlanAction.fetch({ payload: { ...this.filters.value } })
    )
  }

  getSelectedFilters(formValues: any) {
    return Object.keys(formValues).filter((item) => formValues[item] !== null)
      .map((item) => ({ key: item, value: formValues[item] }))
  }

  clearFilters(){
    this.filters.reset();
    this.selectedFilters = [];
    this.store.dispatch(fromTourPlanAction.clearFilters());
   }

  buildTourPlanDaysSubmit(){
    this.totalTourplanDays = this.fb.group({
      noOfDays: [null,Validators.required],
      description:[null],
    })
  }
  paginate($event: any) {
    this.store.dispatch(
      fromTourPlanAction.fetch({
        payload: { page: $event.page + 1, size: $event.rows },
      })
    );
  }
  saveTourPlanDays(op2:any){  
    op2.hide();  
    this.store.dispatch(
      fromTourPlanAction.saveTotalDay({
       payload:{
        ...this.totalTourplanDays.value,
       },
      })
    )
    // Reset the form
    this.totalTourplanDays.reset();

  }
  showDialog(){
    this.show=true;
    this.tourPlanDays = this.store.select(selectTourPlanDays);
    console.log("check tour plan days list--->",this.tourPlanDays);

    this.store.dispatch(fromTourPlanAction.fetchTourPlanDays());

    //using service api directly
    //   this.tourService.getAllTourplanDays()?.pipe(
    //     map((res:any)=> {
    //       if(res?.status === 200){
    //         this.show=true;
    //         console.log(res?.data);
    //         this.tourPlanDaysList = res?.data;
    //         console.log("check data--->",this.tourPlanDaysList);
            
    //         return res?.data;
    //       }
    //     }
    //   ),
    //   catchError((err: any) => {
    //     console.log(err);
    //     return throwError(() => err);  
    //   })
    // ).subscribe();
  }


  toggleUserState($event: any, tourPlanDays: components["schemas"]["TourPlanDaysMst"]) {
    
    const isActive = $event.checked; 
    const statusMessage = isActive ? 'Active' : 'Inactive';

    this.confirmationService.confirm({
      message: `Are you sure you want to ${statusMessage} the ${tourPlanDays.noOfDays} days Tour Plan?`,
      header: 'Confirm Status Change',
      icon: 'pi pi-exclamation-triangle',
      acceptLabel: statusMessage,  
      rejectLabel: 'Cancel',     
      accept: () => {

        this.tourPlanDays.subscribe(list => {
          if (isActive) {
            const currentlyActive = list.find(day => day.active && day.id !== tourPlanDays.id);
            console.log(currentlyActive?.noOfDays," will inactive");

            if (currentlyActive) {
              this.store.dispatch(
                fromTourPlanAction.toggleState({
                  payload: { id: currentlyActive.id, status: false }
                })
              );
            }
          }
  
          console.log(tourPlanDays.noOfDays," will active");
          this.store.dispatch(
            fromTourPlanAction.toggleState({
              payload: { id: tourPlanDays.id, status: isActive }
            })
          );
        }).unsubscribe(); 
      },
      reject: () => {
       console.log("Cancel Button");
       this.store.dispatch(fromTourPlanAction.fetchTourPlanDays());
      },
    });
  }

  
  deleteTourPlaneDays(tourPlanDays : components["schemas"]["TourPlanDaysMst"]){

    this.confirmationService.confirm({
      message: `Are you sure you want to Delete ${tourPlanDays.noOfDays} days Tour Plan?`,
      header: 'Confirm Deletion',
      icon: 'pi pi-exclamation-triangle',
      accept: () => {
        console.log(tourPlanDays.id," will be deleted.");

      //Using service api directly
        // this.tourService.deleteTourPlanDay(tourPlanDays.id).subscribe({
        //   next: (res) => {
        //     this.store.dispatch(fromTourPlanAction.fetchTourPlanDays());
        //     console.log("Deleted successfully", res);
        //   },
        //   error: (err) => {
        //     console.error("Error deleting tour plan day", err);
        //   }
        // });

        this.store.dispatch(
          fromTourPlanAction.deleteTourPlanDay({ id: tourPlanDays.id! })
        );
    }
  });
    
  }
}
