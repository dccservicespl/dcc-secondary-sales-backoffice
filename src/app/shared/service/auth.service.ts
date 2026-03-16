import { HttpClient, HttpHeaders } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { Router } from "@angular/router";
import { JwtHelperService } from "@auth0/angular-jwt";
import { ApiService } from "../api/api.service";
import { components } from "../api/models";

@Injectable({
  providedIn: "root",
})
export class AuthService {
  private jwtHelper!: JwtHelperService;

  constructor(
    private apiService: ApiService,
    private router: Router,
    private client: HttpClient
  ) {
    this.jwtHelper = new JwtHelperService();
  }

  login(payload: components["schemas"]["SignUpVo"]) {
    return this.apiService.callApi("/api/user/generateToken", "post", {
      content: { "application/json": payload },
    });
  }

  refreshUser() {
    const httpHeaders = new HttpHeaders({
      "X-Refresh": localStorage.getItem("refresh") || "",
    });
    return this.client.get(this.apiService.baseUrl + "/api/user/refresh", {
      headers: httpHeaders,
    });
    return this.apiService.callApi("/api/user/refresh", "get");
  }
  fetchUser() {
    return this.apiService.callApi("/api/user/fetchUserDetails", "get");
  }

  isUserAuthenticated() {
    return this.getUserToken();
  }
  getUserToken(): string | undefined | null {
    return localStorage.getItem("jwt");
  }

  private isTokenValid() {
    return !this.jwtHelper.isTokenExpired(this.getUserToken() || "");
  }

  getAuthenticatedUserId() {
    return localStorage.getItem("id");
  }

  getAuthenticatedUserRole() {
    return localStorage.getItem("type");
  }

  logout() {
    localStorage.clear();
    this.router.navigateByUrl("/auth/login");
  }

  isAdmin() {
    return this.getAuthenticatedUserRole() === "Admin";
  }
}
