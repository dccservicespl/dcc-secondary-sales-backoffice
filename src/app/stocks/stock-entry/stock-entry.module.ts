import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PageComponent } from './page/page/page.component';
import { RouterModule } from '@angular/router';
import { StockEntryListComponent } from './components/stock-entry-list/stock-entry-list.component';
import { StockEntryViewComponent } from './components/stock-entry-view/stock-entry-view.component';
import { PrimeNgModule, SharedModule } from "@ojb/shared";
import { ReactiveFormsModule } from "@angular/forms";
import { EffectsModule } from "@ngrx/effects";
import { StoreModule } from "@ngrx/store";
import { StockEffects } from "../store/stocks.effects";
import { StockReducer } from "../store/stocks.reducers";
@NgModule({
  declarations: [
    PageComponent,
    StockEntryListComponent,
    StockEntryViewComponent
  ],
  imports: [
    CommonModule,
    PrimeNgModule,
    RouterModule.forChild([
      {
        path: "",
        component: PageComponent,
        children: [
          { path: "", component: StockEntryListComponent},
          { path: ":id", component: StockEntryViewComponent},
        ],
      },
    ]),
    ReactiveFormsModule,
    StoreModule.forFeature("stocks", StockReducer),
    EffectsModule.forFeature([StockEffects]),
    SharedModule,
  ]
})
export class StockEntryModule { }
