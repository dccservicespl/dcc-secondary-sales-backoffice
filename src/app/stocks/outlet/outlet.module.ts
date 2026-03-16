import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { OutletStockComponent } from './components/outlet-stock/outlet-stock.component';
import { RouterModule } from '@angular/router';
import { PageComponent } from './components/page/page/page.component';
import { PrimeNgModule, SharedModule } from '@ojb/shared';
import { ReactiveFormsModule } from "@angular/forms";
import { EffectsModule } from "@ngrx/effects";
import { StoreModule } from "@ngrx/store";
import { StockReducer } from '../store/stocks.reducers';
import { StockEffects } from '../store/stocks.effects';
@NgModule({
    declarations: [
        OutletStockComponent,
        PageComponent
    ],
    imports: [
        CommonModule,
        PrimeNgModule,
        RouterModule.forChild([
          {
            path: "",
            component: PageComponent,
            children: [
              { path: "", component: OutletStockComponent },
              { path: ":id", component: OutletStockComponent },
            ],
          },
        ]),
        ReactiveFormsModule,
        SharedModule,
        StoreModule.forFeature("stocks", StockReducer),
        EffectsModule.forFeature([StockEffects]),
    ]
})
export class OutletModule { }
