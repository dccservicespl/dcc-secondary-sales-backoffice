import { Injectable } from "@angular/core";
import { ApiService, components } from "@ojb/shared";
import { Observable } from "rxjs";

@Injectable({ providedIn: "root" })
export class BeatChangeService {
  constructor(private apiService: ApiService) {}

  fetch(payload: components["schemas"]["BeatChangeSearchInputVo"]) {
    return this.apiService.callApi("/so/beat/search", "post", {
      content: { "application/json": payload },
    });
  }

  fetchById(id: number) {
    return this.apiService.callApi("/so/beat/beatChange/{id}", "get", {
      path: { id },
    });
  }

  updateApprovalStatus(beat: components["schemas"]["BeatChangeReqApproval"]) {
    return this.apiService.callApi("/so/beat/updatedApprovalStatus", "post", {
      content: { "application/json": beat },
    });
  }
}
