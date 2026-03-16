import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { ReactiveFormsModule } from "@angular/forms";
import { RouterModule } from "@angular/router";
import { EffectsModule } from "@ngrx/effects";
import { StoreModule } from "@ngrx/store";
import { PrimeNgModule, SharedModule } from "@ojb/shared";
import { StockEffects } from "../store/stocks.effects";
import { StockReducer } from "../store/stocks.reducers";
import { PurchaseListComponent } from "./components/purchase-list/purchase-list.component";
import { PurchaseViewComponent } from "./components/purchase-view/purchase-view.component";
import { PageComponent } from "./page/page/page.component";

@NgModule({
  declarations: [PageComponent, PurchaseListComponent, PurchaseViewComponent],
  imports: [
    CommonModule,
    PrimeNgModule,
    RouterModule.forChild([
      {
        path: "",
        component: PageComponent,
        children: [
          { path: "", component: PurchaseListComponent },
          { path: ":id", component: PurchaseViewComponent },
        ],
      },
    ]),
    ReactiveFormsModule,
    SharedModule,
    StoreModule.forFeature("stocks", StockReducer),
    EffectsModule.forFeature([StockEffects]),
  ],
})
export class PurchaseModule {}
