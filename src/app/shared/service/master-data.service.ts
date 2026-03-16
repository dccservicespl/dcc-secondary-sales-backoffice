import { Injectable } from "@angular/core";
import { of } from "rxjs";
import { ApiService } from "../api/api.service";
import { components } from "../api/models";

@Injectable({ providedIn: "root" })
export class MasterDataService {
  constructor(private apiService: ApiService) {}

  fetchDivisions() {
    return of([
      { id: 1, divisionName: "Oshea" },
      {
        id: 2,
        divisionName: "Louis",
      },
    ]);
  }

  fetchUserTypes(formType: "BA" | "ST") {
    return this.apiService.callApi("/master/fetchAllUserType", "get", {
      query: { formType },
    });
  }

  fetchDropdownMaster(fieldType: string) {
    return this.apiService.callApi(
      "/master/fetchAllActiveDropdownValueByFieldType",
      "post",
      { content: { "application/json": { fieldType } } }
    );
  }

  searchOutlet(payload: components["schemas"]["OutletInputVo"]) {
    return this.apiService.callApi("/outlet/search", "post", {
      content: { "application/json": payload },
    });
  }
  searchDistributor(payload:components["schemas"]["DistributorInputVo"]){
    return this.apiService.callApi("/master/searchDistributorView","post",{
      content: {"application/json":payload},
    });
  }

  fetchPriorUserTypes(priority: number) {
    return this.apiService.callApi(
      "/master/fetchHigherPriorityUserType",
      "get",
      { query: { pri: priority } }
    );
  }

  searchUser(payload: components["schemas"]["UserSearchInputVo"]) {
    return this.apiService.callApi("/api/user/searchByInput", "post", {
      content: { "application/json": payload },
    });
  }

  searchProductCategory(parent: number) {
    return this.apiService.callApi("/master/fetchProductCategoryList", "get", {
      query: { parent },
    });
  }

  getBeats() {
    return this.apiService.callApi("/master/fetchAllBeatName", "get");
  }

  getBeatTypes() {
    return this.apiService.callApi("/so/beat/fetchAllBeatType", "get");
  }

}
