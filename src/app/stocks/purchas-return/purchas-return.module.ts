import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PurchasReturnListComponent } from './components/purchas-return-list/purchas-return-list.component';
import { RouterModule } from '@angular/router';
import { PageComponent } from './page/page/page.component';
import { PrimeNgModule, SharedModule } from '@ojb/shared';
import { ReactiveFormsModule } from "@angular/forms";
import { EffectsModule } from "@ngrx/effects";
import { StoreModule } from "@ngrx/store";
import { StockReducer } from '../store/stocks.reducers';
import { StockEffects } from '../store/stocks.effects';
import { PurchasReturnViewComponent } from './components/purchas-return-view/purchas-return-view.component';

@NgModule({
  declarations: [
    PurchasReturnListComponent,PageComponent, PurchasReturnViewComponent
  ],
  imports: [
    CommonModule,
    PrimeNgModule,
    RouterModule.forChild([
      {
        path: "",
        component: PageComponent,
        children: [
          { path: "", component: PurchasReturnListComponent },
          { path: ":id", component: PurchasReturnViewComponent },
        ],
      },
    ]),
    SharedModule,
    ReactiveFormsModule,
    StoreModule.forFeature("stocks", StockReducer),
    EffectsModule.forFeature([StockEffects]),
  ]
})
export class PurchasReturnModule { }
