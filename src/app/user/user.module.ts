import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { PageComponent } from "./page/page/page.component";
import { UserListComponent } from "./components/user-list/user-list.component";
import { RouterModule } from "@angular/router";
import { PrimeNgModule } from "@ojb/shared";
import { UserViewComponent } from "./components/user-view/user-view.component";
import { ChipsModule } from "primeng/chips";
import { ReactiveFormsModule } from "@angular/forms";

@NgModule({
  declarations: [PageComponent, UserListComponent, UserViewComponent],
  imports: [
    CommonModule,
    RouterModule.forChild([
      {
        path: "",
        component: PageComponent,
        children: [
          { path: "", component: UserListComponent },
          { path: ":id", component: UserViewComponent },
        ],
      },
    ]),
    PrimeNgModule,
    ReactiveFormsModule,
  ],
})
export class UserModule {}
