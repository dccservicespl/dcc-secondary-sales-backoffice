import { Injectable } from "@angular/core";
import { ApiService } from "@ojb/shared";

@Injectable({ providedIn: "root" })
export class CounterService {
  constructor(private apiService: ApiService) {}

  //TODO:  api not written!
  fetchCounters() {}
}
