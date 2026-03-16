import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { ReactiveFormsModule } from "@angular/forms";
import { RouterModule } from "@angular/router";
import { EffectsModule } from "@ngrx/effects";
import { StoreModule } from "@ngrx/store";
import { PrimeNgModule } from "../shared/primeng.module";
import { SharedModule } from "../shared/shared.module";
import { TargetListComponent } from "./components/target-list/target-list.component";
import { PageComponent } from "./page/page/page.component";
import { TargetEffect } from "./store/target.effects";
import { TargetReducer } from "./store/target.reducer";

@NgModule({
  declarations: [TargetListComponent, PageComponent],
  imports: [
    CommonModule,
    RouterModule.forChild([
      {
        path: "",
        component: PageComponent,
        children: [{ path: "", component: TargetListComponent }],
      },
    ]),
    PrimeNgModule,
    SharedModule,
    ReactiveFormsModule,
    StoreModule.forFeature("target", TargetReducer),
    EffectsModule.forFeature([TargetEffect]),
  ],
})
export class TargetModule {}
