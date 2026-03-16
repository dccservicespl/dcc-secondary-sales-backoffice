import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { ApiService, components } from "@ojb/shared";

@Injectable({ providedIn: "root" })
export class TargetService {
  constructor(private apiService: ApiService, private client: HttpClient) {}

  export(
    month:
      | "JANUARY"
      | "FEBRUARY"
      | "MARCH"
      | "APRIL"
      | "MAY"
      | "JUNE"
      | "JULY"
      | "AUGUST"
      | "SEPTEMBER"
      | "OCTOBER"
      | "NOVEMBER"
      | "DECEMBER",
    year: number,
    division: number,
    zone: number
  ) {
    return this.client.get(
      this.apiService.baseUrl +
        "/target/export?month=" +
        month +
        "&year=" +
        year +
        "&division=" +
        division +
        "&zone=" +
        zone,
      // "&companyZone=" +
      // zone,
      { responseType: "blob" }
    );
  }

  upload(file: File) {
    const formData = new FormData();
    formData.append("uploadFile", file, file.name);
    return this.client.post(
      `${this.apiService.baseUrl}/target/update/bulk`,
      formData
    );
  }

  search(payload: components["schemas"]["SearchTargetDto"]) {
    return this.apiService.callApi("/target/search", "post", {
      content: { "application/json": payload },
    });
  }

  sync() {
    return this.apiService.callApi("/target/sync", "post");
  }
}
