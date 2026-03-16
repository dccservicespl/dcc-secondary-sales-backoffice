import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { ApiService, components } from "@ojb/shared";
import { Observable } from "rxjs";
@Injectable({ providedIn: "root" })
export class StocksService {
  constructor(private apiService: ApiService, private client: HttpClient) {}

  export(
    payload: components["schemas"]["PurchaseRecordExcelExportInputDto"]
  ): Observable<Blob> {
    return this.apiService.downloadFileRequest(
      "/api/report/purchaseSale",
      "post",
      payload
    );
  }

  exportSales(payload: any): Observable<Blob> {
    return this.client.post(
      this.apiService.baseUrl + "/api/upload/exportSales",
      payload,
      {
        responseType: "blob",
      }
    );
  }

  searchStocks(payload: components["schemas"]["StockSearchInputVo"]) {
    return this.apiService.callApi("/stock/searchByInput", "post", {
      content: { "application/json": payload },
    });
  }

  fetchById(id: number) {
    return this.apiService.callApi("/stock/stock/{id}", "get", {
      path: { id },
    });
  }

  outletStock(payload: components["schemas"]["PocketMISInputVo"]) {
    return this.apiService.callApi("/stock/outletStock", "post", {
      content: { "application/json": payload },
    });
  }
  checkStockTransferred(yearMonth: string) {
    return this.apiService.callApi("/stock/transfer/{yearMonth}", "get", {
      path: { yearMonth },
    });
  }
  transferStocks() {
    return this.apiService.callApi("/stock/transfer", "post");
  }
}
