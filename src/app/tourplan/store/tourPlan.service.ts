import { IMediaPayload } from './../../product-flat/store/product.state';
import { Injectable } from "@angular/core";
import { ApiService, components } from "@ojb/shared";
import { Observable } from 'rxjs';

@Injectable({ providedIn: "root" })
export class TourPlanService {
  constructor(private apiService: ApiService) {}

  fetch(payload: components["schemas"]["TourPlanInputVo"]) {
    return this.apiService.callApi("/so/tourplan/fetchAllTourPlan", "post", {
      content: { "application/json": payload },
    });
  }

  fetchTourPlanById(id: number) {
    return this.apiService.callApi("/so/tourplan/plan/{id}", "get", {
      path: { id },
    });
  }

  tourplanApproveReject(payload:components["schemas"]["TourPlanApprovalVo"]){
    return this.apiService.callApi("/so/tourplan/updatedApprovalStatus","post",{
        content: { "application/json": payload },
    });

  }

  SaveTourPlanDays(payload: components["schemas"]["TourPlanDaysMst"]) {
    return this.apiService.callApi("/so/tourplan/totalTourPlanDays", "post",{
      content:{"application/json" : payload},
    })
  }
  getAllTourplanDays(){
    return this.apiService.callApi("/so/tourplan/getAllTourPlanDays","get");
  }

  updateStatus(payload: components["schemas"]["TourPlaneDaysVo"]) {
    return this.apiService.callApi("/so/tourplan/updateTourplanDaysStatus", "post", {
      content: { "application/json": payload },
    });
  }

  deleteTourPlanDay(id:any) {
    return this.apiService.callApi("/so/tourplan/deleteTourPlanDays/{id}", "delete", {
      path: { id },   
    });
  }
  
}
