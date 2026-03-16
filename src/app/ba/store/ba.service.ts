import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { ApiService, components } from "@ojb/shared";
import { Observable } from "rxjs";

@Injectable({ providedIn: "root" })
export class BaService {
  constructor(private apiService: ApiService, private client: HttpClient) {}

  saveBa(payload: components["schemas"]["UserDetailsVo"]) {
    return !payload.id
      ? this.apiService.callApi("/api/user/register", "post", {
          content: { "application/json": payload },
        })
      : this.apiService.callApi("/api/user", "put", {
          content: { "application/json": payload },
        });
  }

  fetch(payload: components["schemas"]["UserSearchInputVo"]) {
    return this.apiService.callApi("/api/user/search", "post", {
      content: { "application/json": payload },
    });
  }

  fetchBaById(id: number) {
    return this.apiService.callApi("/api/user/{id}", "get", { path: { id } });
  }

  toggleUserState(payload: components["schemas"]["ProductInputVo"]) {
    return this.apiService.callApi("/api/user/updateStatus", "post", {
      content: { "application/json": payload },
    });
  }

  export(): Observable<Blob> {
    return this.client.get(this.apiService.baseUrl + "/api/upload/exportUser", {
      responseType: "blob",
    });
  }

  leaveba(payload: components["schemas"]["BAReleaseInputVo"]) {
    return this.apiService.callApi("/api/user/releaseUser", "post", {
      content: { "application/json": payload },
    });
  }

  loadOutletAssociations(userId: number) {
    return this.apiService.callApi(
      "/api/user/activeOutletAssociations",
      "get",
      { query: { userId } }
    );
  }

  removeOutletAssociation(asscId: number) {
    console.log("called");

    return this.apiService.callApi("/api/user/removeAssociation", "get", {
      query: { asscId },
    });
  }
}
