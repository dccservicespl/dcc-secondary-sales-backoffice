import { HttpClient, HttpHeaders } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { EMPTY, Observable } from "rxjs";
import { environment } from "src/environments/environment";
import {
  Path,
  PathMethod,
  PathVariable,
  RequestBody,
  RequestParams,
} from "./api-types";
import { STATE_API_KEY, getStatesByCountry } from "./endpoints";
import { log } from "console";

@Injectable({ providedIn: "root" })
export class ApiService {
  baseUrl!: string;
  constructor(private client: HttpClient) {
    this.baseUrl = environment.baseUrl;
    // this.baseUrl = "http://localhost:9092";
  }

  fetchStatesByCountry(countryId: string) {
    const headers = new HttpHeaders({ "X-CSCAPI-KEY": STATE_API_KEY });
    return this.client.get(getStatesByCountry(countryId), { headers });
  }

  callApi = <P extends Path, M extends PathMethod<P>>(
    url: P,
    method: M,
    ...params:
      | (RequestParams<P, M> extends undefined ? [] : [RequestParams<P, M>])
      | (RequestBody<P, M> extends undefined ? [] : [RequestBody<P, M>])
      | (RequestBody<P, M> extends undefined ? [] : [PathVariable<P, M>])
  ) => {
    let call: Observable<any> = EMPTY;
    console.log(this.baseUrl);
    
    let endpoint = `${this.baseUrl}${url}`;

    if ((<any[]>params)?.length > 0) {
      for (let parameter of params) {
        Object.entries((<any>parameter)?.path || []).forEach(([key, value]) => {
          endpoint = url.replace(`{${key}}`, value as string);
        });
      }
      // console.log("endpoint",endpoint);
  }
    switch (method) {
      case "get": {
        const queryParams =
          params[0] && (params[0] as RequestParams<P, M>)["query"];
        const pathVariable =
          params[0] && (params[0] as PathVariable<P, M>)["path"];

        const regex = /{([^}]+)}/g;
        const endpoint = pathVariable
          ? (this.baseUrl + url).replace(regex, (_, key) => {
              const value = pathVariable[key.trim()];
              return value !== undefined ? String(value) : key;
            })
          : this.baseUrl + url;
        
        call = this.client.get(
          endpoint,
          queryParams
            ? { params: queryParams, withCredentials: true }
            : { params: null, withCredentials: true }
        );
        break;
      }
      case "post": {
        const body =
          params[0] &&
          (params[0] as RequestBody<P, M>)["content"]["application/json"];
        call = this.client.post(this.baseUrl + url, body ? body : {}, {
          withCredentials: true,
        });
        break;
      }
      case "put": {
        const body =
          params[0] &&
          (params[0] as RequestBody<P, M>)["content"]["application/json"];
        call = this.client.put(this.baseUrl + url, body ? body : {}, {
          withCredentials: true,
        });
        break;
      }
      case "delete": {
        call = this.client.delete(this.baseUrl+endpoint);
        console.log("endpoint",endpoint);
        break;
      }
    }
    return call;
  };

  downloadFileRequest = <P extends Path, M extends PathMethod<P>>(
    url: P,
    method: M,
    body?: any
  ) => {
    return method === "get"
      ? this.client.get(this.baseUrl + url, { responseType: "blob" })
      : this.client.post(this.baseUrl + url, body, { responseType: "blob" });
  };

  uploadFile = <P extends Path, M extends PathMethod<P>>(
    url: P,
    metod: M,
    formData: FormData
  ) => {
    return this.client.post(this.baseUrl + url, formData);
  };

  downloadLink = (url: string) => {
    const link = document.createElement("a");
    link.href = url;
    const date = new Date();
    link.download = "Products_" + date.toLocaleDateString("en-IN");
    link.click();
  };
  // private buildUrlWithPath<P extends Path>(
  //   url: P,
  //   pathVars?: Record<string, string>
  // ): string {
  //   const fullUrl = `${this.baseUrl}${url}`;
  //   if (!pathVars) return fullUrl;
  
  //   return fullUrl.replace(/{([^}]+)}/g, (_, key) => {
  //     const value = pathVars[key.trim()];
  //     return value !== undefined ? String(value) : `{${key}}`;
  //   });
  // }
}
