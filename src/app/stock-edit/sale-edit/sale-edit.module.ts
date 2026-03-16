import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { ReactiveFormsModule } from "@angular/forms";
import { RouterModule } from "@angular/router";
import { EffectsModule } from "@ngrx/effects";
import { StoreModule } from "@ngrx/store";
import { PrimeNgModule, SharedModule } from "@ojb/shared";
import { StockEditEffects } from "../store/edit.effects";
import { StockEditReducer } from "../store/edit.reducer";
import { ApprovalListComponent } from "./components/approval-list/approval-list.component";
import { ApprovalViewComponent } from "./components/approval-view/approval-view.component";
import { PageComponent } from "./page/page/page.component";

@NgModule({
  declarations: [PageComponent, ApprovalListComponent, ApprovalViewComponent],
  imports: [
    CommonModule,
    RouterModule.forChild([
      {
        path: "",
        component: PageComponent,
        children: [
          { path: "", component: ApprovalListComponent },
          { path: ":id", component: ApprovalViewComponent },
        ],
      },
    ]),
    PrimeNgModule,
    ReactiveFormsModule,
    SharedModule,
    StoreModule.forFeature("stock-edit", StockEditReducer),
    EffectsModule.forFeature([StockEditEffects]),
  ],
})
export class SaleEditModule {}
