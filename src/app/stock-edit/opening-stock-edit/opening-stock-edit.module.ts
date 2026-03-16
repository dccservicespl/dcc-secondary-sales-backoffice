import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PageComponent } from './page/page/page.component';
import { OpeningStockEditListComponent } from './components/opening-stock-edit-list/opening-stock-edit-list.component';
import { OpeningStockEdiViewComponent } from './components/opening-stock-edit-view/opening-stock-edi-view.component';
import { RouterModule } from '@angular/router';
import { PrimeNgModule, SharedModule } from '@ojb/shared';
import { ReactiveFormsModule } from '@angular/forms';
import { DialogModule } from 'primeng/dialog';
import { StockEditReducer } from '../store/edit.reducer';
import { EffectsModule } from '@ngrx/effects';
import { StockEditEffects } from '../store/edit.effects';
import { StoreModule } from '@ngrx/store';



@NgModule({
  declarations: [
    PageComponent,
    OpeningStockEditListComponent,
    OpeningStockEdiViewComponent
  ],
  imports: [
    CommonModule,
    RouterModule.forChild([
      {
        path: "",
        component:PageComponent,
        children:[
          {path:"", component:OpeningStockEditListComponent},
          {path:":id", component:OpeningStockEdiViewComponent},
        ]
      }
    ]),
    PrimeNgModule,
    ReactiveFormsModule,
    SharedModule,
    StoreModule.forFeature("stock-edit", StockEditReducer),
    EffectsModule.forFeature([StockEditEffects]),
  ]
})
export class OpeningStockEditModule { }
