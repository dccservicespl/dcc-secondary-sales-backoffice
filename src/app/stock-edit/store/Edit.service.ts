import { Injectable } from "@angular/core";
import { ApiService, components } from "@ojb/shared";

@Injectable({ providedIn: "root" })
export class EditService {
  constructor(private apiService: ApiService) {}

  updateApprovalStatus(stock: components["schemas"]["StockApprovalInputVo"]) {
    return this.apiService.callApi("/stock/updatedApprovalStatus", "post", {
      content: { "application/json": stock },
    });
  }
}
