import { Injectable } from "@angular/core";
import { ApiService, components } from "@ojb/shared";


@Injectable({providedIn :"root"})
export class DistributorService{

    constructor(private apiService: ApiService){}
    
    fetch(payload : components["schemas"]["DistributorInputVo"] ){
        return this.apiService.callApi("/master/searchDistributorView","post",{
            content: {"application/json" :payload},
        })
    }

    saveDistributor ( payload : components["schemas"]["DistributorVo"]){
        return this.apiService.callApi("/master/addDistributor","post",{
            content:{"application/json" : payload},
        })
    }
}