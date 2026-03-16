import { Injectable } from "@angular/core";
import { ApiService, components } from "@ojb/shared";

@Injectable({ providedIn: "root" })
export class OutletService {
  updateOutletBeat(payload: any) {
    console.log("api call", payload);

    return this.apiService.callApi("/outlet", "put", {
      content: { "application/json": payload },
    });
  }
  fetchAllBeatName() {
    return this.apiService.callApi("/master/fetchAllBeatName", "get");
  }
  fetchOutletById(id: number) {
    return this.apiService.callApi("/outlet/{id}", "get", { path: { id } });
  }
  constructor(private apiService: ApiService) {}

  search(payload: components["schemas"]["OutletInputVo"]) {
    return this.apiService.callApi("/outlet/search", "post", {
      content: { "application/json": payload },
    });
  }

  searchView(payload: components["schemas"]["OutletInputVo"]) {
    return this.apiService.callApi("/outlet/searchView", "post", {
      content: { "application/json": payload },
    });
  }
  updateStatus(payload: components["schemas"]["OutletVo"]) {
    return this.apiService.callApi("/outlet/status", "post", {
      content: { "application/json": payload },
    });
  }
  create(payload: components["schemas"]["OutletVo"]) {
    return !payload.id
      ? this.apiService.callApi("/outlet/createOutlet", "post", {
          content: { "application/json": payload },
        })
      : this.apiService.callApi("/outlet", "put", {
          content: { "application/json": payload },
        });
  }
}
