import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { ReactiveFormsModule } from "@angular/forms";
import { RouterModule } from "@angular/router";
import { EffectsModule } from "@ngrx/effects";
import { StoreModule } from "@ngrx/store";
import { SharedModule } from "@ojb/shared";
import { PrimeNgModule } from "../shared/primeng.module";
import { SaleTeamListComponent } from "./components/sale-team-list/sale-team-list.component";
import { SaleTeamViewComponent } from "./components/sale-team-view/sale-team-view.component";
import { PageComponent } from "./page/page/page.component";
import { StEffects } from "./store/st.effects";
import { StReducer } from "./store/st.reducers";

@NgModule({
  declarations: [PageComponent, SaleTeamListComponent, SaleTeamViewComponent],
  imports: [
    CommonModule,
    RouterModule.forChild([
      {
        path: "",
        component: PageComponent,
        children: [
          { path: "", component: SaleTeamListComponent },
          { path: ":id", component: SaleTeamViewComponent },
        ],
      },
    ]),
    PrimeNgModule,
    ReactiveFormsModule,
    SharedModule,
    StoreModule.forFeature("st", StReducer),
    EffectsModule.forFeature([StEffects]),
  ],
})
export class SalesTeamModule {}
