import { Component } from '@angular/core';
import { fromTourPlanAction } from '../../store/tourPlan.action';
import { Store } from '@ngrx/store';
import { ActivatedRoute } from '@angular/router';
import { components } from '@ojb/shared';
import { catchError, map, Observable, throwError } from 'rxjs';
import { selectCurrentTourPlan } from '../../store/tourPlan.selectors';
import { TourPlanService } from '../../store/tourPlan.service';
import { log } from 'console';
import { ConfirmationService } from 'primeng/api';
import { fromOrderAction } from 'src/app/order/store/order.action';
import { fromTargetActions } from 'src/app/target/store/target.actions';

@Component({
  selector: 'app-tourplan-view',
  templateUrl: './tourplan-view.component.html',
  styleUrls: ['./tourplan-view.component.scss']
})
export class TourplanViewComponent {

  id!: string | null;
  tourPlan$!:  Observable<components["schemas"]["TourPlanVo"]>;
  remarks:string=''
  buttonsDisabled: boolean = false;

  constructor( private store: Store, private activatedRoute: ActivatedRoute,
    private tourplanaService :TourPlanService,private confirmService: ConfirmationService) { 
    this.id=null;
    this.tourPlan$ = this.store.select(selectCurrentTourPlan)
  }

  ngOnInit(): void {
    const tourPlanId = this.activatedRoute.snapshot.params['id'];
    console.log("Tour plan id:", tourPlanId);
    
    if (tourPlanId) {
      this.id = tourPlanId;
      this.store.dispatch(
        fromTourPlanAction.fetchtourPlanById({
          id: tourPlanId || "",
        })
      );
    }
  }


  // adminApprove() {
  //   this.buttonsDisabled = true;
  //   const payload = {
  //     // id: this.id,
  //     // planStatus: 'Admin Approved',
  //     // remarks: this.remarks
  //       planStatus: "Approved",
  //       remarks: this.remarks,
  //       tourPlanVo: {
  //           id:this.id
  //       },
  //       userType: "admin"
  //   };

  //   this.updateTourPlanStatus(payload)?.subscribe();
  // }

  adminApprove(tourPlan: components["schemas"]["TourPlanVo"],
    status: string
  ){
    this.confirmService.confirm({
      header: "Approval Confirmation",
      message: "Are you sure to Approve the Tour Plan Request?",
      acceptIcon: "none",
      rejectIcon: "none",
      rejectButtonStyleClass: "p-button-secondary",
      accept: () => this.updateTourPlanStatus(tourPlan, status),
    })

  }

  rejectionConfirmation(
    stock: components["schemas"]["TourPlanVo"],
    status: string
  ) {
    this.confirmService.confirm({
      header: "Approval Confirmation",
      message: "Are you sure to Reject the Toru Plan Request?",
      acceptIcon: "none",
      rejectIcon: "none",
      rejectButtonStyleClass: "p-button-secondary",
      accept: () => this.updateTourPlanStatus(stock, status),
    });
  }

  updateTourPlanStatus(
    tourPlan: components["schemas"]["TourPlanVo"],
    status:string
  ){
    this.store.dispatch(
      fromTourPlanAction.updateTourPlanStatus({
        payload:{
          planStatus:status,
          tourPlanVo:tourPlan,
          userType:localStorage.getItem("type") || undefined,
          remarks:this.remarks,
        }
      })

    )
  }

  // adminReject() {
  //   this.buttonsDisabled = true;
  //   const payload = {
  //     planStatus: "Admin Rejected",
  //     remarks: this.remarks,
  //     tourPlanVo: {
  //         id:this.id
  //     },
  //     userType: "admin"
  //   };

  //   this.updateTourPlanStatus(payload)?.subscribe();
  // }

  // updateTourPlanStatus(payload: any) {
  //   return this.tourplanaService.tourplanApproveReject(payload).pipe(
  //     map((res: any) => {
        
  //       if (res.status === 200 && res.code === "success") {
  //         console.log("check my res",res);
          
  //         return res; 
  //       } else {
  //         throw new Error("Update failed: " + res.message);
  //       }
  //     }),
  //     catchError((err: any) => {
  //       console.error("Error updating status:", err);
  //       return throwError(() => err);
  //     })
  //   );
  // }
}
