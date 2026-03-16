import { Component } from "@angular/core";
import { FormBuilder, FormGroup, Validators } from "@angular/forms";
import { Router } from "@angular/router";
import { Store } from "@ngrx/store";
import { fromRootActions } from "@ojb/shared";
import { LayoutService } from "src/app/layout/service/app.layout.service";

@Component({
  selector: "app-login",
  templateUrl: "./login.component.html",
  styles: [
    `
      :host ::ng-deep .pi-eye,
      Purchase
        Purchase
        Return
        Sale
        Sale
        Return
        Damage
        :host
        ::ng-deep
        .pi-eye-slash {
        transform: scale(1.6);
        margin-right: 1rem;
        color: var(--primary-color) !important;
      }
    `,
  ],
})
export class LoginComponent {
  valCheck: string[] = ["remember"];

  loginForm!: FormGroup;

  constructor(
    public layoutService: LayoutService,
    private fb: FormBuilder,
    private router: Router,
    private store: Store
  ) {
    this.loginForm = this.fb.group({
      username: [null, [Validators.required]],
      password: [null, [Validators.required]],
    });
  }

  login() {
    this.store.dispatch(
      fromRootActions.login({ payload: this.loginForm.value })
    );
  }
}
