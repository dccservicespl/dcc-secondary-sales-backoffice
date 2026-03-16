import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { ReactiveFormsModule } from "@angular/forms";
import { RouterModule } from "@angular/router";
import { EffectsModule } from "@ngrx/effects";
import { StoreModule } from "@ngrx/store";
import { SharedModule } from "@ojb/shared";
import { ConfirmationService } from "primeng/api";
import { PrimeNgModule } from "../../shared/primeng.module";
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
  providers: [ConfirmationService],
})
export class PurchaseEditModule {}
