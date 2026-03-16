import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { ReactiveFormsModule } from "@angular/forms";
import { RouterModule } from "@angular/router";
import { EffectsModule } from "@ngrx/effects";
import { StoreModule } from "@ngrx/store";
import { PrimeNgModule, SharedModule } from "@ojb/shared";
import { StockEffects } from "../store/stocks.effects";
import { StockReducer } from "../store/stocks.reducers";
import { SalesListComponent } from "./components/sales-list/sales-list.component";
import { SalesViewComponent } from "./components/sales-view/sales-view.component";
import { PageComponent } from "./page/page/page.component";

@NgModule({
  declarations: [PageComponent, SalesListComponent, SalesViewComponent],
  imports: [
    CommonModule,
    PrimeNgModule,
    RouterModule.forChild([
      {
        path: "",
        component: PageComponent,
        children: [
          { path: "", component: SalesListComponent },
          { path: ":id", component: SalesViewComponent },
        ],
      },
    ]),
    ReactiveFormsModule,
    StoreModule.forFeature("stocks", StockReducer),
    EffectsModule.forFeature([StockEffects]),
    SharedModule,
  ],
})
export class SalesModule {}
