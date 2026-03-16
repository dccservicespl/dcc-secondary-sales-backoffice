import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PageComponent } from './page/page/page.component';
import { RouterModule } from '@angular/router';
import { PrimeNgModule, SharedModule } from '@ojb/shared';
import { ReactiveFormsModule } from "@angular/forms";
import { EffectsModule } from "@ngrx/effects";
import { StoreModule } from "@ngrx/store";
import { StockReducer } from '../store/stocks.reducers';
import { StockEffects } from '../store/stocks.effects';
import { DamageListComponent } from './components/damage-list/damage-list.component';
import { DamageViewComponent } from './components/damage-view/damage-view.component';


@NgModule({
  declarations: [
    DamageListComponent,
    PageComponent,
    DamageViewComponent
  ],
  imports: [
    CommonModule,
    PrimeNgModule,
    RouterModule.forChild([
      {
        path: "",
        component: PageComponent,
        children: [
          { path: "", component: DamageListComponent},
          { path: ":id", component: DamageViewComponent },
        ],
      },
    ]),
    SharedModule,
    ReactiveFormsModule,
    StoreModule.forFeature("stocks", StockReducer),
    EffectsModule.forFeature([StockEffects]),
  ]
})
export class DamageModule { }
