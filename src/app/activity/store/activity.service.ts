import { Injectable } from "@angular/core";
import { ApiService, components } from "@ojb/shared";

@Injectable({ providedIn: "root" })
export class ActivityService {
  constructor(private apiService: ApiService) {}

  fetchAllActivities(
    payload: components["schemas"]["UserActivitySearchInputVo"]
  ) {
    return this.apiService.callApi("/api/user/searchUserActivityList", "post", {
      content: { "application/json": payload },
    });
  }

  fetchUserActivity(
    payload: components["schemas"]["UserActivitySearchInputVo"]
  ) {
    return this.apiService.callApi(
      "/api/user/searchUserActivityByInput",
      "post",
      { content: { "application/json": payload } }
    );
  }

  exportActivity(payload: components["schemas"]["UserActivityInputDto"]) {
    return this.apiService.downloadFileRequest(
      "/api/upload/exportUserAllActivity",
      "post",
      payload
    );
  }
  fetchActiveInactiveCount(currDate: string ){
    return this.apiService.callApi(
      "/api/user/baActiveInactiveCount","get",{
        query: { currDate },
      });
  }
}
