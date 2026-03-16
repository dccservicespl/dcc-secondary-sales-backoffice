import { Injectable } from '@angular/core';
import { ApiService, components } from '@ojb/shared';

@Injectable({
  providedIn: 'root'
})
export class OrderService {

  constructor(private apiService: ApiService) { }

  searchOrder(payload:components["schemas"]["OrderInputVo"]){
    return this.apiService.callApi("/so/activity/searchOrderByInput","post",{
      content:{"application/json":payload},
    });
  }

  fetchById(orderId: number) {
    return this.apiService.callApi("/so/activity/fetchEachOrder", "get", {
     query:{orderId}
    });
  }
  
}
