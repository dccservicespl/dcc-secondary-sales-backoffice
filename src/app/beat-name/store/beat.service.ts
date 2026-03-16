import { Injectable } from "@angular/core";
import { ApiService, components } from "@ojb/shared";

@Injectable({providedIn :"root"})
export class BeatNameService{
    updateStatus(payload: components ["schemas"] ["BeatName"]) {
        return  this.apiService.callApi("/master/updateStatus","post",{
            content: {"application/json": payload},
        }); 
    }

    constructor(private apiService: ApiService) {}

    saveBeatName(payload: components["schemas"]["CreateBeatInputDto"]) {
        return !payload.id
          ? this.apiService.callApi("/master/createBeat", "post", {
              content: { "application/json": payload },
            })
          : this.apiService.callApi("/master/updateBeat", "put", {
              content: { "application/json": payload },
            });
      }


    fetch(payload: components["schemas"]["BeatName"]){
        return this.apiService.callApi("/master/searchBeatName", "post",{
        content : {"application/json" :payload},
    })
    }

    fetchBeatNameById(id: number){
        return this.apiService.callApi("/master/beatName/{id}", "get",{
            path: {id}
        });
    }
}