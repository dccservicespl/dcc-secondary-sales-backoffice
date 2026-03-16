import { Injectable } from "@angular/core";
import { ApiService, components } from "@ojb/shared";

@Injectable({ providedIn: "root" })
export class ChangeRequestService {
  constructor(private apiService: ApiService) {}

  fetch(payload: components["schemas"]["ChangeRequestInputVo"]) {
    return this.apiService.callApi(
      "/so/activity/fetchAllSOActivityRequest",
      "post",
      {
        content: { "application/json": payload },
      }
    );
  }

  updateStatus(payload: components["schemas"]["RequestManagementVo"]) {
    return this.apiService.callApi(
      "/so/activity/updateActivityStatus",
      "post",
      {
        content: { "application/json": payload },
      }
    );
  }
}
