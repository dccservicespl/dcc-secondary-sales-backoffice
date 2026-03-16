import { PaymentComponent } from './../../demo/components/uikit/menus/payment.component';
import { Injectable } from "@angular/core";
import { ApiService, components } from "@ojb/shared";
import { IMediaPayload } from "./product.state";

@Injectable({ providedIn: "root" })
export class ProductService {
  saveData(payload: any) {
    return this.apiService.callApi("/product/save", "post", {
      content: { "application/json": payload },
    });
  }
  constructor(private apiService: ApiService) {}

  fetchProducts(payload: components["schemas"]["ProductInputVo"]) {
    return this.apiService.callApi("/product/search", "post", {
      content: { "application/json": payload },
    });
  }

  export(division: number) {
    return this.apiService.downloadFileRequest(
      ("/api/upload/exportProducts?division=" + division) as any,
      "get"
    );
  }

  upload(file: File) {
    const formData = new FormData();
    formData.append("uploadFile", file, file.name);
    return this.apiService.uploadFile(
      "/api/upload/saveProductFromExcel",
      "post",
      formData
    );
  }

  updateStatus(payload: components["schemas"]["ProductInputVo"]) {
    return this.apiService.callApi("/product/updateStatus", "post", {
      content: { "application/json": payload },
    });
  }

  fetchById(id: number) {
    return this.apiService.callApi("/product/fetch/{id}", "get", {
      path: { id },
    });
  }
  uploadMedia(payload: IMediaPayload) {
    const formData = new FormData();
    formData.append("transactionId", payload.transactionId.toString());
    formData.append("tab_name", payload.tabName);
    payload.files.forEach((file) => formData.append("files", file));
    return this.apiService.uploadFile(
      "/product/uploadProductFiles",
      "post",
      formData
    );
  }

  uploadVideos(payload: components["schemas"]["ProductVideoLinksDto"]) {
    return this.apiService.callApi("/product/uploadProductLinks", "post", {
      content: { "application/json": payload },
    });
  }
  saveSubCategory(payload: any){
    return this.apiService.callApi("/product/saveCategory", "post", {
          content: { "application/json": payload },
        });
    }
  updateProduct(payload: any){
    return this.apiService.callApi("/product/update", "put", {
      content: { "application/json": payload },
    });
  }
   
}
