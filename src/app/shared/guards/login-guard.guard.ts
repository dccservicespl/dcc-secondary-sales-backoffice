import { Injectable } from "@angular/core";
import {
  ActivatedRouteSnapshot,
  CanActivate,
  Router,
  RouterStateSnapshot,
  UrlTree,
} from "@angular/router";
import { JwtHelperService } from "@auth0/angular-jwt";
import { Observable } from "rxjs";
import { AuthService } from "../service/auth.service";

@Injectable({
  providedIn: "root",
})
export class LoginGuard implements CanActivate {
  jwtHelper: JwtHelperService;
  constructor(private authService: AuthService, private router: Router) {
    this.jwtHelper = new JwtHelperService();
  }

  canActivate(
    route: ActivatedRouteSnapshot,
    state: RouterStateSnapshot
  ):
    | Observable<boolean | UrlTree>
    | Promise<boolean | UrlTree>
    | boolean
    | UrlTree {
    const token = this.authService.getUserToken();
    const url = state.url;

    if (token) {
      if (
        this.authService.getAuthenticatedUserRole() &&
        this.authService.getAuthenticatedUserRole()?.toLowerCase() === "admin"
      )
        this.router.navigateByUrl("/ba");

      return false;
    }
    return true;
  }
}
