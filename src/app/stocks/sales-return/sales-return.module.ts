import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SalesReturnComponent } from './components/sales-return/sales-return.component';
import { PageComponent } from './page/page/page.component';
import { SalesViewComponent } from './components/sales-view/sales-view.component';
import { PrimeNgModule, SharedModule } from "@ojb/shared";
import { ReactiveFormsModule } from "@angular/forms";
import { RouterModule } from "@angular/router";
import { EffectsModule } from "@ngrx/effects";
import { StoreModule } from "@ngrx/store";
import { StockEffects } from "../store/stocks.effects";
import { StockReducer } from "../store/stocks.reducers";
@NgModule({
  declarations: [
    SalesReturnComponent,
    PageComponent,
    SalesViewComponent
  ],
  imports: [
    CommonModule,
    PrimeNgModule,
    RouterModule.forChild([
      {
        path: "",
        component: PageComponent,
        children: [
          { path: "", component: SalesReturnComponent},
          { path: ":id", component: SalesViewComponent},
        ],
      },
    ]),
    ReactiveFormsModule,
    StoreModule.forFeature("stocks", StockReducer),
    EffectsModule.forFeature([StockEffects]),
    SharedModule,
  ]
})
export class SalesReturnModule { }
