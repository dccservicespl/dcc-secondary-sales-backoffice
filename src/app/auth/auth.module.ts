import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { AuthRoutingModule } from "./auth-routing.module";
import { SharedModule } from "@ojb/shared";

@NgModule({
  imports: [CommonModule, AuthRoutingModule, SharedModule],
})
export class AuthModule {}
