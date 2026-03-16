import {
  HttpEvent,
  HttpHandler,
  HttpInterceptor,
  HttpRequest,
} from "@angular/common/http";
import { Injectable } from "@angular/core";
import { Router } from "@angular/router";
import { MessageService } from "primeng/api";
import { Observable, catchError, map, switchMap, throwError } from "rxjs";
import { environment } from "src/environments/environment";
import { AuthService } from "../service/auth.service";

@Injectable()
export class TokenInterceptor implements HttpInterceptor {
  constructor(
    private router: Router,
    private authService: AuthService,
    private messageService: MessageService
  ) {}

  intercept(
    req: HttpRequest<unknown>,
    next: HttpHandler
  ): Observable<HttpEvent<unknown>> {
    const url = req.url;
    const route = this.router.url;
    if (url.includes(environment.baseUrl) || url.includes("localhost")) {
      if (this.authService.isUserAuthenticated()) {
        const tokenizedRequest = this.appendTokenToRequest(req);
        return next.handle(tokenizedRequest).pipe(
          catchError((err) => {
            console.log("interception err: ", err);
            const error = err.error;
            if (
              (err.status === 401 || error.code === "TOKEN_EXPIRED") &&
              !route.includes("auth/login")
            ) {
              // this.authService.logout();
              return this.authService.refreshUser().pipe(
                map((data) => {
                  localStorage.setItem("jwt", data.data);
                  localStorage.setItem("refresh", data.data2);
                }),
                switchMap(() => next.handle(this.appendTokenToRequest(req)))
              );
            }

            console.log(err.error);

            if (
              (error.code === "EXPIRED_REFRESH_TOKEN" ||
                error.message.includes("No Refresh Token")) &&
              !route.includes("auth/login")
            ) {
              console.log("Expired Token: ");

              this.authService.logout();
              this.messageService.add({
                severity: "error",
                detail: error.message,
                key: "root-msg-box",
              });
              next.handle(req);
            }
            return throwError(() => err);
          })
        );
      } else {
        return next.handle(req).pipe(
          catchError((err) => {
            console.log("interception err: ", err);
            if (
              (err.code === 401 || err.code === "401") &&
              !route.includes("auth/login")
            ) {
              this.authService.logout();
              setTimeout(() => {
                this.messageService.clear();
                this.messageService.add({
                  key: "root-msg-box",
                  severity: "error",
                  detail: "Session Expired.",
                  life: 5000,
                });
              }, 100);
            }
            return throwError(() => err);
          })
        );
      }
    }

    return next.handle(req);
  }

  private appendTokenToRequest(req: HttpRequest<any>) {
    const token = this.authService.getUserToken();
    const tokenizedRequest = req.clone({
      headers: req.headers.set("Authorization", `Bearer ${token}`),
    });

    return tokenizedRequest;
  }
}
